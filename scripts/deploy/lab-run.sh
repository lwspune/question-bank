#!/usr/bin/env bash
# TRIAL LAB (CLOUDFLARE_MOVE_SPEC.md Appendix B). Run by .github/workflows/cf-lab.yml on the
# saved build: no Next build.
#
# Experiments 1-3 (lab runs 46344218628, 46345250219, a82ca1c72): the two-byte text fix; one
#   copy 114 -> 59.6 MiB before any work; the fixed Worker serves pages on real Cloudflare.
# Experiment 4 (lab run 46470412903): on real Cloudflare the same 7 copies served 105 requests
#   over 35 kinds of page and none was replaced. Memory is not the blocker.
# Experiment 5 (lab run 46489685239): from Pune the request enters Cloudflare in Singapore and
#   the Worker runs in Mumbai; a stored page took 0.63 s to the first byte against Vercel's 0.29 s
#   (~0.15-0.2 s the Singapore-Mumbai hop, ~0.15 s the R2 read).
#
# Experiment 6 (this file, Step C5): the same saved build on a REAL address of our own zone,
# cf.pyqvault.com (pyqvault.com's DNS moved to Cloudflare on 2026-12-01, records unchanged). The
# Worker gets it as a custom domain, so Cloudflare creates the DNS record and certificate itself,
# and `wrangler delete` at the end removes both. Every answer on it must carry
# `X-Robots-Tag: noindex, nofollow` (worker-entry.mjs, Step C0); this checks that from the runner,
# then holds the Worker up for HOLD_SECONDS for the checks from India.
set -u

export OPEN_NEXT_DEPLOY=true WRANGLER_SEND_METRICS=false
SECRETS="$RUNNER_TEMP/lab-secrets.json"
HOLD_SECONDS="${HOLD_SECONDS:-1200}"
HOST="cf.pyqvault.com"

# The saved build carries its own wrangler.jsonc (no routes). Add the custom domain for this run.
node -e '
  const fs = require("fs");
  const t = fs.readFileSync("wrangler.jsonc", "utf8");
  const anchor = "\"workers_dev\": true,";
  if (!t.includes(anchor)) { console.error("wrangler.jsonc: no workers_dev line to anchor on"); process.exit(1); }
  fs.writeFileSync("wrangler.jsonc", t.replace(anchor, anchor + "\n  \"routes\": [{ \"pattern\": \"" + process.argv[1] + "\", \"custom_domain\": true }],"));
' "$HOST" || exit 0
grep -n "custom_domain" wrangler.jsonc

npx wrangler deploy scripts/deploy/trial-entry.mjs --secrets-file="$SECRETS" 2>&1 | tee deploy.log | grep -E "Total Upload|Startup Time|workers\.dev|$HOST|ERROR|rror|code:|permission|Authentication" | sed -E 's/\x1b\[[0-9;]*m//g' || true
echo "$HOST" > "$RUNNER_TEMP/lab-base.txt"

ok=""
code=""
for _ in $(seq 1 36); do
  code=$(curl -s -o /dev/null -w '%{http_code}' --max-time 20 "https://$HOST/__isolate" || true)
  if [ "$code" = "200" ]; then ok=1; break; fi
  sleep 10
done
echo "https://$HOST/__isolate answers: ${code:-none} (after waiting for the record and certificate)"

{
  echo "## Experiment 6: cf.pyqvault.com"
  echo '```'
  grep -E "Total Upload|Startup Time|$HOST" deploy.log | sed -E 's/\x1b\[[0-9;]*m//g' | head -n 6
  if [ -n "$ok" ]; then
    for p in / /robots.txt /notes/nda-maths/statistics/dispersion /visuals/cds-maths /_content/notes/nda-maths/statistics.json; do
      for n in 1 2; do
        line=$(curl -s -o /dev/null -D "$RUNNER_TEMP/h.txt" -w '%{http_code} ttfb=%{time_starttransfer}s' --max-time 60 "https://$HOST$p")
        robots=$(grep -i '^x-robots-tag' "$RUNNER_TEMP/h.txt" | tr -d '\r' | cut -d' ' -f2-)
        echo "$p #$n: $line x-robots-tag=[${robots:-MISSING}]"
      done
    done
  else
    echo "cf.pyqvault.com never answered 200; see the deploy log"
    tail -n 30 deploy.log | sed -E 's/\x1b\[[0-9;]*m//g'
  fi
  echo '```'
} | tee -a "$GITHUB_STEP_SUMMARY"

echo "HOLDING the Worker up for $HOLD_SECONDS s for the checks from India (started $(date -u +%H:%M:%S) UTC)"
sleep "$HOLD_SECONDS"
echo "hold over"
