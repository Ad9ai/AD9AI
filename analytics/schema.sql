-- AD9AI analytics D1 schema
-- Database: ad9ai_analytics (binding name in the Worker: DB)
-- Paste this whole file into the D1 Console and execute it once.
-- Privacy: anonymous aggregate events only. No IP, no user-agent string,
-- no chat text, no name, no email, no form contents are stored here.

CREATE TABLE IF NOT EXISTS events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ts TEXT NOT NULL,               -- server timestamp, ISO 8601 UTC
  event TEXT NOT NULL CHECK (event IN (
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
    'bot_comment_click'
  )),
  path TEXT,                      -- pathname only, never query string
  referrer_host TEXT,             -- hostname only, never full referrer URL
  utm_source TEXT,
  utm_medium TEXT,
  utm_campaign TEXT,
  language TEXT,
  device TEXT CHECK (device IN ('mobile', 'tablet', 'desktop', 'unknown')),
  session TEXT,                   -- anonymous random per-browser-session id
  country TEXT,                   -- coarse edge country code, no IP stored
  category TEXT CHECK (
    category IS NULL
    OR category IN ('pricing', 'demo', 'pilot', 'languages', 'handover', 'other')
  ),
  step INTEGER CHECK (step IS NULL OR step BETWEEN 1 AND 4)
);

CREATE INDEX IF NOT EXISTS idx_events_ts ON events (ts);
CREATE INDEX IF NOT EXISTS idx_events_event_ts ON events (event, ts);
CREATE INDEX IF NOT EXISTS idx_events_session_ts ON events (session, ts);
CREATE INDEX IF NOT EXISTS idx_events_source_ts ON events (utm_source, ts);
CREATE INDEX IF NOT EXISTS idx_events_country_ts ON events (country, ts);

-- Manual lead bookkeeping: counts and status only.
-- The lead itself (email, message) stays in the AD9AI Gmail/FormSubmit
-- inbox. Never put name, email, company or message text in this table.
CREATE TABLE IF NOT EXISTS leads_manual (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  lead_date TEXT NOT NULL,        -- YYYY-MM-DD
  source TEXT,                    -- e.g. instagram, email, website
  campaign TEXT,
  language TEXT,
  status TEXT NOT NULL DEFAULT 'new' CHECK (
    status IN ('new', 'replied', 'demo_booked', 'pilot', 'paid', 'lost')
  ),
  note TEXT                       -- short internal note, no personal data
);

CREATE INDEX IF NOT EXISTS idx_leads_manual_date ON leads_manual (lead_date);
CREATE INDEX IF NOT EXISTS idx_leads_manual_status ON leads_manual (status);

-- Retention: raw events 90 days. The Worker's scheduled handler deletes
-- older rows when a Cron Trigger is enabled (see DEPLOY-CLOUDFLARE.md).
-- Manual equivalent, if ever needed:
-- DELETE FROM events WHERE ts < datetime('now', '-90 days');
