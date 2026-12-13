# Phase 1 Release Gate

This directory records the evidence required before Phase 1 is promoted from `develop` to `main`.

## Gate sequence

1. **RG-01 Build** — Jekyll builds with the production configuration.
2. **RG-02 Content policy** — the repository content-policy check passes.
3. **RG-03 Structure** — required pages, assets, configuration files and workflows exist.
4. **RG-04 Link integrity** — generated internal links pass the offline link check.
5. **RG-05 Environment safety** — no committed `CNAME`; production indexing and environment controls are reviewed.
6. **RG-06 Accessibility and UX** — keyboard navigation, skip link, responsive navigation, contrast and form behaviour are manually reviewed.
7. **RG-07 Content and brand** — service claims, partner references, contact routing, logo use, spelling and page metadata are approved.
8. **RG-08 Release approval** — audit findings are resolved or explicitly accepted before merge.

## Evidence

Automated evidence is produced by `.github/workflows/03-release-gate.yml`. Manual results and exceptions are recorded in `release-gates/phase-1-checklist.md` and `technical-audit/phase-1-audit.md`.
