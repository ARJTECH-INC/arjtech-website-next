# Phase D Contact page correction review

PR #37 must remain Draft. Production, main, develop and Cloudflare forwarding must remain unchanged (`ENABLE_FORWARDING=false`).

High-priority frontend fixes:
- No form input/change event clears a pending submission ID.
- The UI locks the form on timeout, unreadable response, backend_unconfirmed, outcome_unknown or other unclassified failure. It tells the visitor not to retry blindly.
- Only matching submissionId with recorded:true and HTTP 200/202 shows a recorded confirmation.
- Explicit pre-processing errors (Turnstile, validation, rate limit, forwarding disabled) have distinct user-facing messages.
- Turnstile token is reset after each attempt; no token or secret is logged.

Remaining before merging:
- Test browser behavior with real staging hostname and Cloudflare forwarding false, then controlled synthetic forwarding test.
- Review response status semantics and ensure Worker binds submission IDs to payloads to prevent replay with changed data.
- Verify privacy, mobile, accessibility, keyboard focus, screen-reader status and CI checks.
- Do not publish or merge solely on the strength of CI success.
