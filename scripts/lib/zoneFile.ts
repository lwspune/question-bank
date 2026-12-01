/**
 * Read a BIND zone file (GoDaddy's "Export Zone File") and compare it with what a DNS server
 * answers (CLOUDFLARE_MOVE_SPEC.md, Step C0; spec tests/zone-file.test.ts; CLI
 * scripts/deploy/dns-compare.ts).
 *
 * WHY: moving pyqvault.com's DNS to Cloudflare must change nothing for visitors or email, so every
 * record has to come back from Cloudflare exactly as GoDaddy gives it. SOA and NS are left out:
 * those are the records the move changes on purpose.
 */
export type ZoneRecord = { name: string; type: string; ttl: number; value: string };
/** Answers keyed `${name} ${type}`, each a list of values as the server gave them. */
export type ZoneAnswers = Record<string, string[]>;
export type ZoneMismatch = { key: string; expected: string[]; got: string[] };

const SKIP = new Set(["SOA", "NS"]);

/** The line without its comment: a `;` outside double quotes starts one. */
function stripComment(line: string): string {
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === '"' && line[i - 1] !== "\\") quoted = !quoted;
    else if (c === ";" && !quoted) return line.slice(0, i);
  }
  return line;
}

/** Whitespace-separated tokens; a double-quoted string is one token, quotes kept. */
function tokens(line: string): string[] {
  return line.match(/"(?:[^"\\]|\\.)*"|\S+/g) ?? [];
}

const host = (s: string) => s.toLowerCase().replace(/\.$/, "");

function fullName(name: string, origin: string): string {
  if (name === "@") return origin;
  if (name.endsWith(".@")) return `${name.slice(0, -2)}.${origin}`.toLowerCase();
  if (name.endsWith(".")) return host(name);
  return `${name}.${origin}`.toLowerCase();
}

function valueOf(type: string, rdata: string[]): string {
  switch (type) {
    case "TXT":
      return rdata.map((t) => (t.startsWith('"') ? JSON.parse(t) : t)).join("");
    case "MX":
      return `${rdata[0]} ${host(rdata[1])}`;
    case "SRV":
      return `${rdata[0]} ${rdata[1]} ${rdata[2]} ${host(rdata[3])}`;
    case "A":
    case "AAAA":
      return rdata[0].toLowerCase();
    default:
      return host(rdata.join(" "));
  }
}

export function parseZoneFile(text: string): ZoneRecord[] {
  const originLine = text.match(/^\$ORIGIN\s+(\S+)/m);
  if (!originLine) throw new Error("no $ORIGIN line: is this a zone file export?");
  const origin = host(originLine[1]);

  const lines: string[] = [];
  let pending = "";
  for (const raw of text.split(/\r?\n/)) {
    const line = stripComment(raw);
    if (pending) {
      pending += " " + line;
      if (line.includes(")")) {
        lines.push(pending);
        pending = "";
      }
      continue;
    }
    if (!line.trim() || line.startsWith("$")) continue;
    if (line.includes("(") && !line.includes(")")) pending = line;
    else lines.push(line);
  }

  const out: ZoneRecord[] = [];
  for (const line of lines) {
    const t = tokens(line);
    const inAt = t.indexOf("IN");
    if (inAt < 1) continue;
    const type = (t[inAt + 1] ?? "").toUpperCase();
    if (!type || SKIP.has(type)) continue;
    out.push({ name: fullName(t[0], origin), type, ttl: Number(t[1]) || 0, value: valueOf(type, t.slice(inAt + 2)) });
  }
  return out;
}

function normaliseAnswer(type: string, v: string): string {
  return type === "TXT" ? v : v.toLowerCase().replace(/\.$/, "").replace(/\.(?=\s|$)/g, "");
}

/**
 * Every record's values must come back. For TXT, extra values at the same name are allowed
 * (reported nowhere, since a name often carries several); for every other type the answer must be
 * exactly the expected set, so a Vercel name answered with Cloudflare addresses fails.
 */
export function compareZone(records: ZoneRecord[], answers: ZoneAnswers): { matched: number; mismatches: ZoneMismatch[] } {
  const byKey = new Map<string, { type: string; values: string[]; count: number }>();
  for (const r of records) {
    const key = `${r.name} ${r.type}`;
    const row = byKey.get(key) ?? { type: r.type, values: [], count: 0 };
    row.values.push(r.value);
    row.count++;
    byKey.set(key, row);
  }
  let matched = 0;
  const mismatches: ZoneMismatch[] = [];
  for (const [key, { type, values, count }] of byKey) {
    const got = (answers[key] ?? []).map((v) => normaliseAnswer(type, v));
    const gotSet = new Set(got);
    const allThere = values.every((v) => gotSet.has(v));
    const nothingElse = type === "TXT" || got.every((g) => values.includes(g));
    if (allThere && nothingElse) matched += count;
    else mismatches.push({ key, expected: values, got });
  }
  return { matched, mismatches };
}
