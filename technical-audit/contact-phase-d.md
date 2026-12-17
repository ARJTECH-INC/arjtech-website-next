# Phase D: Contact form integration status

Branch: feature/contact-consultation-form; PR #37 remains Draft.

Implemented: browser-side form validation, service preselection, Turnstile explicit rendering, honeypot, Worker POST with readable JSON, success/partial/error handling, generated UUID and basic duplicate-submit protection, timeout/unknown-result warning, responsive UI.

Safety gate: `contact/turnstile-config.js` has an empty public siteKey. The submit button remains disabled until the approved public staging Turnstile site key is added. Never put the Turnstile secret or Apps Script shared secret in GitHub.

Worker endpoint: https://<scrubbed-url-domain>/submit
Worker forwarding currently disabled. Do not enable in production or promote PR until staging browser end-to-end validation.

Remaining: add approved public site key; confirm privacy policy URL; test Jekyll build, browser console, keyboard/mobile, invalid token, rate limiting, 503, success/partial/unknown responses; verify no duplicate records on retry; review and only then enable controlled staging forwarding.

Known limitation: The Worker currently treats a matching submission ID as a duplicate without comparing payload content. The browser preserves an ID for an unchanged retry, but payload-binding protection should be added server-side before public launch. A network timeout may have recorded the request; the UI instructs users not to blindly retry.
