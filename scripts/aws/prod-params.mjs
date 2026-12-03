// The production deploy's stack parameters (scripts/aws/prod-deploy.sh): the fixed ones plus one
// hidden parameter per app setting, as `Key=Value` arguments for `aws cloudformation deploy`, and
// GitHub log masks for every value. AWS plan Step 2 (owner 2026-12-03).
//
//   node scripts/aws/prod-params.mjs <settings.json> <fixed.json> <out.args>   (NUL-separated)
import { readFileSync, writeFileSync } from "node:fs";
import { RESERVED, settingParamName } from "./prod-template.mjs";

/** Values shorter than this are not secrets (flags like "on", region names). */
const MASK_MIN = 8;

export function buildParamArgs(settings, fixed) {
  const args = Object.entries(fixed).map(([k, v]) => `${k}=${v}`);
  for (const [name, value] of Object.entries(settings).sort(([a], [b]) => a.localeCompare(b))) {
    if (RESERVED.test(name)) continue;
    if (/[\r\n]/.test(String(value))) throw new Error(`setting ${name} has a line break`);
    args.push(`${settingParamName(name)}=${value}`);
  }
  return args;
}

export function maskLines(settings, extra = []) {
  return [...Object.values(settings), ...extra]
    .map(String)
    .filter((v) => v.length >= MASK_MIN)
    .map((v) => `::add-mask::${v}`);
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, "/").split("/").pop())) {
  const [settingsFile, fixedFile, out] = process.argv.slice(2);
  if (!settingsFile || !fixedFile || !out) {
    console.error("usage: prod-params.mjs <settings.json> <fixed.json> <out.args>");
    process.exit(2);
  }
  const settings = JSON.parse(readFileSync(settingsFile, "utf8"));
  const fixed = JSON.parse(readFileSync(fixedFile, "utf8"));
  for (const line of maskLines(settings, Object.values(fixed))) console.log(line);
  const args = buildParamArgs(settings, fixed);
  writeFileSync(out, args.join("\0"), { mode: 0o600 });
  console.log(`stack parameters: ${args.length} (${Object.keys(fixed).length} fixed)`);
}
