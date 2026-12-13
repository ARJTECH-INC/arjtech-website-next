# Phase 1 Technical Audit

Status: In progress

Branch audited: `develop`

Audit baseline: `7daad7529314327145690374dc8fea848bc418fd`

Remediation branch: `feature/phase-1-audit-remediation`

## Scope reviewed

- Repository and branch structure
- Jekyll configuration and environment separation
- GitHub Actions validation and release controls
- Shared layout, navigation, CSS and JavaScript
- Homepage, contact, partners, privacy and 404 paths
- Robots, sitemap, canonical and indexing behaviour
- Release safety, accessibility and content governance

## Findings

### TA-001 — Dedicated closeout release gate

**Severity:** High  
**Status:** Remediated

The production-candidate workflow now performs the production build, required-path checks, content-policy execution, offline link validation and artifact upload.

### TA-002 — Production public URL is not configured

**Severity:** High  
**Status:** Open  
**Owner:** Release owner

`_config.production.yml` enables production indexing but does not define `url`. The shared layout only emits canonical links in production, and `robots.txt` builds the sitemap location with `absolute_url`. Add the approved public origin before promotion to `main`, then verify canonical and sitemap URLs in the generated output.

### TA-003 — Privacy notice conflicts with production analytics posture

**Severity:** High  
**Status:** Open  
**Owner:** Business owner

The production configuration sets `analytics_enabled: true`, while the privacy page says the final notice will be reviewed before analytics is enabled. Keep analytics disabled until the privacy notice and actual collection behaviour are approved, or publish the approved notice before enabling analytics.

### TA-004 — Logo remains embedded in configuration

**Severity:** Medium  
**Status:** Open  
**Owner:** Web maintainer

The logo is stored as a large base64 data URI in `_config.yml`. Move the approved logo to a versioned file under `assets/` and reference that asset from the shared layout and metadata configuration.

### TA-005 — Global keyboard focus treatment is incomplete

**Severity:** High  
**Status:** Open  
**Owner:** Web maintainer

The stylesheet provides a focused skip-link state but no explicit global `:focus-visible` treatment for navigation links, cards, buttons, contact options or the menu button. Add a consistent visible focus indicator and verify it against light and dark backgrounds.

### TA-006 — Mobile menu interaction needs completion

**Severity:** Medium  
**Status:** Open  
**Owner:** Web maintainer

The menu button toggles the navigation and updates `aria-expanded`. The script does not close the menu with Escape, return focus to the button, or close the menu after a navigation selection. Add these behaviours and verify keyboard-only use at the mobile breakpoint.

### TA-007 — Contact route is email-only

**Severity:** Medium  
**Status:** Review required  
**Owner:** Business owner

The homepage labels the primary action `Book a 20-Min Consult`, but the contact page offers `mailto:` actions rather than a booking workflow. Either change the label to accurately describe an email-based request or implement an approved scheduling path.

### TA-008 — Homepage proof statement requires source approval

**Severity:** Medium  
**Status:** Review required  
**Owner:** Business owner

The homepage publishes `17+ Years of enterprise infrastructure experience` and explains that experience statements refer to founder professional experience. Confirm the number and wording against approved corporate positioning before production publication.

### TA-009 — Partner wording is appropriately guarded but requires final sign-off

**Severity:** Medium  
**Status:** Review required  
**Owner:** Business owner

The partners page avoids publishing unvalidated program designations and says formal relationship status will only be published after validation. Confirm every named ecosystem and any future logo or designation against the applicable authorization before launch.

### TA-010 — Privacy page metadata is incomplete

**Severity:** Low  
**Status:** Open  
**Owner:** Web maintainer

The privacy page has a title but no page-specific description, so it falls back to the site-wide description. Add an accurate privacy-specific description when the final notice is written.

### TA-011 — 404 path provides recovery

**Severity:** Informational  
**Status:** Verified in source

The 404 page is non-indexable and provides a route back to the ARJTECH homepage. Rendered-host behaviour still needs verification after deployment.

### TA-012 — Environment separation is coherent

**Severity:** Informational  
**Status:** Verified in source

Development and staging disable analytics and indexing. Staging uses the repository base path. Production enables indexing and analytics, subject to TA-002 and TA-003.

## Required release blockers

The following findings must be resolved before promotion to `main`:

- TA-002 — configure and validate the approved production origin
- TA-003 — align privacy notice, collection behaviour and analytics setting
- TA-005 — add and test visible keyboard focus treatment

## Manual rendered-site verification still required

- Keyboard traversal and visible focus at desktop and mobile widths
- Escape and focus behaviour for the mobile menu
- Colour contrast for text, controls and focused states
- Heading order on all Phase 1 pages
- Generated canonical, robots and sitemap URLs
- Header, footer, cards, contact routes and 404 recovery
- Logo clarity at supported viewport sizes

## Release recommendation

**Current decision: HOLD for production promotion.**

The automated gates are healthy, but the open production-origin, privacy/analytics and keyboard-focus findings are release blockers. Continue remediation on `feature/phase-1-audit-remediation`, rerun the release gate, then complete rendered-site verification before opening a promotion pull request.
