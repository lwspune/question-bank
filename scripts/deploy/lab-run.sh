#!/usr/bin/env bash
# TRIAL LAB (CLOUDFLARE_MOVE_SPEC.md Appendix B). Run by .github/workflows/cf-lab.yml on the
# saved build: no Next build.
#
# Experiments 1-3 (lab runs 46344218628, 46345250219, a82ca1c72): the two-byte text fix; one
#   copy 114 -> 59.6 MiB before any work; the fixed Worker serves pages on real Cloudflare.
# Experiment 4 (lab run 46470412903, saved build of run 46449042795): on real Cloudflare the
#   same 7 copies served 105 requests over 35 kinds of page and none was replaced; in the local
#   engine 53.3 MiB of a copy's 121 MiB is the Worker's own code text. Memory is not the blocker.
#
# Experiment 5 (this file): WHERE DOES THE TIME GO? From India the Worker took 0.7-0.9 s to the
# first byte against Vercel's 0.13 s, while reporting ~170 ms of its own work. Deploy the same
# saved build, warm a few pages so their copies sit in R2, then hold the Worker up for
# HOLD_SECONDS so it can be timed from India (no-server control /__isolate, a stored page, a
# fresh page, the static files' headers). The workflow takes it down afterwards.
set -u

export OPEN_NEXT_DEPLOY=true WRANGLER_SEND_METRICS=false
SECRETS="$RUNNER_TEMP/lab-secrets.json"
HOLD_SECONDS="${HOLD_SECONDS:-900}"

npx wrangler deploy scripts/deploy/trial-entry.mjs --secrets-file="$SECRETS" 2>&1 | tee deploy.log | grep -E "Total Upload|Startup Time|workers\.dev|ERROR|rror|code:" | sed -E 's/\x1b\[[0-9;]*m//g' || true
base=$(grep -oE 'https://[a-z0-9.-]+\.workers\.dev' deploy.log | head -n 1)
if [ -z "$base" ]; then echo "no address: the deploy failed"; exit 0; fi
echo "$base" > "$RUNNER_TEMP/lab-base.txt"
for _ in $(seq 1 18); do
  code=$(curl -s -o /dev/null -w '%{http_code}' --max-time 30 "$base/__isolate" || true)
  [ "$code" = "200" ] && break
  sleep 10
done
echo "address answers: $code"

# Warm: first visits render and store each page in R2, so India sees stored copies.
for p in / /pricing /notes/nda-maths/statistics/dispersion /notes/cbse-12-physics/electric-charges-and-fields/cbp-ef-charge /visuals/cds-maths /questions/nda/biology/cell-biology /guide/nda-maths/strategy; do
  for n in 1 2; do
    echo "warm $p #$n: $(curl -s -o /dev/null -w '%{http_code} %{time_starttransfer}s' --max-time 60 "$base$p")"
  done
done

echo "HOLDING the Worker up for $HOLD_SECONDS s for the check from India (started $(date -u +%H:%M:%S) UTC)"
sleep "$HOLD_SECONDS"
echo "hold over"
