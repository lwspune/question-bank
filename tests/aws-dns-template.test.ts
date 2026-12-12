import { describe, it, expect } from "vitest";
import { STATIC_RECORDS, buildDnsTemplate, webChanges, CLOUDFRONT_ZONE_ID, VERCEL, VERCEL_A, CAA_ISSUERS } from "../scripts/aws/dns-template.mjs";

/**
 * pyqvault.com in Route 53 (AWS plan, owner 2026-12-04), copied from Cloudflare's 18 records (all
 * "DNS only") and checked against public DNS. The stack holds the 15 that never change (mail,
 * verification); the three web names (pyqvault.com, www, intl) are set by webChanges in ONE
 * atomic Route 53 change, because CloudFormation cannot swap a CNAME for an A record on the same
 * name (it creates before it deletes), and a stack update must never revert a switch.
 */
const sets = (t: any) => Object.values(t.Resources).filter((r: any) => r.Type === "AWS::Route53::RecordSet") as any[];
const find = (t: any, name: string, type: string) => sets(t).find((r) => r.Properties.Name === name && r.Properties.Type === type);

describe("the stack's records", () => {
  const t: any = buildDnsTemplate();

  it("holds the 15 records that do not move, mail and verification included", () => {
    expect(STATIC_RECORDS.filter((r: any) => r.type !== "CAA").reduce((a: number, r: any) => a + r.values.length, 0)).toBe(15);
    for (const [type, name] of [
      ["MX", "pyqvault.com."], ["TXT", "pyqvault.com."], ["MX", "send.pyqvault.com."], ["TXT", "send.pyqvault.com."],
      ["TXT", "resend._domainkey.pyqvault.com."], ["TXT", "_dmarc.pyqvault.com."], ["SRV", "_autodiscover._tcp.pyqvault.com."],
      ["CNAME", "secureserver1._domainkey.pyqvault.com."], ["CNAME", "secureserver2._domainkey.pyqvault.com."],
      ["CNAME", "email.pyqvault.com."], ["CNAME", "_domainconnect.pyqvault.com."],
      ["CNAME", "b3ec43bf580ffd02e49a0840b81f5eef.pyqvault.com."], ["TXT", "dc-fd741b8612._spfm.send.pyqvault.com."],
    ]) expect(find(t, name, type), `${type} ${name}`).toBeDefined();
    expect(find(t, "pyqvault.com.", "MX").Properties.ResourceRecords).toEqual(["0 smtp.secureserver.net", "10 mailstore1.secureserver.net"]);
  });

  it("never holds a web name, so a stack update cannot undo a switch", () => {
    for (const name of ["pyqvault.com.", "www.pyqvault.com.", "intl.pyqvault.com.", "createquestionpaper.pyqvault.com.", "data.pyqvault.com."])
      for (const type of ["A", "AAAA", "CNAME"]) expect(find(t, name, type), `${type} ${name}`).toBeUndefined();
  });

  it("lets Amazon (CloudFront's certificate) and Vercel's four authorities issue for www and intl", () => {
    // ACM failed on 2026-12-04: the CAA check followed www's CNAME to Vercel's domain, which allows
    // only Vercel's authorities. Our own CAA (possible once www is an A record) allows both.
    expect(CAA_ISSUERS).toEqual(["amazon.com", "amazontrust.com", "letsencrypt.org", "pki.goog", "sectigo.com", "globalsign.com"]);
    for (const name of ["www.pyqvault.com.", "intl.pyqvault.com.", "createquestionpaper.pyqvault.com.", "data.pyqvault.com."])
      expect(find(t, name, "CAA").Properties.ResourceRecords).toEqual(CAA_ISSUERS.map((i: string) => `0 issue "${i}"`));
    expect(find(t, "pyqvault.com.", "CAA")).toBeUndefined();
  });

  it("quotes every TXT value, as Route 53 requires", () => {
    for (const r of STATIC_RECORDS.filter((r: any) => r.type === "TXT")) for (const v of r.values) expect(v).toMatch(/^".*"$/);
  });

  it("gives every resource a unique logical id and puts out the zone's name servers", () => {
    const ids = Object.keys(t.Resources);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[A-Za-z0-9]+$/);
    expect(t.Outputs.NameServers).toBeDefined();
    expect(t.Outputs.HostedZoneId).toBeDefined();
  });
});

