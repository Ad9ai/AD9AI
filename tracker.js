/* AD9AI own aggregate analytics tracker (Cloudflare Worker + D1).
   Consent-gated by the site cookie banner: nothing is sent unless the
   visitor accepted analytics (cookie ad9ai-analytics-consent=accepted).
   Anonymous aggregate events only: no personal data, no fingerprinting,
   no chat text, no form contents, no identifying anonymous visitors. */
(function () {
  'use strict';
  var ENDPOINT = 'https://ad9ai-analytics.aatif-ad9ai.workers.dev/event';
  var ALLOWED = ['pageview','demo_click','bot_comment_click','newsletter_signup','contact_click','pricing_view','assistant_open','assistant_question_category','assistant_demo_start','demo_step_1','demo_step_2','demo_step_3','demo_step_4','demo_drop_step','demo_submit_click'];
  var CATEGORIES = ['pricing','demo','pilot','languages','handover','other'];
  var pageviewSent = false;
  var pricingSent = false;

  function hasConsent() {
    if (window.AD9AI_ANALYTICS_CONSENT === true) return true;
    if (/(?:^|; )ad9ai-analytics-consent=accepted(?:;|$)/.test(document.cookie)) return true;
    try {
      var raw = localStorage.getItem('ad9ai_consent');
      if (!raw) return false;
      var parsed = JSON.parse(raw);
      return !!(parsed && parsed.analytics === true);
    } catch (e) { return false; }
  }

  function sessionId() {
    try {
      var id = sessionStorage.getItem('ad9ai_sid');
      if (!id) {
        id = 's_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
        sessionStorage.setItem('ad9ai_sid', id);
      }
      return id;
    } catch (e) { return 's_unknown'; }
  }

  function utm() {
    var q = new URLSearchParams(location.search);
    return {
      utm_source: (q.get('utm_source') || '').slice(0, 60),
      utm_medium: (q.get('utm_medium') || '').slice(0, 60),
      utm_campaign: (q.get('utm_campaign') || '').slice(0, 80)
    };
  }

  function device() {
    var w = window.innerWidth || 0;
    return w < 768 ? 'mobile' : (w < 1100 ? 'tablet' : 'desktop');
  }

  function send(event, extra) {
    if (!hasConsent() || ALLOWED.indexOf(event) === -1) return false;
    var payload = Object.assign({
      consent: true,
      event: event,
      ts: new Date().toISOString(),
      path: location.pathname,
      referrer_host: document.referrer ? new URL(document.referrer).hostname : '',
      language: (document.documentElement.lang || navigator.language || '').slice(0, 12),
      device: device(),
      session: sessionId()
    }, utm(), extra || {});
    var body = JSON.stringify(payload);
    if (navigator.sendBeacon) {
      return navigator.sendBeacon(ENDPOINT, new Blob([body], { type: 'application/json' }));
    }
    fetch(ENDPOINT, { method: 'POST', body: body, headers: { 'Content-Type': 'application/json' }, keepalive: true }).catch(function () {});
    return true;
  }

  function pageview() {
    if (pageviewSent) return;
    if (send('pageview')) pageviewSent = true;
  }

  window.AD9AI = window.AD9AI || {};
  window.AD9AI.track = send;
  window.AD9AI.assistantOpen = function(){ return send('assistant_open'); };
  window.AD9AI.questionCategory = function(category){
    if (CATEGORIES.indexOf(category) === -1) category = 'other';
    return send('assistant_question_category', {category: category});
  };
  window.AD9AI.assistantDemoStart = function(){ return send('assistant_demo_start'); };
  window.AD9AI.demoStep = function(step){
    step = Math.max(1, Math.min(4, parseInt(step,10)||1));
    return send('demo_step_' + step, {step: step});
  };
  window.AD9AI.demoDropStep = function(step){
    step = Math.max(1, Math.min(4, parseInt(step,10)||1));
    return send('demo_drop_step', {step: step});
  };
  window.AD9AI.demoSubmitClick = function(){ return send('demo_submit_click'); };

  function bind() {
    pageview();

    /* Consent accepted in the banner after load: count this pageview once.
       The banner sets the cookie in its own click handler; defer a tick. */
    document.addEventListener('click', function (e) {
      var t = e.target;
      if (t && t.closest && t.closest('[data-accept]')) {
        setTimeout(pageview, 0);
        return;
      }
      if (!t || !t.closest) return;
      var tagged = t.closest('[data-ad9ai-event]');
      if (tagged) { send(tagged.getAttribute('data-ad9ai-event')); return; }
      var a = t.closest('a[href]');
      if (a) {
        var href = a.getAttribute('href') || '';
        if (href.indexOf('mailto:') === 0) { send('contact_click'); return; }
        if (href === '#contact' || href === '#demo' || href.slice(-8) === '#contact') { send('demo_click'); return; }
        if (href === '#pricing') {
          if (!pricingSent && send('pricing_view')) pricingSent = true;
          return;
        }
      }
      if (t.closest('#copyemail')) send('contact_click');
    }, true);

    var leadForm = document.getElementById('leadform');
    if (leadForm) {
      leadForm.addEventListener('submit', function () { send('demo_submit_click'); });
    }

    var pricing = document.querySelector('#pricing,[data-ad9ai-pricing]');
    if (pricing && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        if (!pricingSent && entries[0].isIntersecting) {
          if (send('pricing_view')) pricingSent = true;
        }
      }, { threshold: 0.35 }).observe(pricing);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind);
  else bind();
})();
