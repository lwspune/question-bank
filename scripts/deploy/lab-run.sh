#!/usr/bin/env bash
# TRIAL LAB (CLOUDFLARE_MOVE_SPEC.md Appendix B). Run by .github/workflows/cf-lab.yml on the
# saved build: no Next build, nothing deployed. Each experiment measures one copy of the Worker
# in the local Workers engine (scripts/deploy/measure-worker-memory.mjs).
#
# Experiment 1 (2026-11-30): is the Worker's code text held at two bytes a character?
#   A. as wrangler bundles it today
#   B. the same bundle with every character above 127 written as an escape (plain ASCII),
#      uploaded as-is (--no-bundle) so nothing re-prints it
set -u

export OPEN_NEXT_DEPLOY=true WRANGLER_SEND_METRICS=false
OUT="$RUNNER_TEMP/out"
ASCII_DIR="lab-ascii"

measure() {
  local label="$1"; shift
  echo
  echo "=================== $label"
  npx wrangler dev "$@" --port 8787 --inspector-port 9229 --ip 127.0.0.1 --show-interactive-dev-session=false > "dev-$label.log" 2>&1 &
  local dp=$!
  LABEL="$label" node scripts/deploy/measure-worker-memory.mjs "$RUNNER_TEMP/profile-$label.json" 2>&1 | tee "memory-$label.md" || true
  kill "$dp" 2>/dev/null || true
  pkill -f workerd 2>/dev/null || true
  sleep 4
  echo "--- local engine log, $label (start and error lines, counted):"
  grep -i -E "error|exception|ready on|warn" "dev-$label.log" | sed -E 's/\x1b\[[0-9;]*m//g; s/[A-Za-z0-9_-]{40,}/[long]/g' | sort | uniq -c | sort -rn | head -n 10 | cut -c1-240 || true
  { echo "## $label"; grep -v -F ' s] ' "memory-$label.md"; } >> "$GITHUB_STEP_SUMMARY" || true
}

# The tag table a deploy would have made, in the local D1 (run 46343754577 logged it missing).
npx wrangler d1 execute pyqvault-tag-cache --local --command "CREATE TABLE IF NOT EXISTS revalidations (tag TEXT NOT NULL, revalidatedAt INTEGER NOT NULL, stale INTEGER, expire INTEGER default NULL, UNIQUE(tag) ON CONFLICT REPLACE);" > d1.log 2>&1 || tail -n 5 d1.log

echo "=================== what wrangler would upload"
npx wrangler deploy scripts/deploy/trial-entry.mjs --dry-run --outdir "$OUT" 2>&1 | grep -E "Total Upload|rror" || true
ls -la "$OUT" | head -n 20
node --max-old-space-size=6144 scripts/deploy/lab-bundle-facts.mjs "$OUT" | tee bundle-facts.md
{ echo "## What wrangler would upload"; echo '```'; cat bundle-facts.md; echo '```'; } >> "$GITHUB_STEP_SUMMARY"

measure "A-as-bundled" scripts/deploy/trial-entry.mjs

echo
echo "=================== B: the same bundle in plain ASCII"
rm -rf "$ASCII_DIR" && mkdir -p "$ASCII_DIR"
cp -r "$OUT"/. "$ASCII_DIR"/
rm -f "$ASCII_DIR"/*.map "$ASCII_DIR"/README.md
main=$(ls "$OUT"/*.js | head -n 1)
npx esbuild "$main" --charset=ascii --minify-whitespace --log-level=warning --outfile="$ASCII_DIR/$(basename "$main")" --allow-overwrite
node --max-old-space-size=6144 scripts/deploy/lab-bundle-facts.mjs "$ASCII_DIR" | tee bundle-facts-ascii.md
{ echo "## The same bundle in plain ASCII"; echo '```'; cat bundle-facts-ascii.md; echo '```'; } >> "$GITHUB_STEP_SUMMARY"
# A second config: upload the files in lab-ascii exactly as they are.
node -e '
  const fs = require("fs");
  const dir = process.argv[1], main = process.argv[2];
  const c = JSON.parse(fs.readFileSync("wrangler.jsonc", "utf8").replace(/^\s*\/\/.*$/gm, ""));
  c.main = dir + "/" + main;
  c.no_bundle = true;
  c.find_additional_modules = true;
  c.base_dir = dir;
  c.rules = [
    { type: "ESModule", globs: ["**/*.js", "**/*.mjs"], fallthrough: true },
    { type: "CompiledWasm", globs: ["**/*.wasm", "**/*.wasm?module"], fallthrough: true },
    { type: "Data", globs: ["**/*.bin"], fallthrough: true },
    { type: "Text", globs: ["**/*.txt", "**/*.html"], fallthrough: true },
  ];
  delete c.minify;
  fs.writeFileSync("wrangler.lab.json", JSON.stringify(c, null, 2));
  console.log("lab config main:", c.main);
' "$ASCII_DIR" "$(basename "$main")"
measure "B-plain-ascii" -c wrangler.lab.json
rm -f wrangler.lab.json
