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

/**
 * The domains, certificate and cron switch for this deploy. An empty input KEEPS the live stack's
 * value (every push to main leaves them empty, and since the switch on 2026-12-04 an empty Domains
 * would take pyqvault.com off CloudFront); "none" clears domains or certificate on purpose.
 * `live` is `aws cloudformation describe-stacks ... Parameters` ([] for a new stack).
 */
export function liveSettings({ domains, certArn, cron }, live) {
  const now = Object.fromEntries((live ?? []).map((p) => [p.ParameterKey, p.ParameterValue ?? ""]));
  const pick = (given, key, fallback) => (given === "none" ? "" : given || now[key] || fallback);
  const out = {
    Domains: pick(domains, "Domains", ""),
    CertificateArn: pick(certArn, "CertificateArn", ""),
    CronEnabled: cron || now.CronEnabled || "false",
  };
  if (out.Domains && !out.CertificateArn) throw new Error("domains need a certificate: give cert_arn, or domains=none");
  return out;
}

export function maskLines(settings, extra = []) {
  return [...Object.values(settings), ...extra]
    .map(String)
    .filter((v) => v.length >= MASK_MIN)
    .map((v) => `::add-mask::${v}`);
}

const isCli = process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, "/").split("/").pop());
if (isCli && process.argv[2] === "live") {
  // node prod-params.mjs live <describe-stacks Parameters json>   (env DOMAINS, CERT_ARN, CRON_ENABLED)
  const live = JSON.parse(readFileSync(process.argv[3], "utf8").trim() || "[]");
  const env = process.env;
  console.log(JSON.stringify(liveSettings({ domains: env.DOMAINS ?? "", certArn: env.CERT_ARN ?? "", cron: env.CRON_ENABLED ?? "" }, live)));
} else if (isCli) {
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