describe("switching the web names", () => {
  const dist = "d3epy8z90bjp0g.cloudfront.net";
  const vercelNow = ["pyqvault.com.", "www.pyqvault.com.", "intl.pyqvault.com.", "createquestionpaper.pyqvault.com.", "data.pyqvault.com."].map((Name) => ({
    Name, Type: "A", TTL: 300, ResourceRecords: [{ Value: VERCEL_A }],
  }));
  // What Cloudflare served, and Route 53 copied, until 2026-12-04.
  const cnamesBefore = [
    vercelNow[0],
    { Name: "www.pyqvault.com.", Type: "CNAME", TTL: 300, ResourceRecords: [{ Value: VERCEL }] },
    { Name: "intl.pyqvault.com.", Type: "CNAME", TTL: 300, ResourceRecords: [{ Value: VERCEL }] },
  ];
  const alias = (name: string, type: string) => ({
    Name: name, Type: type, AliasTarget: { DNSName: dist, HostedZoneId: CLOUDFRONT_ZONE_ID, EvaluateTargetHealth: false },
  });

  it("points all five names at Vercel's address in an empty zone (target vercel)", () => {
    const c = webChanges([], "vercel", null);
    expect(c.map((x: any) => x.Action)).toEqual(["UPSERT", "UPSERT", "UPSERT", "UPSERT", "UPSERT"]);
    expect(c.map((x: any) => x.ResourceRecordSet)).toEqual(vercelNow);
  });

  it("replaces the old www and intl CNAMEs with A records in one batch, deletes first", () => {
    const c = webChanges(cnamesBefore, "vercel", null);
    expect(c.filter((x: any) => x.Action === "DELETE").map((x: any) => x.ResourceRecordSet)).toEqual([cnamesBefore[1], cnamesBefore[2]]);
    expect(c.slice(0, 2).every((x: any) => x.Action === "DELETE")).toBe(true);
    expect(c.filter((x: any) => x.Action === "UPSERT").map((x: any) => x.ResourceRecordSet)).toEqual(vercelNow);
  });

  it("moves to CloudFront in one batch: deletes the CNAMEs first, then aliases A and AAAA", () => {
    const c = webChanges(cnamesBefore, "aws", dist);
    const del = c.filter((x: any) => x.Action === "DELETE").map((x: any) => x.ResourceRecordSet);
    expect(del).toEqual([cnamesBefore[1], cnamesBefore[2]]);
    expect(c.findIndex((x: any) => x.Action === "UPSERT")).toBeGreaterThan(c.findLastIndex((x: any) => x.Action === "DELETE"));
    const up = c.filter((x: any) => x.Action === "UPSERT").map((x: any) => x.ResourceRecordSet);
    for (const name of ["pyqvault.com.", "www.pyqvault.com.", "intl.pyqvault.com.", "createquestionpaper.pyqvault.com.", "data.pyqvault.com."])
      for (const type of ["A", "AAAA"]) expect(up).toContainEqual(alias(name, type));
  });

  it("moves back to Vercel the same way", () => {
    const awsNow = ["pyqvault.com.", "www.pyqvault.com.", "intl.pyqvault.com.", "createquestionpaper.pyqvault.com.", "data.pyqvault.com."].flatMap((n) => [alias(n, "A"), alias(n, "AAAA")]);
    const c = webChanges(awsNow, "vercel", null);
    const del = c.filter((x: any) => x.Action === "DELETE").map((x: any) => x.ResourceRecordSet);
    expect(del).toHaveLength(5); // the five AAAA; each A is overwritten
    expect(c.filter((x: any) => x.Action === "UPSERT").map((x: any) => x.ResourceRecordSet)).toEqual(vercelNow);
  });

  it("never touches a web name's CAA record", () => {
    const caa = { Name: "www.pyqvault.com.", Type: "CAA", TTL: 3600, ResourceRecords: [{ Value: '0 issue "amazon.com"' }] };
    expect(webChanges([...vercelNow, caa], "aws", dist).some((x: any) => x.ResourceRecordSet.Type === "CAA")).toBe(false);
  });

  it("changes nothing when already there, and leaves other names alone", () => {
    expect(webChanges([...vercelNow, { Name: "send.pyqvault.com.", Type: "MX", TTL: 3600, ResourceRecords: [] }], "vercel", null)
      .filter((x: any) => x.Action === "DELETE")).toEqual([]);
  });

  it("refuses aws without a CloudFront address", () => {
    expect(() => webChanges([], "aws", null)).toThrow(/cloudfront/i);
    expect(() => webChanges([], "aws", "example.com")).toThrow(/cloudfront/i);
    expect(() => webChanges([], "elsewhere" as any, null)).toThrow(/target/i);
  });
});
