#!/usr/bin/env bash
# TRIAL LAB (CLOUDFLARE_MOVE_SPEC.md Appendix B). Run by .github/workflows/cf-lab.yml on the
# saved build: no Next build.
#
# Experiment 1 (lab run 46344218628): the bundle is 54.6 MiB and 496 of its 57 million
#   characters are above code point 255, so V8 holds it all at two bytes a character. One copy
#   used 114.2 MiB before any work and 143.9 MiB after its first page (limit 128 MB).
# Experiment 2 (lab run 46345250219): with those characters written as escapes
#   (scripts/deploy/asciify-js.mjs) one copy used 59.6 MiB before any work and 89.2 MiB after
#   its first page, then climbed with each new page type.
#
# Experiment 3 (this file): the same fixed Worker on REAL Cloudflare. Deploy it to the test
# address, count how many pages one copy serves and how fast it answers
# (scripts/deploy/lab-reuse-test.mjs). The workflow takes the Worker down afterwards.
set -u

export OPEN_NEXT_DEPLOY=true WRANGLER_SEND_METRICS=false

echo "=================== rewriting the characters above 127 as escapes"
node --max-old-space-size=6144 scripts/deploy/asciify-js.mjs .open-next | tail -n 1 | tee asciify-done.md

echo "=================== what wrangler would upload"
rm -rf "$RUNNER_TEMP/out"
npx wrangler deploy scripts/deploy/trial-entry.mjs --dry-run --outdir "$RUNNER_TEMP/out" 2>&1 | grep -E "Total Upload|rror" || true
node --max-old-space-size=6144 scripts/deploy/lab-bundle-facts.mjs "$RUNNER_TEMP/out" | head -n 3 | tee bundle-facts.md

echo "=================== deploy to the test address"
npx wrangler deploy scripts/deploy/trial-entry.mjs --secrets-file="$RUNNER_TEMP/lab-secrets.json" 2>&1 | tee deploy.log | grep -E "Total Upload|Startup Time|Uploaded pyq|workers\.dev|ERROR|rror|code:" | sed -E 's/\x1b\[[0-9;]*m//g' || true
base=$(grep -oE 'https://[a-z0-9.-]+\.workers\.dev' deploy.log | head -n 1)
if [ -z "$base" ]; then echo "no address: the deploy failed"; exit 0; fi
echo "$base" > "$RUNNER_TEMP/lab-base.txt"

for _ in $(seq 1 18); do
  code=$(curl -s -o /dev/null -w '%{http_code}' --max-time 30 "$base/__isolate" || true)
  [ "$code" = "200" ] && break
  sleep 10
done
echo "address answers: $code; noindex header: $(curl -s -o /dev/null -D - --max-time 30 "$base/" | grep -i '^x-robots-tag' | tr -d '\r' | head -n 1)"

node scripts/deploy/lab-reuse-test.mjs "$base" "from the GitHub runner (US)" 2>&1 | tee reuse.md
{
  echo "## Experiment 3: the fixed Worker on Cloudflare"
  echo '```'
  cat asciify-done.md bundle-facts.md
  grep -E "Total Upload|Startup Time" deploy.log | sed -E 's/\x1b\[[0-9;]*m//g'
  echo '```'
  cat reuse.md
} >> "$GITHUB_STEP_SUMMARY"
