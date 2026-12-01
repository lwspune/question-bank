/**
 * parseZoneFile / compareZone: does a DNS server give exactly the answers in pyqvault.com's
 * GoDaddy zone export? (CLOUDFLARE_MOVE_SPEC.md, Step C0.)
 *
 * WHY: moving pyqvault.com's DNS to Cloudflare must change nothing for visitors or email. A record
 * copied wrong breaks mail or a verification silently, and a Vercel record accidentally routed
 * through Cloudflare answers with Cloudflare's addresses instead of Vercel's. The comparison asks
 * a chosen server for every record and fails on any difference, before and after the switch.
 * NS records are left out: the whole point of the move is that they change.
 */
import { describe, expect, it } from "vitest";
import { compareZone, parseZoneFile, type ZoneAnswers } from "../scripts/lib/zoneFile";

// The shape GoDaddy exports (tabs, a multi-line SOA, `.@` names, quoted TXT, comments).
const EXPORT = [
  "; Domain: pyqvault.com",
  "$ORIGIN pyqvault.com.",
  "",
  "; SOA Record",
  "@\t3600\t IN \tSOA\tns59.domaincontrol.com.\tdns.jomax.net. (",
  "\t\t\t\t\t2026103000",
  "\t\t\t\t\t3600",
  "\t\t\t\t\t) ",
  "",
  "@\t600\t IN \tA\t216.198.79.1",
  "www\t1800\t IN \tCNAME\t8a63181ab779f5c5.vercel-dns-017.com.",
  "secureserver1._domainkey\t3600\t IN \tCNAME\ts1.dkim.pyqvault_com.bfa.onsecureserver.net.",
  "@\t3600\t IN \tMX\t0\tsmtp.secureserver.net.",
  "@\t3600\t IN \tMX\t10\tmailstore1.secureserver.net.",
  "@\t3600\t IN \tNS\tns59.domaincontrol.com.",
  "_autodiscover._tcp.@\t3600\t IN \tSRV\t0\t0\t443\tautodiscover.secureserver.net.",
  '@\t3600\t IN \tTXT\t"v=spf1 include:secureserver.net -all"',
  '_dmarc\t3600\t IN \tTXT\t"v=DMARC1; p=quarantine; rua=mailto:x@example.net;"',
].join("\n");

describe("parseZoneFile", () => {
  const records = parseZoneFile(EXPORT);

  it("reads every record except SOA and NS, with full names", () => {
    expect(records.map((r) => `${r.name} ${r.type}`)).toEqual([
      "pyqvault.com A",
      "www.pyqvault.com CNAME",
      "secureserver1._domainkey.pyqvault.com CNAME",
      "pyqvault.com MX",
      "pyqvault.com MX",
      "_autodiscover._tcp.pyqvault.com SRV",
      "pyqvault.com TXT",
      "_dmarc.pyqvault.com TXT",
    ]);
  });

  it("normalises values: lower-case names without the final dot, unquoted text", () => {
    expect(records[1].value).toBe("8a63181ab779f5c5.vercel-dns-017.com");
    expect(records[3].value).toBe("0 smtp.secureserver.net");
    expect(records[5].value).toBe("0 0 443 autodiscover.secureserver.net");
    expect(records[6].value).toBe("v=spf1 include:secureserver.net -all");
  });

  it("refuses a file with no $ORIGIN", () => {
    expect(() => parseZoneFile("@\t600\tIN\tA\t1.2.3.4")).toThrow(/ORIGIN/);
  });
});

describe("compareZone", () => {
  const records = parseZoneFile(EXPORT);
  const perfect: ZoneAnswers = {
    "pyqvault.com A": ["216.198.79.1"],
    "www.pyqvault.com CNAME": ["8A63181AB779F5C5.vercel-dns-017.com."],
    "secureserver1._domainkey.pyqvault.com CNAME": ["s1.dkim.pyqvault_com.bfa.onsecureserver.net"],
    "pyqvault.com MX": ["10 mailstore1.secureserver.net", "0 smtp.secureserver.net"],
    "_autodiscover._tcp.pyqvault.com SRV": ["0 0 443 autodiscover.secureserver.net"],
    "pyqvault.com TXT": ["v=spf1 include:secureserver.net -all", "google-site-verification=abc"],
    "_dmarc.pyqvault.com TXT": ["v=DMARC1; p=quarantine; rua=mailto:x@example.net;"],
  };

  it("passes when every expected value is answered (extra TXT values are reported, not failed)", () => {
    const r = compareZone(records, perfect);
    expect(r.mismatches).toEqual([]);
    expect(r.matched).toBe(8);
  });

  it("fails a record answered with something else, e.g. a Vercel name routed through Cloudflare", () => {
    const r = compareZone(records, { ...perfect, "pyqvault.com A": ["104.21.3.4", "172.67.1.2"] });
    expect(r.mismatches).toEqual([{ key: "pyqvault.com A", expected: ["216.198.79.1"], got: ["104.21.3.4", "172.67.1.2"] }]);
  });

  it("fails a record that is missing altogether", () => {
    const { ["_dmarc.pyqvault.com TXT"]: _gone, ...without } = perfect;
    const r = compareZone(records, without);
    expect(r.mismatches.map((m) => m.key)).toEqual(["_dmarc.pyqvault.com TXT"]);
  });
});
