# Phase 1 Closeout Checklist

Release candidate branch: `feature/phase-1-staging-closeout`

## Automated gates

- [x] Production Jekyll build succeeds
- [x] Required generated files exist: `index.html`, `404.html`, `robots.txt`
- [x] Required source pages and service hubs exist
- [x] Content-policy check succeeds
- [x] Offline internal-link check succeeds
- [x] No `CNAME` file is committed
- [x] Release-gate artifact is uploaded by GitHub Actions

## Manual technical review

- [x] Header and footer render correctly at mobile and desktop widths
- [x] Menu button is keyboard operable and exposes correct expanded state
- [x] Escape closes the mobile menu and returns focus
- [x] Navigation selection closes the mobile menu
- [x] Skip link reaches the main-content region
- [x] Focus styling is visible on links and buttons
- [x] Homepage headings and sections render in a logical hierarchy
- [x] Logo remains legible on header and footer backgrounds
- [x] Decorative logo images use empty alternative text
- [x] Staging environment banner is visible
- [x] Homepage renders without observed horizontal overflow at desktop and approximately 390 px

## Content, governance and release

- [x] Internal `Phase 1A preview` wording removed from customer-facing homepage content
- [x] Consultation calls to action align with the email-based request workflow
- [x] Founder-experience qualification retained with the `17+` statement
- [x] Partner wording remains conservative and avoids unvalidated program designations
- [x] Service language distinguishes advisory, implementation and managed services
- [x] Staging analytics and search indexing remain disabled
- [x] Privacy text matches the present staging data-collection posture
- [x] Pull request into `develop` was reviewed and approved
- [x] Promotion pull request from `develop` into `main` was reviewed and approved

## Deferred production activation gates

- [ ] Approve and configure the public production origin
- [ ] Verify production canonical and sitemap URLs
- [ ] Approve the final production privacy notice
- [ ] Approve analytics implementation before enabling analytics
- [ ] Approve search indexing before enabling indexing
- [ ] Complete final production-domain smoke testing

## Release decision

- Decision: **Phase 1 complete for staging**
- Approved by: Jay Shah
- Approval date: 2026-12-13
- Production authorization: **Not granted**
- Exceptions: Production-origin, privacy, analytics, indexing and production-domain verification remain deferred production gates.
