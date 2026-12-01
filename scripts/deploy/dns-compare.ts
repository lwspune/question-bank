/**
 * Does a DNS server answer every record of pyqvault.com's zone export exactly?
 * (CLOUDFLARE_MOVE_SPEC.md, Step C0; why and rules: scripts/lib/zoneFile.ts.)
 *
 *   npx tsx scripts/deploy/dns-compare.ts --zone=<export.txt> --server=<name or IP>
 *
 * Use it against GoDaddy's own nameserver (the baseline, must pass), against Cloudflare's assigned
 * nameservers before the switch, and against 8.8.8.8 / 1.1.1.1 after it. Exit 1 on any mismatch.
 * Reads only.
 */
import { promises as dns } from "node:dns";
import { readFileSync } from "node:fs";
import { compareZone, parseZoneFile, type ZoneAnswers } from "../lib/zoneFile";

const arg = (k: string) => process.argv.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3);
const zonePath = arg("zone");
const server = arg("server");
if (!zonePath || !server) {
  console.error("usage: dns-compare.ts --zone=<export.txt> --server=<name or IP>");
  process.exit(2);
}

async function ask(r: dns.Resolver, name: string, type: string): Promise<string[]> {
  try {
    switch (type) {
      case "A":
        return await r.resolve4(name);
      case "AAAA":
        return await r.resolve6(name);
      case "CNAME":
        return await r.resolveCname(name);
      case "MX":
        return (await r.resolveMx(name)).map((m) => `${m.priority} ${m.exchange}`);
      case "SRV":
        return (await r.resolveSrv(name)).map((s) => `${s.priority} ${s.weight} ${s.port} ${s.name}`);
      case "TXT":
        return (await r.resolveTxt(name)).map((chunks) => chunks.join(""));
      default:
        return [`(type ${type} not asked)`];
    }
  } catch (e) {
    const code = (e as { code?: string }).code;
    if (code === "ENODATA" || code === "ENOTFOUND") return [];
    return [`(error ${code ?? String(e)})`];
  }
}

async function main() {
  const records = parseZoneFile(readFileSync(zonePath!, "utf8"));
  const ip = /^[\d.:]+$/.test(server!) ? server! : (await dns.lookup(server!)).address;
  const r = new dns.Resolver({ timeout: 5000, tries: 2 });
  r.setServers([ip]);
  const answers: ZoneAnswers = {};
  for (const key of new Set(records.map((x) => `${x.name} ${x.type}`))) {
    const [name, type] = key.split(" ");
    answers[key] = await ask(r, name, type);
  }
  const { matched, mismatches } = compareZone(records, answers);
  console.log(`${server} (${ip}): ${matched} of ${records.length} records match the export (SOA and NS left out).`);
  for (const m of mismatches) console.log(`  MISMATCH ${m.key}\n    expected ${JSON.stringify(m.expected)}\n    got      ${JSON.stringify(m.got)}`);
  process.exit(mismatches.length ? 1 : 0);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
