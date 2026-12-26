#!/usr/bin/env bash
# Run while your services are up. Example:
#   USER_NAME=testuser PASSWORD=yourpass SENTIMENT=https://your-analyzer-url bash save_curl_outputs.sh
DJANGO=${DJANGO:-http://localhost:8000}
API=${API:-http://localhost:3030}
: "${USER_NAME:?set USER_NAME}" "${PASSWORD:?set PASSWORD}" "${SENTIMENT:?set SENTIMENT}"

run() { # output file, then curl arguments
  local out=$1; shift
  { printf 'curl'; printf ' %q' "$@"; printf '\n'; curl -sS "$@" 2>&1; printf '\n'; } > "$out"
  echo "== $out"; cat "$out"
}

run loginuser -c cookies.txt -X POST "$DJANGO/djangoapp/login" -H "Content-Type: application/json" \
  -d "{\"userName\":\"$USER_NAME\",\"password\":\"$PASSWORD\"}"
run logoutuser -b cookies.txt "$DJANGO/djangoapp/logout"
run getdealerreviews "$API/fetchReviews/dealer/15"
run getalldealers "$API/fetchDealers"
run getdealerbyid "$API/fetchDealer/15"
run getdealersbyState "$API/fetchDealers/Kansas"
run getallcarmakes "$DJANGO/djangoapp/get_cars"
run analyzereview "${SENTIMENT%/}/analyze/Fantastic%20services"
rm -f cookies.txt
