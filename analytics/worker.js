/* AD9AI analytics Worker: ad9ai-analytics
 * Endpoint: https://ad9ai-analytics.aatif-ad9ai.workers.dev
 * D1 binding: DB -> database ad9ai_analytics
 *
 * Privacy contract:
 * - Consent is checked in tracker.js before anything is sent.
 * - Anonymous aggregate events only. No IP address is stored, no user-agent
 *   string, no chat text, no name, no email, no form contents.
 * - Only the allowlisted fields below are read from the payload. Every other
 *   field a client sends is dropped and never reaches D1.
 * - Country is the coarse edge country code (request.cf.country) only.
 * - /stats returns aggregates only and requires the STATS_SECRET secret.
 */

const ALLOWED_ORIGINS = new Set([
  'https://ad9ai.com',
  'https://www.ad9ai.com',
]);

const ALLOWED_EVENTS = new Set([
  'pageview',
  'demo_click',
  'pricing_view',
  'assistant_open',
  'assistant_question_category',
  'assistant_demo_start',
  'demo_step_1',
  'demo_step_2',
  'demo_step_3',
  'demo_step_4',
  'demo_drop_step',
  'demo_submit_click',
  'contact_click',
  'newsletter_signup',
  'bot_comment_click',
]);

const ALLOWED_CATEGORIES = new Set([
  'pricing',
  'demo',
  'pilot',
  'languages',
  'handover',
  'other',
]);

const ALLOWED_DEVICES = new Set(['mobile', 'tablet', 'desktop', 'unknown']);
const MAX_BODY_BYTES = 2048;
const RETENTION_DAYS = 90;

/* Best-effort in-memory rate guard, per anonymous session, per isolate.
 * Nothing here is persisted. Cloudflare rate-limiting rules can be added in
 * the dashboard later if abuse ever appears. */
const RATE_LIMIT_PER_MINUTE = 60;
const rateBuckets = new Map();

function rateLimited(session) {
  const now = Date.now();
  const windowStart = now - 60_000;
  let hits = rateBuckets.get(session);
  if (!hits) {
    if (rateBuckets.size > 5000) rateBuckets.clear();
    hits = [];
    rateBuckets.set(session, hits);
  }
  while (hits.length && hits[0] <= windowStart) hits.shift();
  if (hits.length >= RATE_LIMIT_PER_MINUTE) return true;
  hits.push(now);
  return false;
}

function corsHeaders(origin) {
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };
}

function json(body, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...extraHeaders,
    },
  });
}

/* Strip control characters and cap length. Returns '' for non-strings. */
function clean(value, maxLength) {
  if (typeof value !== 'string') return '';
  return value.replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, maxLength);
}

function cleanPath(value) {
  let path = clean(value, 200);
  if (!path.startsWith('/')) return '/';
  path = path.split('?')[0].split('#')[0]; // never store query strings
  return path || '/';
}

function cleanHost(value) {
  const host = clean(value, 120).toLowerCase();
  return /^[a-z0-9.-]+$/.test(host) ? host : '';
}

function cleanToken(value, maxLength) {
  const token = clean(value, maxLength);
  return /^[A-Za-z0-9._~%+-]*$/.test(token) ? token : '';
}

function cleanLanguage(value) {
  const language = clean(value, 12);
  return /^[A-Za-z-]*$/.test(language) ? language : '';
}

function cleanSession(value) {
  const session = clean(value, 64);
  return /^s_[A-Za-z0-9_-]{6,60}$/.test(session) ? session : '';
}

function cleanCountry(request) {
  const country = request.cf && typeof request.cf.country === 'string'
    ? request.cf.country.toUpperCase()
    : '';
  // Two-letter aggregate country code only; 'XX'/'T1' (unknown/Tor) -> null.
  return /^[A-Z]{2}$/.test(country) && country !== 'XX' && country !== 'T1'
    ? country
    : null;
}

function timingSafeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const enc = new TextEncoder();
  const aBytes = enc.encode(a);
  const bBytes = enc.encode(b);
  let diff = aBytes.length ^ bBytes.length;
  const len = Math.max(aBytes.length, bBytes.length);
  for (let i = 0; i < len; i++) {
    diff |= (aBytes[i % aBytes.length] || 0) ^ (bBytes[i % bBytes.length] || 0);
  }
  return diff === 0;
}

/* Start of today in Europe/Warsaw, as a UTC Date, DST-safe. */
function warsawDayStartUtc(now = new Date()) {
  const timeZone = 'Europe/Warsaw';
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now);
  const get = (type) => Number(parts.find((p) => p.type === type).value);
  const utcMidnight = Date.UTC(get('year'), get('month') - 1, get('day'));

  // Offset of Warsaw at that instant: format the instant in Warsaw and
  // compare its wall-clock reading with UTC.
  const offsetMs = (instant) => {
    const p = new Intl.DateTimeFormat('en-CA', {
      timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hourCycle: 'h23',
    }).formatToParts(new Date(instant));
    const g = (type) => Number(p.find((x) => x.type === type).value);
    const wallAsUtc = Date.UTC(
      g('year'), g('month') - 1, g('day'), g('hour'), g('minute'), g('second'),
    );
    return wallAsUtc - instant;
  };

  let start = utcMidnight - offsetMs(utcMidnight);
  start = utcMidnight - offsetMs(start); // second pass settles DST edges
  return new Date(start);
}

