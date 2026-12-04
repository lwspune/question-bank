// Compare the records dns-template.mjs will serve (the 15 static ones plus the three web names as
// target "vercel") with what DNS answers. With no argument it asks public resolvers (today:
// Cloudflare's zone); with a name server's host name (one of Route 53's) it asks that server
// directly, which proves the new zone answers the same BEFORE the nameservers move.
//   node scripts/aws/dns-compare.mjs [ns-123.awsdns-45.com]
import { Resolver } from "node:dns/promises";
import { STATIC_RECORDS, webChanges } from "./dns-template.mjs";

const resolver = new Resolver();
const ns = process.argv[2];
const pub = new Resolver();
pub.setServers(["1.1.1.1", "8.8.8.8"]);
resolver.setServers(ns ? await pub.resolve4(ns) : ["1.1.1.1", "8.8.8.8"]);
console.log(`asking ${ns ?? "public resolvers"}`);
const bare = (s) => s.replace(/\.$/, "").toLowerCase();

async function answer(type, name) {
  const n = bare(name);
  try {
    switch (type) {
      case "A": return (await resolver.resolve4(n)).sort();
      case "CNAME": return (await resolver.resolveCname(n)).map(bare);
      case "MX": return (await resolver.resolveMx(n)).map((m) => `${m.priority} ${bare(m.exchange)}`).sort();
      case "TXT": return (await resolver.resolveTxt(n)).map((p) => `"${p.join("")}"`).sort();
      case "CAA": return (await resolver.resolveCaa(n)).filter((c) => c.issue).map((c) => `${c.critical} issue "${c.issue}"`).sort();
      case "SRV": return (await resolver.resolveSrv(n)).map((s) => `${s.priority} ${s.weight} ${s.port} ${bare(s.name)}`).sort();
    }
  } catch (e) {
    return [`(${e.code})`];
  }
  return ["(type not checked)"];
}

const ours = [
  ...STATIC_RECORDS.map((r) => ({ type: r.type, name: r.name, values: r.values.map((v) => (["TXT", "CAA"].includes(r.type) ? v : bare(v))) })),
  ...webChanges([], "vercel", null).map(({ ResourceRecordSet: s }) => ({
    type: s.Type, name: s.Name, values: s.ResourceRecords.map((x) => bare(x.Value)),
  })),
];
let bad = 0;
for (const r of ours) {
  const want = [...r.values].sort();
  const got = await answer(r.type, r.name);
  const same = JSON.stringify(got) === JSON.stringify(want);
  if (!same) bad++;
  console.log(`${same ? "same" : "DIFF"}  ${r.type} ${bare(r.name)}${same ? "" : `\n      ours: ${want.join(" | ")}\n      live: ${got.join(" | ")}`}`);
}
console.log(`${ours.length} record sets, ${bad} different`);
process.exitCode = bad ? 1 : 0;
