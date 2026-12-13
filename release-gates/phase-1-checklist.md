# Phase 1 Closeout Checklist

Release candidate branch: `feature/phase-1-closeout`

## Automated gates

- [ ] Production Jekyll build succeeds
- [ ] Required generated files exist: `index.html`, `404.html`, `robots.txt`
- [ ] Required source pages and service hubs exist
- [ ] Content-policy check succeeds
- [ ] Offline internal-link check succeeds
- [ ] No `CNAME` file is committed
- [ ] Release-gate artifact is uploaded by GitHub Actions

## Manual technical review

- [ ] Header and footer links work at mobile and desktop widths
- [ ] Menu button is keyboard operable and exposes correct expanded state
- [ ] Skip link reaches the main-content region
- [ ] Heading order is logical on every Phase 1 page
- [ ] Focus styling is visible on links, buttons and form controls
- [ ] Logo remains legible on header and footer backgrounds
- [ ] Images have appropriate alternative text or empty alt text when decorative
- [ ] Contact routes and email links are correct
- [ ] 404 page provides a clear path back into the site
- [ ] No development or staging banner appears in the production build

## Content, governance and release

- [ ] Page titles and descriptions are unique and approved
- [ ] Partner and technology statements are supportable
- [ ] Service language distinguishes advisory, implementation and managed services
- [ ] Privacy content matches the data actually collected
- [ ] Production URL and canonical behaviour are verified
- [ ] Search-indexing decision is approved
- [ ] All audit findings are closed, deferred with rationale, or accepted
- [ ] Pull request into `develop` is reviewed and approved
- [ ] Promotion pull request from `develop` into `main` is reviewed and approved

## Release decision

- Decision: Pending
- Approved by: Pending
- Approval date: Pending
- Exceptions: None recorded
