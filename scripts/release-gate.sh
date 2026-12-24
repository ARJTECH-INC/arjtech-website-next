#!/usr/bin/env bash
set -euo pipefail
failures=0
pass() { printf 'PASS: %s\n' "$1"; }
fail() { printf 'FAIL: %s\n' "$1"; failures=$((failures + 1)); }
required_paths=(
  "Gemfile" "_config.yml" "_config.production.yml" "_layouts/default.html"
  "index.html" "404.html" "robots.txt" "_redirects"
  "about/index.html" "architecture/index.html" "business-solutions/index.html"
  "cloud/index.html" "contact/index.html" "cybersecurity/index.html"
  "network-infrastructure/index.html" "partners/index.html" "privacy/index.html"
  ".github/workflows/01-pr-validation.yml" ".github/workflows/02-deploy-staging.yml"
)
for path in "${required_paths[@]}"; do
  if [[ -e "$path" ]]; then pass "required path exists: $path"; else fail "missing required path: $path"; fi
done
for retired in "managed-services/index.html" "managed-services/microsoft/index.html"; do
  if [[ -e "$retired" ]]; then fail "retired page still exists: $retired"; else pass "retired page absent: $retired"; fi
done
if ! grep -Fxq '/managed-services/ /business-solutions/ 301' _redirects || ! grep -Fxq '/managed-services/microsoft/ /microsoft/ 301' _redirects; then
  fail "Managed Services 301 redirect rules missing"
else
  pass "Managed Services 301 redirect rules present"
fi
if [[ -e CNAME ]]; then fail "CNAME must not be committed on the release-candidate branch"; else pass "no committed CNAME"; fi
if grep -q '^environment: production' _config.production.yml; then pass "production environment is declared"; else fail "production environment declaration missing"; fi
if grep -q '^search_indexing: true' _config.production.yml; then
  pass "production search indexing is enabled"
else
  printf 'REVIEW: production search indexing is not enabled; confirm the intended launch posture\n'
fi
if [[ $failures -gt 0 ]]; then printf '%s release-gate check(s) failed.\n' "$failures"; exit 1; fi
printf 'Release-gate structure checks passed.\n'
