// The certificate CloudFront serves for pyqvault.com, www and intl (AWS plan, owner 2026-12-04).
// CloudFront takes certificates only from us-east-1, and the account's region policy allows only
// GLOBAL services there (ACM and Route 53 yes, CloudFormation no). So the workflow asks ACM
// directly (requestArgs) and writes ACM's validation records into our Route 53 zone
// (validationChanges). They validate once the .com registry names Route 53's servers.
//   node scripts/aws/cert-template.mjs args                      -> request-certificate arguments, one per line
//   node scripts/aws/cert-template.mjs changes <described.json> <out.json>   (exit 3 = records not ready yet)
import { readFileSync, writeFileSync } from "node:fs";

export const CERT_DOMAINS = ["pyqvault.com", "www.pyqvault.com", "intl.pyqvault.com"];

/** ACM returns the same certificate for a repeated request with this token (for about an hour). */
const TOKEN = "pyqvault2026b"; // 2026b: the first request FAILED on CAA (dns-template.mjs VERCEL_A)

export function requestArgs() {
  return [
    "--domain-name", CERT_DOMAINS[0],
    "--subject-alternative-names", ...CERT_DOMAINS.slice(1),
    "--validation-method", "DNS",
    "--idempotency-token", TOKEN,
  ];
}

/**
 * Route 53 changes for ACM's validation CNAMEs, from `aws acm describe-certificate` output; null
 * while ACM has not yet made a record for every name (it takes a few seconds after the request).
 */
export function validationChanges(described) {
  const opts = described?.Certificate?.DomainValidationOptions ?? [];
  if (!opts.length || opts.some((o) => !o.ResourceRecord)) return null;
  const seen = new Map();
  for (const { ResourceRecord: r } of opts) {
    if (!/\.pyqvault\.com\.?$/.test(r.Name)) throw new Error(`validation record outside pyqvault.com: ${r.Name}`);
    seen.set(r.Name, r);
  }
  return [...seen.values()].map((r) => ({
    Action: "UPSERT",
    ResourceRecordSet: { Name: r.Name, Type: r.Type, TTL: 300, ResourceRecords: [{ Value: r.Value }] },
  }));
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, "/").split("/").pop())) {
  const [mode, a, b] = process.argv.slice(2);
  if (mode === "args") {
    console.log(requestArgs().join("\n"));
  } else if (mode === "changes" && a && b) {
    const changes = validationChanges(JSON.parse(readFileSync(a, "utf8")));
    if (!changes) process.exit(3);
    writeFileSync(b, JSON.stringify({ Comment: "ACM validation", Changes: changes }, null, 2));
    for (const c of changes) console.log(`UPSERT CNAME ${c.ResourceRecordSet.Name}`);
  } else {
    console.error("usage: cert-template.mjs args | changes <described.json> <out.json>");
    process.exit(2);
  }
}
