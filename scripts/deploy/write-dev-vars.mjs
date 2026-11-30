// TRIAL ONLY (CLOUDFLARE_MOVE_SPEC.md Phase 1). Writes the Worker's settings as a `.dev.vars`
// file for `wrangler dev` on the build machine, so the local Workers engine renders pages with
// the same settings as a deploy. The workflow deletes the file in the same step and again in an
// `always()` step; it is written only AFTER the build is packed, so it can never be compiled in.
//
//   node scripts/deploy/write-dev-vars.mjs <settings.json> <out file>
import { readFileSync, writeFileSync } from "node:fs";

const [file, out] = process.argv.slice(2);
if (!file || !out) {
  console.error("usage: write-dev-vars.mjs <settings.json> <out file>");
  process.exit(2);
}
const lines = [];
const skipped = [];
for (const [name, value] of Object.entries(JSON.parse(readFileSync(file, "utf8")))) {
  if (typeof value !== "string" || value === "") continue;
  // A value with a quote or a line break cannot be written safely in this format.
  if (/["\r\n]/.test(value)) skipped.push(name);
  else lines.push(`${name}="${value}"`);
}
writeFileSync(out, lines.join("\n") + "\n", { mode: 0o600 });
console.log(`wrote ${lines.length} settings${skipped.length ? `; left out (quote or line break in the value): ${skipped.join(", ")}` : ""}`);
