#!/usr/bin/env bash
set -euo pipefail

fail=0

if find _site/cloud/aws -type f 2>/dev/null | grep -q .; then
  echo "ERROR: AWS content is published."
  fail=1
fi

for path in _site/managed-services/security _site/managed-services/network _site/managed-services/cloud; do
  if find "$path" -type f 2>/dev/null | grep -q .; then
    echo "ERROR: Roadmap managed-service content is published at $path."
    fail=1
  fi
done

if grep -RinE "ARJTECH (client|customer).*(Bank of Canada|Rocky View County|CGI)" _site 2>/dev/null; then
  echo "ERROR: Prior professional experience may be represented as ARJTECH client work."
  fail=1
fi

for required in _site/microsoft/index.html _site/microsoft/microsoft-365/index.html _site/managed-services/microsoft/index.html; do
  if [ ! -f "$required" ]; then
    echo "ERROR: Required Phase 2 page missing: $required"
    fail=1
  fi
done

if grep -RinE "guaranteed savings|guaranteed migration|unlimited support|24[[:space:]]*x[[:space:]]*7 support" _site/microsoft _site/managed-services/microsoft 2>/dev/null; then
  echo "ERROR: Unsupported Microsoft service claim detected."
  fail=1
fi

exit "$fail"
