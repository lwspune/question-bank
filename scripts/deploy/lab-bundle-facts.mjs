// TRIAL LAB (CLOUDFLARE_MOVE_SPEC.md Appendix B). What is in the files wrangler would upload?
//
//   node scripts/deploy/lab-bundle-facts.mjs <outdir from `wrangler deploy --dry-run --outdir`>
//
// Lab run 46343754577 measured one copy of the Worker at 114.6 MiB before the server was even
// used, twice the 56.1 MiB of its code. V8 keeps a script's text at ONE byte a character when
// every character is Latin-1 (code point 255 or lower) and at TWO bytes a character when any
// single one is not. This counts those characters, per file. It prints counts and code points
// only, never the text around them.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const root = process.argv[2];
const files = [];
(function walk(d) {
  for (const n of readdirSync(d)) {
    const p = join(d, n);
    if (statSync(p).isDirectory()) walk(p);
    else files.push(p);
  }
})(root);

const mib = (n) => (n / 1048576).toFixed(1) + " MiB";
console.log("file | bytes | characters | above 127 (not ASCII) | above 255 (forces two bytes a character) | examples (code points)");
let total = 0;
for (const f of files.sort((a, b) => statSync(b).size - statSync(a).size).slice(0, 12)) {
  const size = statSync(f).size;
  total += size;
  const name = relative(root, f);
  if (!/\.(m?js|cjs)$/.test(name)) {
    console.log(`${name} | ${mib(size)} | (not JavaScript)`);
    continue;
  }
  const text = readFileSync(f, "utf8");
  let above127 = 0, above255 = 0;
  const seen = new Map();
  for (let i = 0; i < text.length; i++) {
    const c = text.charCodeAt(i);
    if (c > 127) {
      above127++;
      if (c > 255) {
        above255++;
        if (seen.size < 2000) seen.set(c, (seen.get(c) ?? 0) + 1);
      }
    }
  }
  const top = [...seen].sort((a, b) => b[1] - a[1]).slice(0, 8).map(([c, n]) => `U+${c.toString(16).toUpperCase().padStart(4, "0")} x${n}`);
  console.log(`${name} | ${mib(size)} | ${text.length} | ${above127} | ${above255} | ${top.join(", ") || "none"}`);
  console.log(`   as V8 would hold this text: ${above255 > 0 ? mib(text.length * 2) + " (two bytes a character)" : mib(text.length) + " (one byte a character)"}`);
}
console.log(`files: ${files.length}, ${mib(total)} in the 12 largest`);
