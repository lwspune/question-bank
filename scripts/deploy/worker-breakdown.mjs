// What fills the Cloudflare Worker? (CLOUDFLARE_MOVE_SPEC.md Phase 1 -> Phase 2 scope)
//
//   node scripts/deploy/worker-breakdown.mjs <esbuild metafile from `wrangler deploy --dry-run --metafile`>
//
// Run 4 (2026-11-29) measured the Worker at 248.6 MB raw / 59.0 MiB gzip against a 10 MiB
// gzip limit, far more than the ~48 MB of notes data alone. This prints, as Markdown for the
// run summary, the bytes each source adds to the Worker grouped three ways: npm package, Next
// output folder, and the biggest single files (with how much notes data each holds).
import { readFileSync, existsSync, statSync } from "node:fs";

const file = process.argv[2];
if (!file || !existsSync(file)) {
  console.log(`(no metafile at ${file ?? "<none>"})`);
  process.exit(0);
}
const meta = JSON.parse(readFileSync(file, "utf8"));

const byInput = new Map();
for (const out of Object.values(meta.outputs ?? {})) {
  for (const [path, v] of Object.entries(out.inputs ?? {})) {
    byInput.set(path, (byInput.get(path) ?? 0) + (v.bytesInOutput ?? 0));
  }
}
const total = [...byInput.values()].reduce((a, b) => a + b, 0);
const mb = (n) => (n / 1e6).toFixed(1).padStart(7) + " MB";
const pct = (n) => ((100 * n) / (total || 1)).toFixed(1).padStart(5) + "%";

function pkgOf(path) {
  const p = path.replace(/\\/g, "/");
  const i = p.lastIndexOf("node_modules/");
  if (i < 0) return null;
  const rest = p.slice(i + "node_modules/".length).split("/");
  return rest[0].startsWith("@") ? `${rest[0]}/${rest[1]}` : rest[0];
}
function areaOf(path) {
  const p = path.replace(/\\/g, "/");
  if (pkgOf(p)) return "npm packages";
  const m = p.match(/\.next\/server\/(app|chunks|pages)(\/[^/]+)?/);
  if (m) return `.next/server/${m[1]}${m[1] === "app" && m[2] ? m[2] : ""}`;
  return p.split("/").slice(0, 3).join("/");
}
function group(keyOf) {
  const g = new Map();
  for (const [path, n] of byInput) {
    const k = keyOf(path);
    if (k) g.set(k, (g.get(k) ?? 0) + n);
  }
  return [...g].sort((a, b) => b[1] - a[1]);
}

// How much of a file is notes data: Next keeps source paths in its module ids.
function notesShare(path) {
  try {
    if (!existsSync(path) || statSync(path).size > 60e6) return "";
    const text = readFileSync(path, "utf8");
    const hits = (text.match(/src\/app\/notes\/[^"'\s]*_data/g) ?? []).length;
    return hits ? `${hits} notes _data module ids` : "";
  } catch {
    return "";
  }
}

const lines = [];
lines.push("### What fills the Worker");
lines.push(`Total from the build map: **${(total / 1e6).toFixed(1)} MB** uncompressed (${byInput.size} source files).`);
lines.push("");
lines.push("**By area**");
lines.push("```");
for (const [k, n] of group(areaOf).slice(0, 25)) lines.push(`${mb(n)} ${pct(n)}  ${k}`);
lines.push("```");
lines.push("**Biggest npm packages**");
lines.push("```");
for (const [k, n] of group(pkgOf).slice(0, 25)) lines.push(`${mb(n)} ${pct(n)}  ${k}`);
lines.push("```");
lines.push("**Biggest single files**");
lines.push("```");
const top = [...byInput].sort((a, b) => b[1] - a[1]).slice(0, 40);
for (const [p, n] of top) {
  const short = p.replace(/\\/g, "/").replace(/^.*?(\.next\/|node_modules\/)/, "$1");
  const notes = notesShare(p);
  lines.push(`${mb(n)} ${pct(n)}  ${short}${notes ? `  [${notes}]` : ""}`);
}
lines.push("```");
const notesFiles = [...byInput].filter(([p]) => /notes/.test(p.replace(/\\/g, "/")));
const notesBytes = notesFiles.reduce((a, [, n]) => a + n, 0);
lines.push(`Files whose PATH mentions "notes": ${notesFiles.length}, ${mb(notesBytes).trim()} (${pct(notesBytes).trim()}).`);
console.log(lines.join("\n"));
