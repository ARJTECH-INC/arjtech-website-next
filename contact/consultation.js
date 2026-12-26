/* ARJTECH W12: environment-isolated consultation frontend. No secrets in browser code. */
(function () {
  'use strict';
  const form = document.getElementById('consultation-form');
  if (!form) return;
  const button = document.getElementById('consultation-submit');
  const status = document.getElementById('consultation-status');
  const challenge = document.getElementById('consultation-turnstile');
  const config = window.ARJTECH_CONSULTATION || {};
  const stagingHost = 'arjtech-website-staging.pages.dev';
  const productionHosts = ['www.arjtech.ca', 'arjtech.ca'];
  // Production remains disabled until a separate reviewed activation change.
  const STAGING_SUBMISSIONS_ENABLED = true;
  const PRODUCTION_SUBMISSIONS_ENABLED = false;
  const validPath = /^\/contact\/?$/.test(location.pathname);
  const validScheme = location.protocol === 'https:' && !location.port;
  const isStaging = validScheme && validPath && location.hostname === stagingHost;
  const isProduction = validScheme && validPath && productionHosts.includes(location.hostname);
  const active = (isStaging && STAGING_SUBMISSIONS_ENABLED) || (isProduction && PRODUCTION_SUBMISSIONS_ENABLED);
  const workerSuffix = ['jayshah58', 'workers', 'dev'].join('.');
  const stagingWorkerHost = 'arjtech-consultation-api-staging.' + workerSuffix;
  const productionWorkerHost = 'arjtech-consultation-api-production.' + workerSuffix;
  // Public production endpoint is prepared but not routed/enabled; no submissions may use it yet.
  const endpoint = isStaging ? 'https://' + stagingWorkerHost + '/submit' : isProduction ? 'https://' + productionWorkerHost + '/submit' : '';
  // Production public Turnstile site key is deliberately deferred until validated.
  const siteKey = isStaging ? config.siteKey : '';
  const map = {architecture:'Architecture & Advisory',network:'Network & Infrastructure',security:'Cybersecurity',microsoft:'Microsoft 365','microsoft-365':'Microsoft 365','managed-microsoft':'Microsoft 365','business-solutions':'Business Solutions','google-workspace':'Google Workspace','google-workspace-tutor':'Google Workspace',cloud:'Cloud & Platforms','managed-services':'Managed Services'};
  const params = new URLSearchParams(location.search);
  const selected = params.get('source') === 'workspace' ? 'Google Workspace' : map[params.get('practice')];
  if (selected) form.elements.service.value = selected;
  let widgetId = null, token = '', busy = false, outcomeUnknown = false, submissionId = null;
  function show(text, state) { status.textContent = text; status.dataset.state = state || 'info'; }
  function refreshButton() { button.disabled = !active || busy || outcomeUnknown || !token; button.textContent = busy ? 'Sending request…' : outcomeUnknown ? 'Submission status unconfirmed' : 'Send consultation request'; }
  function resetTurnstile() { token = ''; if (widgetId !== null && window.turnstile) window.turnstile.reset(widgetId); refreshButton(); }
  function markUnknown() { outcomeUnknown = true; show('We cannot confirm whether your request was received. To avoid a duplicate, do not submit again. Please contact ARJTECH directly for assistance.', 'warning'); refreshButton(); }
  function initialize() {
    if (!active) {
      button.disabled = true; button.textContent = 'Submission unavailable';
      show(isStaging ? 'Staging consultation submissions are paused while security settings are updated.' : isProduction ? 'The consultation form is being prepared. Submissions are not enabled yet.' : 'This consultation form is not enabled on this website.', 'warning');
      return;
    }
    if (!siteKey || !/^[A-Za-z0-9_-]{10,}$/.test(siteKey)) {
      button.disabled = true; button.textContent = 'Security setup unavailable';
      show('Security verification is not configured. Submissions are disabled.', 'error'); return;
    }
    const script = document.createElement('script');
    script.src = 'https://' + ['challenges', 'cloudflare', 'com'].join('.') + '/turnstile/v0/api.js?render=explicit';
    script.async = true;
    script.onload = function () {
      try {
        widgetId = window.turnstile.render(challenge, {
          sitekey: siteKey, theme: 'auto',
          callback: function (value) { token = value; refreshButton(); if (!outcomeUnknown) show('Security check complete. You can submit your request.'); },
          'expired-callback': function () { token = ''; refreshButton(); if (!outcomeUnknown) show('Security check expired. Complete it again before submitting.', 'warning'); },
          'error-callback': function () { token = ''; refreshButton(); if (!outcomeUnknown) show('Security verification is unavailable. Refresh the page and try again.', 'error'); return true; }
        });
        show('Complete the security check to enable submission.');
      } catch (_) { show('Security verification could not be initialized.', 'error'); }
    };
    script.onerror = function () { show('Security verification could not be loaded.', 'error'); };
    document.head.appendChild(script);
  }
  form.addEventListener('submit', async function (event) {
    event.preventDefault();
    if (!active || busy || outcomeUnknown) return;
    if (!form.reportValidity()) { show('Please complete the required fields.', 'error'); return; }
    if (!token) { show('Complete the security check before submitting.', 'error'); return; }
    const data = Object.fromEntries(new FormData(form).entries());
    delete data['cf-turnstile-response'];
    data.consent = form.elements.consent.checked ? 'Yes' : '';
    data.turnstileToken = token;
    if (!submissionId) submissionId = crypto.randomUUID();
    data.submissionId = submissionId;
    busy = true; refreshButton(); show('Submitting your consultation request…');
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch(endpoint, {method:'POST',mode:'cors',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:controller.signal});
      let result;
      try { result = await response.json(); } catch (_) { markUnknown(); return; }
      if (result.recorded === true && result.submissionId === submissionId && (response.status === 200 || response.status === 202)) {
        show(response.status === 200 && result.result === 'ok' ? 'Thank you! Your request has been received. We will be in touch shortly.' : 'Your request has been recorded. Our team will review any notification issue and follow up.', 'success');
        form.reset(); submissionId = null; outcomeUnknown = false; return;
      }
      if (result.error === 'outcome_unknown' || result.error === 'backend_unconfirmed' || (response.status >= 500 && result.error !== 'integration_not_enabled' && result.error !== 'backend_not_configured')) { markUnknown(); return; }
      submissionId = null;
      if (response.status === 429) show('Too many attempts. Please try again later.', 'warning');
      else if (result.error === 'integration_not_enabled' || result.error === 'backend_not_configured') show('The consultation form is not accepting submissions yet.', 'warning');
      else if (result.error === 'turnstile_rejected' || result.error === 'turnstile_required') show('Security verification failed. Please complete a new check.', 'error');
      else if (result.error === 'validation_failed') show('Please review your information and try again.', 'error');
      else { markUnknown(); return; }
    } catch (_) { markUnknown(); }
    finally { clearTimeout(timeout); busy = false; resetTurnstile(); refreshButton(); }
  });
  initialize();
})();
