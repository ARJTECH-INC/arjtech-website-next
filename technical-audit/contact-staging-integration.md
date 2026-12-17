# Staging consultation form integration gate

Status: FRONT-END PREPARED; SUBMISSION DISABLED. This branch must not be presented as an operational contact form until a separate Google Sheet and Apps Script deployment are configured and tested. Production services are unchanged.

## Business decision
- New staging form and new staging-only Google Sheet; do not reuse the production Sheet ID or Apps Script deployment.
- Preserve the production field structure, business notification and requester acknowledgement, but use staging-specific destinations and test data.
- Do not publish the internal recipient address on the public form.

## Backend prerequisites
1. In the ARJTECH Google Workspace account, create a separate spreadsheet named `ARJTECH Staging Consultation Submissions` with a `Submissions` worksheet.
2. Create a bound Apps Script project and configure its Script Properties: `STAGING_SHEET_ID`, `NOTIFY_EMAIL`, `FROM_ALIAS`. Never commit private values or tokens.
3. Implement validated `doPost`, honeypot, locking, sheet append, internal notification and requester acknowledgement. Make failures observable: sheet writes and email failures should not be silently treated as success.
4. Deploy as a separate web app with approved access restrictions; document deployment URL privately. Confirm browser cross-origin behavior before choosing the frontend transport. The old `mode: no-cors` pattern cannot verify a backend success response.
5. Test with synthetic data: exactly one new row, notification, acknowledgement, error path, spam handling, consent, and mobile/keyboard behavior.
6. Only after successful integration, enable the form submit button and replace the staging-only status text. Use a reviewed feature PR; do not edit production contact.js or existing Apps Script.

## Current branch limitations
- No new Google Sheet or Apps Script deployment has been created by GitHub MCP.
- The form is intentionally disabled, so visitors cannot submit data or receive a misleading success message.
- Final production privacy policy must be approved before public launch.
