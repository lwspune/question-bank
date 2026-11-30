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
# Experiment 3 (lab run on a82ca1c72): the same fixed Worker on real Cloudflare served pages.
#
# Experiment 4 (this file, on the step 5 build of run 46449042795, real notes as static
# assets): WHY does one copy keep growing with each kind of page (87 -> 146 MiB after five
# kinds)? Part 1, local Workers engine: the memory curve over ~35 kinds of page, a repeat visit,
# an idle minute, and heap snapshots summarised by what they hold (lab-memory-curve.mjs,
# heap-snapshot-summary.mjs). Part 2, real Cloudflare: the same page list, counting how often a
# copy is replaced (lab-reuse-test.mjs). The snapshots hold the Worker's settings in memory, so
# they are NEVER uploaded (the repository is public); only their summaries, with every secret
# value scrubbed, reach the run summary.
set -u

export OPEN_NEXT_DEPLOY=true WRANGLER_SEND_METRICS=false
HEAP="$RUNNER_TEMP/heap"
SECRETS="$RUNNER_TEMP/lab-secrets.json"
PAGES_FILE="scripts/deploy/lab-pages.txt"
export PAGES_FILE

# Replaces any secret value found in a report with [secret] before it is shown anywhere.
scrub() {
  node -e '
    const fs = require("fs");
    const secrets = Object.values(JSON.parse(fs.readFileSync(process.argv[1], "utf8"))).filter((v) => typeof v === "string" && v.length >= 12);
    for (const f of process.argv.slice(2)) {
      if (!fs.existsSync(f)) continue;
      let t = fs.readFileSync(f, "utf8");
      let hits = 0;
      for (const s of secrets) while (t.includes(s)) { t = t.replace(s, "[secret]"); hits++; }
      fs.writeFileSync(f, t);
      if (hits) console.log(`scrubbed ${hits} secret value(s) from ${f}`);
    }' "$SECRETS" "$@"
}

echo "=================== part 1: the memory curve in the local Workers engine"
node scripts/deploy/write-dev-vars.mjs "$SECRETS" .dev.vars
npx wrangler dev scripts/deploy/trial-entry.mjs --port 8787 --inspector-port 9229 --ip 127.0.0.1 --show-interactive-dev-session=false > dev.log 2>&1 &
dev=$!
DEADLINE_SECONDS=1500 node scripts/deploy/lab-memory-curve.mjs "$HEAP" > curve.md 2> curve.err || true
kill "$dev" 2>/dev/null || true
pkill -f workerd 2>/dev/null || true
rm -f .dev.vars
tail -n 5 curve.err
ls -la "$HEAP" || true
node --max-old-space-size=12288 scripts/deploy/heap-snapshot-summary.mjs "$HEAP"/*.heapsnapshot > heap.md 2> heap.err || true
head -c 600 heap.err
rm -rf "$HEAP"
grep -i -E "error|exception" dev.log | sed -E 's/[A-Za-z0-9_-]{40,}/[long]/g' | tail -n 15 | cut -c1-300 > dev-errors.txt || true
scrub curve.md heap.md dev-errors.txt
cat curve.md heap.md

echo "=================== part 2: the same pages on real Cloudflare"
npx wrangler deploy scripts/deploy/trial-entry.mjs --secrets-file="$SECRETS" 2>&1 | tee deploy.log | grep -E "Total Upload|Startup Time|Uploaded pyq|workers\.dev|ERROR|rror|code:" | sed -E 's/\x1b\[[0-9;]*m//g' || true
base=$(grep -oE 'https://[a-z0-9.-]+\.workers\.dev' deploy.log | head -n 1)
if [ -n "$base" ]; then
  echo "$base" > "$RUNNER_TEMP/lab-base.txt"
  for _ in $(seq 1 18); do
    code=$(curl -s -o /dev/null -w '%{http_code}' --max-time 30 "$base/__isolate" || true)
    [ "$code" = "200" ] && break
    sleep 10
  done
  node scripts/deploy/lab-reuse-test.mjs "$base" "35 kinds of page, from the GitHub runner (US)" 2>&1 | tee reuse.md
else
  echo "no address: the deploy failed" | tee reuse.md
fi
scrub reuse.md

{
  echo "## Experiment 4: why one copy keeps growing"
  cat curve.md
  echo "### What the memory holds (heap snapshots: after the server loads, after 5 and 20 kinds, after the idle minute)"
  cat heap.md
  echo "### Local engine errors (last lines)"
  echo '```'
  cat dev-errors.txt
  echo '```'
  cat reuse.md
} >> "$GITHUB_STEP_SUMMARY"
