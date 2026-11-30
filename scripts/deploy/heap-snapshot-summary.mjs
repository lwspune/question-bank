// What a V8 heap snapshot is made of: self size by node type, by type + name (constructor,
// "(bytecode)", ...), and the biggest single strings. LAB ONLY (CLOUDFLARE_MOVE_SPEC.md,
// lab experiment 4); spec tests/heap-snapshot-summary.test.ts.
//
//   node scripts/deploy/heap-snapshot-summary.mjs <a.heapsnapshot> [<b.heapsnapshot> ...]
//
// Prints a Markdown summary of each file and, from the second on, what grew since the one
// before. Snapshots of a 150 MiB heap run to hundreds of MB, past V8's longest string, so the
// file is read as bytes: only the small header is JSON.parsed, the numbers and strings are read
// one by one.
import { readFileSync } from "node:fs";

const QUOTE = 0x22;
const BACKSLASH = 0x5c;

function indexAfter(buf, key, from = 0) {
  const at = buf.indexOf(key, from);
  if (at < 0) throw new Error(`no ${key} in the snapshot`);
  return at;
}

/** The numbers of the array that starts at the first "[" after `from`, until its "]". */
function readNumbers(buf, from) {
  let i = buf.indexOf(0x5b, from) + 1; // [
  const out = [];
  let n = 0;
  let inNum = false;
  for (; i < buf.length; i++) {
    const c = buf[i];
    if (c >= 0x30 && c <= 0x39) {
      n = n * 10 + (c - 0x30);
      inNum = true;
    } else {
      if (inNum) out.push(n);
      n = 0;
      inNum = false;
      if (c === 0x5d) break; // ]
    }
  }
  return out;
}

/** The strings of the array that starts at the first "[" after `from`. */
function readStrings(buf, from) {
  let i = buf.indexOf(0x5b, from) + 1;
  const out = [];
  for (; i < buf.length; i++) {
    const c = buf[i];
    if (c === 0x5d) break;
    if (c !== QUOTE) continue;
    let j = i + 1;
    let escaped = false;
    for (; j < buf.length; j++) {
      const d = buf[j];
      if (escaped) escaped = false;
      else if (d === BACKSLASH) escaped = true;
      else if (d === QUOTE) break;
    }
    out.push(JSON.parse(buf.toString("utf8", i, j + 1)));
    i = j;
  }
  return out;
}

const STRING_TYPES = new Set(["string", "concatenated string", "sliced string"]);

export function summariseHeapSnapshot(buf, { bigString = 64 * 1024, bigStringCount = 20 } = {}) {
  const nodesKey = indexAfter(buf, '"nodes"');
  const head = buf.toString("utf8", 0, nodesKey).replace(/[\s,]+$/, "") + "}";
  const meta = JSON.parse(head).snapshot.meta;
  const fields = meta.node_fields;
  const width = fields.length;
  const fType = fields.indexOf("type");
  const fName = fields.indexOf("name");
  const fSize = fields.indexOf("self_size");
  const typeNames = meta.node_types[fType];

  const nodes = readNumbers(buf, nodesKey);
  const strings = readStrings(buf, indexAfter(buf, '"strings"', nodesKey));

  /** @type {Record<string, number>} */
  const byType = {};
  /** @type {Record<string, { size: number, count: number }>} */
  const byName = {};
  /** @type {{ size: number, text: string }[]} */
  const big = [];
  let total = 0;
  for (let i = 0; i + width <= nodes.length; i += width) {
    const type = typeNames[nodes[i + fType]] ?? `type${nodes[i + fType]}`;
    const name = strings[nodes[i + fName]] ?? "";
    const size = nodes[i + fSize];
    total += size;
    byType[type] = (byType[type] ?? 0) + size;
    const key = `${type}:${STRING_TYPES.has(type) ? "(text)" : name.slice(0, 80)}`;
    const row = (byName[key] ??= { size: 0, count: 0 });
    row.size += size;
    row.count += 1;
    if (STRING_TYPES.has(type) && size >= bigString) big.push({ size, text: name.slice(0, 80) });
  }
  big.sort((a, b) => b.size - a.size);
  return { nodes: nodes.length / width, total, byType, byName, bigStrings: big.slice(0, bigStringCount) };
}

/** What grew from `a` to `b`, by type + name, biggest first. */
export function diffSummaries(a, b, top = 25) {
  const rows = [];
  for (const key of new Set([...Object.keys(a.byName), ...Object.keys(b.byName)])) {
    const was = a.byName[key] ?? { size: 0, count: 0 };
    const now = b.byName[key] ?? { size: 0, count: 0 };
    const size = now.size - was.size;
    if (size > 0) rows.push({ key, size, count: now.count - was.count });
  }
  return rows.sort((x, y) => y.size - x.size).slice(0, top);
}

const mib = (n) => `${(n / 1048576).toFixed(1)} MiB`;

function report(label, s) {
  const lines = [`#### ${label}: ${mib(s.total)} in ${s.nodes} objects`, "```"];
  for (const [t, size] of Object.entries(s.byType).sort((x, y) => y[1] - x[1])) lines.push(`${mib(size).padStart(10)}  ${t}`);
  lines.push("", "biggest by type:name");
  for (const [k, r] of Object.entries(s.byName).sort((x, y) => y[1].size - x[1].size).slice(0, 25)) lines.push(`${mib(r.size).padStart(10)}  ${String(r.count).padStart(8)}  ${k}`);
  if (s.bigStrings.length) {
    lines.push("", "biggest single strings");
    for (const b of s.bigStrings) lines.push(`${mib(b.size).padStart(10)}  ${JSON.stringify(b.text)}`);
  }
  lines.push("```");
  return lines.join("\n");
}

const isMain = process.argv[1] && /heap-snapshot-summary\.mjs$/.test(process.argv[1]);
if (isMain) {
  const files = process.argv.slice(2);
  let prev = null;
  for (const f of files) {
    const s = summariseHeapSnapshot(readFileSync(f));
    console.log(report(f.split(/[\\/]/).pop(), s));
    if (prev) {
      console.log(`#### grew since ${prev.name}: ${mib(s.total - prev.s.total)} in all`);
      console.log("```");
      for (const r of diffSummaries(prev.s, s)) console.log(`${mib(r.size).padStart(10)}  ${String(r.count).padStart(8)}  ${r.key}`);
      console.log("```");
    }
    prev = { name: f.split(/[\\/]/).pop(), s };
  }
}
