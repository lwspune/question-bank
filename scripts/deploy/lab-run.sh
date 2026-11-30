#!/usr/bin/env bash
# TRIAL LAB (CLOUDFLARE_MOVE_SPEC.md Appendix B). Run by .github/workflows/cf-lab.yml on the
# saved build: no Next build, nothing deployed. Each experiment measures one copy of the Worker
# in the local Workers engine (scripts/deploy/measure-worker-memory.mjs).
#
# Experiment 1 (lab run 46344218628, 2026-11-30): the bundle wrangler would upload is 54.6 MiB,
# 57 million characters, and 496 of them are above code point 255. V8 therefore holds the whole
# text at two bytes a character: 109 MiB. Measured before any work: 114.2 MiB (twice, 114.6 on
# the run before). After the first page: 143.9 MiB. Cloudflare ends a copy past 128 MB.
#
# Experiment 2 (this file): write those characters as \uXXXX escapes in the built files BEFORE
# wrangler bundles them (scripts/deploy/asciify-js.mjs), check the bundle has none left, and
# measure again.
set -u

export OPEN_NEXT_DEPLOY=true WRANGLER_SEND_METRICS=false
OUT="$RUNNER_TEMP/out"

port_free() {
  for _ in $(seq 1 30); do
    if ! (exec 3<>/dev/tcp/127.0.0.1/8787) 2>/dev/null; then return 0; fi
    exec 3>&- 2>/dev/null || true
    sleep 2
  done
  echo "port 8787 still busy"; return 1
}

measure() {
  local label="$1"; shift
  echo
  echo "=================== $label"
  port_free || true
  npx wrangler dev "$@" --port 8787 --inspector-port 9229 --ip 127.0.0.1 --show-interactive-dev-session=false > "dev-$label.log" 2>&1 &
  local dp=$!
  LABEL="$label" node scripts/deploy/measure-worker-memory.mjs "$RUNNER_TEMP/profile-$label.json" 2>&1 | tee "memory-$label.md" || true
  kill "$dp" 2>/dev/null || true
  sleep 2
  pkill -9 -f workerd 2>/dev/null || true
  pkill -9 -f "wrangler dev" 2>/dev/null || true
  echo "--- local engine log, $label (start and error lines, counted):"
  grep -i -E "error|exception|ready on|warn" "dev-$label.log" | sed -E 's/\x1b\[[0-9;]*m//g; s/[A-Za-z0-9_-]{40,}/[long]/g' | sort | uniq -c | sort -rn | head -n 10 | cut -c1-240 || true
  { echo "## $label"; grep -v -F ' s] ' "memory-$label.md"; } >> "$GITHUB_STEP_SUMMARY" || true
}

bundle_facts() {
  local label="$1"
  echo
  echo "=================== what wrangler would upload: $label"
  rm -rf "$OUT"
  npx wrangler deploy scripts/deploy/trial-entry.mjs --dry-run --outdir "$OUT" 2>&1 | grep -E "Total Upload|rror" || true
  node --max-old-space-size=6144 scripts/deploy/lab-bundle-facts.mjs "$OUT" | tee "bundle-facts-$label.md"
  { echo "## What wrangler would upload: $label"; echo '```'; cat "bundle-facts-$label.md"; echo '```'; } >> "$GITHUB_STEP_SUMMARY"
}

# The tag table a deploy would have made, in the local D1.
npx wrangler d1 execute pyqvault-tag-cache --local --command "CREATE TABLE IF NOT EXISTS revalidations (tag TEXT NOT NULL, revalidatedAt INTEGER NOT NULL, stale INTEGER, expire INTEGER default NULL, UNIQUE(tag) ON CONFLICT REPLACE);" > d1.log 2>&1 || tail -n 5 d1.log

echo "=================== the characters above 127 in the built files, before"
node --max-old-space-size=6144 scripts/deploy/asciify-js.mjs --dry --show .open-next scripts/deploy/trial-entry.mjs | cut -c1-200 | tee asciify-before.md
echo "=================== rewriting them as escapes"
node --max-old-space-size=6144 scripts/deploy/asciify-js.mjs .open-next | tail -n 3 | tee asciify-done.md
{ echo "## Characters above 127 in the built files"; echo '```'; cat asciify-before.md; echo "--- after rewriting:"; cat asciify-done.md; echo '```'; } >> "$GITHUB_STEP_SUMMARY"

bundle_facts "after the rewrite"
measure "C-escaped-inputs" scripts/deploy/trial-entry.mjs