async function handleEvent(request, env) {
  const origin = request.headers.get('Origin') || '';
  if (!ALLOWED_ORIGINS.has(origin)) {
    return json({ ok: false, error: 'origin_not_allowed' }, 403);
  }
  const cors = corsHeaders(origin);

  if (!env.DB) return json({ ok: false, error: 'db_not_bound' }, 503, cors);

  const declaredLength = Number(request.headers.get('Content-Length') || 0);
  if (declaredLength > MAX_BODY_BYTES) {
    return json({ ok: false, error: 'payload_too_large' }, 413, cors);
  }

  const raw = await request.text();
  if (new TextEncoder().encode(raw).length > MAX_BODY_BYTES) {
    return json({ ok: false, error: 'payload_too_large' }, 413, cors);
  }

  let payload;
  try {
    payload = JSON.parse(raw);
  } catch {
    return json({ ok: false, error: 'invalid_json' }, 400, cors);
  }
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return json({ ok: false, error: 'invalid_payload' }, 400, cors);
  }
  // tracker.js sends consent:true only after its consent check passes.
  // Legacy payloads without the flag are accepted; an explicit non-true
  // flag is always rejected.
  if ('consent' in payload && payload.consent !== true) {
    return json({ ok: false, error: 'consent_required' }, 403, cors);
  }

  const event = clean(payload.event, 40);
  if (!ALLOWED_EVENTS.has(event)) {
    return json({ ok: false, error: 'event_not_allowed' }, 400, cors);
  }

  const session = cleanSession(payload.session);
  if (!session) {
    return json({ ok: false, error: 'invalid_session' }, 400, cors);
  }
  if (rateLimited(session)) {
    return json({ ok: false, error: 'rate_limited' }, 429, cors);
  }

  let category = null;
  if (event === 'assistant_question_category') {
    const rawCategory = clean(payload.category, 20);
    category = ALLOWED_CATEGORIES.has(rawCategory) ? rawCategory : 'other';
  }

  let step = null;
  const stepMatch = event.match(/^demo_step_([1-4])$/);
  if (stepMatch) {
    step = Number(stepMatch[1]);
  } else if (event === 'demo_drop_step') {
    const rawStep = Number(payload.step);
    if (!Number.isInteger(rawStep) || rawStep < 1 || rawStep > 4) {
      return json({ ok: false, error: 'invalid_step' }, 400, cors);
    }
    step = rawStep;
  }

  const device = clean(payload.device, 12);
  const row = {
    // Server timestamp is authoritative; client clocks are not trusted.
    ts: new Date().toISOString(),
    event,
    path: cleanPath(payload.path),
    referrer_host: cleanHost(payload.referrer_host) || null,
    utm_source: cleanToken(payload.utm_source, 60) || null,
    utm_medium: cleanToken(payload.utm_medium, 60) || null,
    utm_campaign: cleanToken(payload.utm_campaign, 80) || null,
    language: cleanLanguage(payload.language) || null,
    device: ALLOWED_DEVICES.has(device) ? device : 'unknown',
    session,
    country: cleanCountry(request),
    category,
    step,
  };

  await env.DB.prepare(
    `INSERT INTO events
       (ts, event, path, referrer_host, utm_source, utm_medium, utm_campaign,
        language, device, session, country, category, step)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  )
    .bind(
      row.ts, row.event, row.path, row.referrer_host, row.utm_source,
      row.utm_medium, row.utm_campaign, row.language, row.device,
      row.session, row.country, row.category, row.step,
    )
    .run();

  return json({ ok: true }, 202, cors);
}

async function handleStats(request, env) {
  // No CORS headers here on purpose: the secret must never live in browser
  // code. The dashboard collector reads /stats server-side.
  if (!env.STATS_SECRET) {
    return json({ ok: false, error: 'stats_secret_not_configured' }, 503);
  }
  const provided = request.headers.get('x-ad9ai-stats-secret') || '';
  if (!timingSafeEqual(provided, env.STATS_SECRET)) {
    return json({ ok: false, error: 'unauthorized' }, 401);
  }
  if (!env.DB) return json({ ok: false, error: 'db_not_bound' }, 503);

  const now = new Date();
  const todayStart = warsawDayStartUtc(now).toISOString();
  const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString();

  const totalsSql = `
    SELECT COUNT(*) AS events,
           COUNT(DISTINCT session) AS sessions,
           SUM(event = 'pageview') AS pageviews,
           SUM(event = 'demo_click') AS demo_clicks,
           SUM(event = 'pricing_view') AS pricing_views,
           SUM(event = 'assistant_open') AS assistant_opens,
           SUM(event = 'assistant_demo_start') AS demo_starts,
           SUM(event = 'demo_submit_click') AS demo_submit_clicks,
           SUM(event = 'contact_click') AS contact_clicks,
           SUM(event = 'newsletter_signup') AS newsletter_signups
    FROM events WHERE ts >= ?`;

  const statements = [
    env.DB.prepare(totalsSql).bind(todayStart),
    env.DB.prepare(totalsSql).bind(sevenDaysAgo),
    env.DB.prepare(
      `SELECT event, COUNT(*) AS n, COUNT(DISTINCT session) AS sessions
       FROM events WHERE ts >= ? GROUP BY event ORDER BY n DESC`,
    ).bind(todayStart),
    env.DB.prepare(
      `SELECT event, COUNT(*) AS n, COUNT(DISTINCT session) AS sessions
       FROM events WHERE ts >= ? GROUP BY event ORDER BY n DESC`,
    ).bind(sevenDaysAgo),
    env.DB.prepare(
      `SELECT COALESCE(utm_source, '(direct)') AS source,
              COUNT(*) AS events,
              COUNT(DISTINCT session) AS sessions,
              SUM(event = 'pageview') AS pageviews,
              SUM(event = 'demo_click') AS demo_clicks,
              SUM(event = 'assistant_demo_start') AS demo_starts
       FROM events WHERE ts >= ?
       GROUP BY source ORDER BY sessions DESC, events DESC LIMIT 20`,
    ).bind(sevenDaysAgo),
    env.DB.prepare(
      `SELECT COALESCE(country, '(unknown)') AS country,
              COUNT(*) AS events,
              COUNT(DISTINCT session) AS sessions
       FROM events WHERE ts >= ?
       GROUP BY country ORDER BY sessions DESC, events DESC LIMIT 20`,
    ).bind(sevenDaysAgo),
    env.DB.prepare(
      `SELECT path, COUNT(*) AS pageviews, COUNT(DISTINCT session) AS sessions
       FROM events WHERE ts >= ? AND event = 'pageview'
       GROUP BY path ORDER BY pageviews DESC LIMIT 20`,
    ).bind(sevenDaysAgo),
    env.DB.prepare(
      `SELECT category, COALESCE(language, '(unknown)') AS language, COUNT(*) AS n
       FROM events
       WHERE ts >= ? AND event = 'assistant_question_category'
       GROUP BY category, language ORDER BY n DESC LIMIT 30`,
    ).bind(sevenDaysAgo),
    env.DB.prepare(
      `SELECT substr(ts, 1, 10) AS day_utc, COUNT(*) AS events,
              COUNT(DISTINCT session) AS sessions,
              SUM(event = 'pageview') AS pageviews
       FROM events WHERE ts >= ?
       GROUP BY day_utc ORDER BY day_utc ASC`,
    ).bind(sevenDaysAgo),
  ];

  const [
    todayTotals, sevenDayTotals, todayByEvent, sevenDayByEvent,
    bySource, byCountry, byPath, byCategory, byDay,
  ] = await env.DB.batch(statements);

  const firstRow = (result) => (result.results && result.results[0]) || {};
  const rows = (result) => result.results || [];

  return json({
    ok: true,
    generated_at: now.toISOString(),
    today_start_europe_warsaw: todayStart,
    seven_days_start: sevenDaysAgo,
    today: firstRow(todayTotals),
    last_7_days: firstRow(sevenDayTotals),
    today_by_event: rows(todayByEvent),
    last_7_days_by_event: rows(sevenDayByEvent),
    last_7_days_by_source: rows(bySource),
    last_7_days_by_country: rows(byCountry),
    last_7_days_by_path: rows(byPath),
    last_7_days_question_categories: rows(byCategory),
    last_7_days_by_day_utc: rows(byDay),
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/health' && request.method === 'GET') {
      return json({ ok: true, service: 'ad9ai-analytics' });
    }

    if (url.pathname === '/event') {
      if (request.method === 'OPTIONS') {
        const origin = request.headers.get('Origin') || '';
        if (!ALLOWED_ORIGINS.has(origin)) {
          return json({ ok: false, error: 'origin_not_allowed' }, 403);
        }
        return new Response(null, { status: 204, headers: corsHeaders(origin) });
      }
      if (request.method !== 'POST') {
        return json({ ok: false, error: 'method_not_allowed' }, 405);
      }
      try {
        return await handleEvent(request, env);
      } catch (err) {
        console.error('event insert failed', err && err.message);
        return json({ ok: false, error: 'internal_error' }, 500);
      }
    }

    if (url.pathname === '/stats') {
      if (request.method !== 'GET') {
        return json({ ok: false, error: 'method_not_allowed' }, 405);
      }
      try {
        return await handleStats(request, env);
      } catch (err) {
        console.error('stats query failed', err && err.message);
        return json({ ok: false, error: 'internal_error' }, 500);
      }
    }

    return json({ ok: false, error: 'not_found' }, 404);
  },

  /* Optional daily retention cleanup. Enable a Cron Trigger in the
   * Cloudflare dashboard (Worker -> Settings -> Triggers) or via wrangler;
   * see DEPLOY-CLOUDFLARE.md. Raw events are kept 90 days. */
  async scheduled(event, env, ctx) {
    if (!env.DB) return;
    const cutoff = new Date(
      Date.now() - RETENTION_DAYS * 24 * 60 * 60 * 1000,
    ).toISOString();
    ctx.waitUntil(
      env.DB.prepare('DELETE FROM events WHERE ts < ?').bind(cutoff).run(),
    );
  },
};
