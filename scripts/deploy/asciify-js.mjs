// Write every character above 127 in built JavaScript as a \uXXXX escape.
// (CLOUDFLARE_MOVE_SPEC.md Appendix B)
//
//   node scripts/deploy/asciify-js.mjs [--dry] [--show] <file or folder> [...]
//
// WHY. V8 keeps a script's text at one byte a character only while every character is Latin-1.
// One character above code point 255 anywhere makes it keep the WHOLE text at two bytes a
// character. Lab run 46344218628: the Worker's 54.6 MiB of code held 496 such characters (long
// dashes, curly quotes, a Devanagari range) and one copy of the Worker used 114 MiB before
// doing any work, against Cloudflare's 128 MB a copy.
//
// esbuild already escapes these in strings, but it prints REGULAR EXPRESSIONS as written, so
// the ones inside a /.../ survive every bundling step. A \uXXXX escape means the same character
// in a string, a template, a regular expression and an identifier, so this is a plain text pass
// with no parser. Two cases need care:
//   - a character right after a backslash (`\—`, an "identity escape"): the pair is replaced,
//     because `\` + `—` would read as an escaped backslash followed by plain text;
//   - String.raw`...` and other tagged templates that read the RAW text would see the escape.
//     --show prints each distinct character with a little context so that can be checked.
//
// Folders are walked for .js/.mjs/.cjs; `assets`, `cache` and `node_modules` are skipped.
// Prints counts per file. With --dry nothing is written.
import { readFileSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const args = process.argv.slice(2);
const dry = args.includes("--dry");
const show = args.includes("--show");
const targets = args.filter((a) => !a.startsWith("--"));
const SKIP_DIRS = new Set(["assets", "cache", "node_modules"]);

function collect(p, out) {
  const st = statSync(p);
  if (st.isDirectory()) {
    for (const n of readdirSync(p)) if (!SKIP_DIRS.has(n)) collect(join(p, n), out);
  } else if (/\.(m?js|cjs)$/.test(p)) out.push(p);
  return out;
}

const esc = (code) => "\\u" + code.toString(16).toUpperCase().padStart(4, "0");

export function asciify(text) {
  let above127 = 0, above255 = 0, afterBackslash = 0;
  const parts = [];
  let last = 0;
  const samples = new Map();
  for (let i = 0; i < text.length; i++) {
    const c = text.charCodeAt(i);
    if (c <= 127) continue;
    above127++;
    if (c > 255) above255++;
    // Count the backslashes directly before it: an odd run means this character is escaped.
    let b = 0;
    while (i - 1 - b >= 0 && text.charCodeAt(i - 1 - b) === 92) b++;
    const escaped = b % 2 === 1;
    if (escaped) afterBackslash++;
    const from = escaped ? i - 1 : i;
    parts.push(text.slice(last, from), esc(c));
    last = i + 1;
    if (samples.size < 40 && !samples.has(c)) {
      const before = text.slice(Math.max(0, i - 24), i).replace(/[^\x20-\x7e]/g, "?");
      const after = text.slice(i + 1, i + 13).replace(/[^\x20-\x7e]/g, "?");
      samples.set(c, `${before}[${esc(c)}]${after}`);
    }
  }
  if (above127 === 0) return { out: text, above127, above255, afterBackslash, samples };
  parts.push(text.slice(last));
  return { out: parts.join(""), above127, above255, afterBackslash, samples };
}

const isMain = process.argv[1] && /asciify-js\.mjs$/.test(process.argv[1]);
if (isMain) {
  const files = targets.flatMap((t) => collect(t, []));
  let changed = 0, total127 = 0, total255 = 0, totalEsc = 0;
  for (const f of files) {
    const text = readFileSync(f, "utf8");
    const r = asciify(text);
    if (r.above127 === 0) continue;
    changed++;
    total127 += r.above127;
    total255 += r.above255;
    totalEsc += r.afterBackslash;
    console.log(`${f}: ${r.above127} characters above 127 (${r.above255} above 255, ${r.afterBackslash} right after a backslash), ${(Buffer.byteLength(text) / 1048576).toFixed(1)} MiB`);
    if (show) for (const s of r.samples.values()) console.log("    " + s);
    if (!dry) writeFileSync(f, r.out);
  }
  console.log(`asciify${dry ? " (dry)" : ""}: ${files.length} files read, ${changed} ${dry ? "would change" : "rewritten"}; ${total127} characters above 127, ${total255} above 255, ${totalEsc} right after a backslash`);
}
