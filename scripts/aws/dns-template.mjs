// pyqvault.com in Route 53 (AWS plan, owner 2026-12-04). Copied from Cloudflare's 18 records (all
// "DNS only", none proxied; Cloudflare "Auto" TTL = 300) and checked against public DNS on 2026-12-04.
//
// The stack (buildDnsTemplate) holds the 15 records that never move: mail, DKIM, SPF, DMARC and
// site verification, plus CAA on www and intl (below). The three web names are set by webChanges
// as ONE atomic Route 53 change:
// CloudFormation cannot swap a CNAME for an A record on the same name (it creates before it
// deletes), and a later stack update must never put Vercel back by accident.
//
//   node scripts/aws/dns-template.mjs template <out.json>
//   node scripts/aws/dns-template.mjs changes <current-record-sets.json> <vercel|aws> <dist domain|-> <out.json>
import { readFileSync, writeFileSync } from "node:fs";

/** CloudFront's fixed hosted zone id for alias records (the same for every distribution). */
export const CLOUDFRONT_ZONE_ID = "Z2FDTNDATAQYW2";
/** Vercel's name for this project: Cloudflare's www and intl CNAME until 2026-12-04. */
export const VERCEL = "8a63181ab779f5c5.vercel-dns-017.com";
/**
 * Vercel's address. www and intl point here as A records, not the CNAME above: a certificate
 * authority's CAA check follows a CNAME, and Vercel's name allows only Vercel's four authorities,
 * so Amazon could not issue CloudFront's certificate (ACM FAILED, 2026-12-04). An A record lets
 * the name carry its own CAA (a CNAME cannot share its name with any other record).
 */
export const VERCEL_A = "216.198.79.1";
/** Who may issue for www and intl: Amazon (CloudFront) and the four Vercel uses to renew. */
export const CAA_ISSUERS = ["amazon.com", "amazontrust.com", "letsencrypt.org", "pki.goog", "sectigo.com", "globalsign.com"];
const APEX = "pyqvault.com.";
/** The teacher site (TEACHER_SITE_SPEC.md), joined 2026-12-05. Vercel has no domain for it, so on target vercel it gets Vercel's 404. */
const TEACHER = "createquestionpaper.pyqvault.com.";
/** The data site (partner API + portal, src/lib/sites/data.ts), joined 2026-12-12. Vercel has no domain for it either. */
const DATA = "data.pyqvault.com.";
const WEB_NAMES = [APEX, "www.pyqvault.com.", "intl.pyqvault.com.", TEACHER, DATA];

const q = (s) => `"${s}"`;
export const STATIC_RECORDS = [
  { type: "CNAME", name: "b3ec43bf580ffd02e49a0840b81f5eef.pyqvault.com.", ttl: 300, values: ["verify.bing.com"] },
  { type: "CNAME", name: "_domainconnect.pyqvault.com.", ttl: 300, values: ["_domainconnect.gd.domaincontrol.com"] },
  { type: "CNAME", name: "email.pyqvault.com.", ttl: 300, values: ["email.secureserver.net"] },
  { type: "CNAME", name: "secureserver1._domainkey.pyqvault.com.", ttl: 300, values: ["s1.dkim.pyqvault_com.bfa.onsecureserver.net"] },
  { type: "CNAME", name: "secureserver2._domainkey.pyqvault.com.", ttl: 300, values: ["s2.dkim.pyqvault_com.bfa.onsecureserver.net"] },
  { type: "MX", name: APEX, ttl: 3600, values: ["0 smtp.secureserver.net", "10 mailstore1.secureserver.net"] },
  { type: "MX", name: "send.pyqvault.com.", ttl: 3600, values: ["10 feedback-smtp.ap-northeast-1.amazonses.com"] },
  { type: "SRV", name: "_autodiscover._tcp.pyqvault.com.", ttl: 300, values: ["0 0 443 autodiscover.secureserver.net"] },
  { type: "TXT", name: "dc-fd741b8612._spfm.send.pyqvault.com.", ttl: 3600, values: [q("v=spf1 include:amazonses.com ~all")] },
  {
    type: "TXT", name: "_dmarc.pyqvault.com.", ttl: 3600,
    values: [q("v=DMARC1; p=quarantine; adkim=r; aspf=r; rua=mailto:dmarc_rua@onsecureserver.net;")],
  },
  {
    type: "TXT", name: APEX, ttl: 3600,
    values: [q("v=spf1 include:secureserver.net -all"), q("google-site-verification=t8jszK7QtgfiPhfN-pS6sGxElblFYCFxxdHwG2yF-cA")],
  },
  { type: "TXT", name: "send.pyqvault.com.", ttl: 3600, values: [q("v=spf1 include:dc-fd741b8612._spfm.send.pyqvault.com ~all")] },
  {
    type: "TXT", name: "resend._domainkey.pyqvault.com.", ttl: 3600,
    values: [q("p=MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQCWHM2eaDMDL81X6ivS34y3n+jdCH/q5d+Tz5gcxQiG+AY+4IL7sO9zNvHdYylGYWkhHaNfwTQ+JJutSo1NaBnJT9nVZlp+srAHpqup7gGgjVq+w+Sfrgj+yULPcomtj/zbLFFcvtlyhjIh2cd4AWtwcgJj2vdErn/qIWPzGPL9ZQIDAQAB")],
  },
  // Not on the apex: it never had a CAA, and an apex record would also bind every other name.
  ...["www.pyqvault.com.", "intl.pyqvault.com.", TEACHER, DATA].map((name) => ({
    type: "CAA", name, ttl: 3600, values: CAA_ISSUERS.map((i) => `0 issue ${q(i)}`),
  })),
];

