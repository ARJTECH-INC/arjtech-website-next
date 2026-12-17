/* ARJTECH consultation form, Phase D. No backend secrets are stored here. */
(function () {
  'use strict';
  const form = document.getElementById('consultation-form');
  if (!form) return;
  const button = document.getElementById('consultation-submit');
  const status = document.getElementById('consultation-status');
  const challenge = document.getElementById('consultation-turnstile');
  const config = window.ARJTECH_CONSULTATION || {};
  const endpoint = 'https://<scrubbed-url-domain>/submit';
  const expectedOrigin = 'https://<scrubbed-url-domain>';
  let widgetId = null, token = '', busy = false, submissionId = null, fingerprint = null;
  const params = new URLSearchParams(location.search);
  const serviceMap = {architecture:'Architecture & Advisory',network:'Network & Infrastructure',security:'Cybersecurity',microsoft:'Microsoft 365','microsoft-365':'Microsoft 365','managed-microsoft':'Microsoft 365','business-solutions':'Business Solutions','google-workspace':'Google Workspace',cloud:'Cloud & Platforms','managed-services':'Managed Services'};
  if (serviceMap[params.get('practice')]) form.elements.service.value = serviceMap[params.get('practice')];
  function message(text, state) { status.textContent = text; status.dataset.state = state || 'info'; }
  function setBusy(value) { busy = value; button.disabled = value || !token; button.textContent = value ? 'Sending request…' : 'Send consultation request'; }
  function resetChallenge() { token = ''; if (widgetId !== null && window.turnstile) window.turnstile.reset(widgetId); setBusy(false); }
  function init() {
    if (location.origin !== expectedOrigin || !config.siteKey || !/^[A-Za-z0-9_-]{10,}$/.test(config.siteKey)) {
      button.disabled = true; button.textContent = 'Submission setup in progress';
      message('The consultation form is being prepared for staging. Submissions are not enabled yet.');
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://<scrubbed-url-domain>/turnstile/v0/api.js?render=explicit';
    script.async = true;
    script.onload = function () {
      try {
        widgetId = window.turnstile.render(challenge, {
          sitekey: config.siteKey, theme: 'auto',
          callback: function (value) { token = value; setBusy(false); message('Security check complete. You can submit your request.'); },
          'expired-callback': function () { token = ''; setBusy(false); message('Security check expired. Complete it again before submitting.', 'warning'); },
          'error-callback': function () { token = ''; setBusy(false); message('Security verification is unavailable. Please try refreshing the page.', 'error'); return true; }
        });
        message('Complete the security check to enable submission.');
      } catch (_) { message('Security verification could not be initialized.', 'error'); }
    };
    script.onerror = function () { message('Security verification could not be loaded.', 'error'); };
    document.head.appendChild(script);
  }
  form.addEventListener('input', function () { if (!busy) { submissionId = null; fingerprint = null; } });
  form.addEventListener('change', function () { if (!busy) { submissionId = null; fingerprint = null; } });
  form.addEventListener('submit', async function (event) {
    event.preventDefault();
    if (busy) return;
    if (!form.reportValidity()) { message('Please complete the required fields.', 'error'); return; }
    if (!token) { message('Complete the security check before submitting.', 'error'); return; }
    const data = Object.fromEntries(new FormData(form).entries());
    data.consent = form.elements.consent.checked ? 'Yes' : '';
    data.turnstileToken = token;
    const snapshot = JSON.stringify(Object.fromEntries(Object.entries(data).filter(([key]) => key !== 'turnstileToken')));
    if (!submissionId || fingerprint !== snapshot) { submissionId = crypto.randomUUID(); fingerprint = snapshot; }
    data.submissionId = submissionId;
    setBusy(true);
    message('Submitting your consultation request…');
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch(endpoint, { method:'POST', mode:'cors', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data), signal:controller.signal });
      let result;
      try { result = await response.json(); } catch (_) { throw new Error('unconfirmed'); }
      if (response.ok && result.recorded === true && result.submissionId === submissionId) {
        if (response.status === 200 && result.result === 'ok') {
          message('Thank you! Your request has been received. We will be in touch shortly.', 'success');
        } else {
          message('Your request has been recorded. Our team will follow up if a notification needs attention.', 'success');
        }
        form.reset(); submissionId = null; fingerprint = null; resetChallenge(); button.disabled = true;
        return;
      }
      if (response.status === 429) message('Too many attempts. Please try again later.', 'warning');
      else if (response.status === 503 && result.error === 'integration_not_enabled') message('The staging contact form is not accepting submissions yet.', 'warning');
      else if (response.status === 403 || result.error === 'turnstile_required') message('Security verification failed. Please complete a new check.', 'error');
      else if (result.error === 'outcome_unknown' || result.error === 'backend_unconfirmed') message('We could not confirm your request. Please contact ARJTECH before submitting it again.', 'warning');
      else message('Your request could not be confirmed. Please contact ARJTECH directly.', 'error');
    } catch (_) {
      message('We could not confirm whether your request was received. Please contact ARJTECH before submitting again.', 'warning');
    } finally { clearTimeout(timeout); resetChallenge(); }
  });
  init();
})();
