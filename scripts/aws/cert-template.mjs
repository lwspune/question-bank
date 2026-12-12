// The certificate CloudFront serves for pyqvault.com, www, intl, the teacher site and the data site (AWS
// plan, owner 2026-12-04; the teacher site's name added 2026-12-05, TEACHER_SITE_SPEC.md launch step;
// the data site's 2026-12-12, the partner API).
// CloudFront takes certificates only from us-east-1, and the account's region policy allows only
// GLOBAL services there (ACM and Route 53 yes, CloudFormation no). So the workflow asks ACM
// directly (requestArgs) and writes ACM's validation records into our Route 53 zone
// (validationChanges). They validate once the .com registry names Route 53's servers.
//   node scripts/aws/cert-template.mjs args                      -> request-certificate arguments, one per line
//   node scripts/aws/cert-template.mjs find <list.json>          -> a reusable certificate covering every name, or nothing
//   node scripts/aws/cert-template.mjs changes <described.json> <out.json>   (exit 3 = records not ready yet)
import { readFileSync, writeFileSync } from "node:fs";

/** The teacher and data sites' names must match TEACHER_ORIGIN (src/lib/sites/teacher.ts) and DATA_ORIGIN (src/lib/sites/data.ts): tests hold that. */
export const CERT_DOMAINS = ["pyqvault.com", "www.pyqvault.com", "intl.pyqvault.com", "createquestionpaper.pyqvault.com", "data.pyqvault.com"];

/** ACM returns the same certificate for a repeated request with this token (for about an hour). */
// 2026b: the first request FAILED on CAA (dns-template.mjs VERCEL_A). 2026c: the teacher site's name
// joined; a new name list needs a new token, or ACM hands back the 2026b request. 2026d: the data
// site joined (2026-12-12).
const TOKEN = "pyqvault2026d";

export function requestArgs() {
  return [
    "--domain-name", CERT_DOMAINS[0],
    "--subject-alternative-names", ...CERT_DOMAINS.slice(1),
    "--validation-method", "DNS",
    "--idempotency-token", TOKEN,
  ];
}

/**
 * The ARN of a certificate in `aws acm list-certificates` output that covers EVERY name in
 * CERT_DOMAINS and has not failed, or null. The job used to reuse any certificate named
 * pyqvault.com, which would hand back the live three-name one after a name was added.
 */
export function coveringCertificate(list) {
  const usable = new Set(["ISSUED", "PENDING_VALIDATION"]);
  for (const c of list?.CertificateSummaryList ?? []) {
    const names = new Set([c.DomainName, ...(c.SubjectAlternativeNameSummaries ?? [])]);
    if (usable.has(c.Status) && CERT_DOMAINS.every((d) => names.has(d))) return c.CertificateArn;
  }
  return null;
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
  } else if (mode === "find" && a) {
    const arn = coveringCertificate(JSON.parse(readFileSync(a, "utf8")));
    if (arn) console.log(arn);
  } else if (mode === "changes" && a && b) {
    const changes = validationChanges(JSON.parse(readFileSync(a, "utf8")));
    if (!changes) process.exit(3);
    writeFileSync(b, JSON.stringify({ Comment: "ACM validation", Changes: changes }, null, 2));
    for (const c of changes) console.log(`UPSERT CNAME ${c.ResourceRecordSet.Name}`);
  } else {
    console.error("usage: cert-template.mjs args | find <list.json> | changes <described.json> <out.json>");
    process.exit(2);
  }
}
