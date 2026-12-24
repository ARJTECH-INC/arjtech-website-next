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

for retired in _site/managed-services/index.html _site/managed-services/microsoft/index.html; do
  if [ -f "$retired" ]; then
    echo "ERROR: Retired managed-service page is still published: $retired"
    fail=1
  fi
done

if grep -RinE "ARJTECH (client|customer).*(Bank of Canada|Rocky View County|CGI)" _site 2>/dev/null; then
  echo "ERROR: Prior professional experience may be represented as ARJTECH client work."
  fail=1
fi

for required in _site/microsoft/index.html _site/microsoft/microsoft-365/index.html _site/business-solutions/index.html; do
  if [ ! -f "$required" ]; then
    echo "ERROR: Required active service page missing: $required"
    fail=1
  fi
done

if grep -RinE "guaranteed savings|guaranteed migration|24[[:space:]]*x[[:space:]]*7 support" _site/microsoft _site/business-solutions 2>/dev/null; then
  echo "ERROR: Unsupported Microsoft or Business Solutions service claim detected."
  fail=1
fi

if grep -RinE "Fortinet (Select|Advanced|Expert) Partner|Fortinet (MSSP|Certified Partner)|Fortinet (Cloud Security|SD-WAN|SASE|Security Operations) Speciali[sz]ation" _site 2>/dev/null; then
  echo "ERROR: Unsupported Fortinet tier, MSSP, certification or specialization claim detected."
  fail=1
fi

if grep -RinE "Ingram[[:space:]]*Micro|PAX8|Pax8" _site 2>/dev/null; then
  echo "ERROR: Internal distributor or channel ecosystem name is publicly exposed."
  fail=1
fi

exit "$fail"