const logicalId = (r) => `${r.type}${r.name.replace(/[^A-Za-z0-9]/g, "")}`;

export function buildDnsTemplate() {
  const resources = {
    Zone: { Type: "AWS::Route53::HostedZone", DeletionPolicy: "Retain", Properties: { Name: "pyqvault.com" } },
  };
  for (const r of STATIC_RECORDS) {
    resources[logicalId(r)] = {
      Type: "AWS::Route53::RecordSet",
      Properties: { HostedZoneId: { Ref: "Zone" }, Name: r.name, Type: r.type, TTL: String(r.ttl), ResourceRecords: r.values },
    };
  }
  return {
    AWSTemplateFormatVersion: "2010-09-09",
    Description: "pyqvault.com DNS: the records that never move (mail, verification). Web names: dns-template.mjs webChanges.",
    Resources: resources,
    Outputs: {
      HostedZoneId: { Value: { Ref: "Zone" } },
      NameServers: { Value: { "Fn::Join": [",", { "Fn::GetAtt": ["Zone", "NameServers"] }] } },
    },
  };
}

function wanted(target, dist) {
  if (target === "vercel") {
    return WEB_NAMES.map((Name) => ({ Name, Type: "A", TTL: 300, ResourceRecords: [{ Value: VERCEL_A }] }));
  }
  if (target === "aws") {
    if (!dist || !/^[a-z0-9]+\.cloudfront\.net$/.test(dist)) throw new Error(`aws needs the CloudFront address (*.cloudfront.net), got ${dist}`);
    const alias = { DNSName: dist, HostedZoneId: CLOUDFRONT_ZONE_ID, EvaluateTargetHealth: false };
    return WEB_NAMES.flatMap((Name) => ["A", "AAAA"].map((Type) => ({ Name, Type, AliasTarget: { ...alias } })));
  }
  throw new Error(`target must be vercel or aws, got ${target}`);
}

/**
 * The change batch that points the three web names at `target`, given the zone's current record
 * sets: DELETE each web record whose name+type the target does not use (exactly as it stands, as
 * Route 53 requires), then UPSERT the target's records. Route 53 applies a batch atomically.
 */
export function webChanges(current, target, dist) {
  const want = wanted(target, dist);
  const key = (r) => `${r.Name} ${r.Type}`;
  const keep = new Set(want.map(key));
  const deletes = current
    .filter((r) => WEB_NAMES.includes(r.Name) && ["A", "AAAA", "CNAME"].includes(r.Type) && !keep.has(key(r)))
    .map((r) => ({ Action: "DELETE", ResourceRecordSet: r }));
  return [...deletes, ...want.map((r) => ({ Action: "UPSERT", ResourceRecordSet: r }))];
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, "/").split("/").pop())) {
  const [mode, ...a] = process.argv.slice(2);
  if (mode === "template" && a[0]) {
    writeFileSync(a[0], JSON.stringify(buildDnsTemplate(), null, 2));
  } else if (mode === "changes" && a.length === 4) {
    const current = JSON.parse(readFileSync(a[0], "utf8"));
    const changes = webChanges(current.ResourceRecordSets ?? current, a[1], a[2] === "-" ? null : a[2]);
    writeFileSync(a[3], JSON.stringify({ Comment: `web names -> ${a[1]}`, Changes: changes }, null, 2));
    for (const c of changes) console.log(`${c.Action} ${c.ResourceRecordSet.Type} ${c.ResourceRecordSet.Name}`);
  } else {
    console.error("usage: dns-template.mjs template <out> | changes <current.json> <vercel|aws> <dist|-> <out>");
    process.exit(2);
  }
}
