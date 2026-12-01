// Is any setting's VALUE inside the built output? (CLOUDFLARE_MOVE_SPEC.md Phase 1)
//
//   node scripts/deploy/check-build-secrets.mjs <settings.json> [--exclude=<path>]... <dir> [<dir>...]
//
// The trial saves its built output as a GitHub artifact so later experiments need no new build.
// This repository is public, so the artifact can be downloaded by other GitHub users: it must
// hold no secret. This reads the same settings file the build ran with and searches every file
// under the given folders for each value. It prints setting NAMES and counts only, never a
// value or a file's content.
//
// Exit 0 = nothing secret found. Exit 1 = a secret's value is in the output (do not save).
// A setting is treated as secret unless it is public by design:
//   - NEXT_PUBLIC_* (Next compiles these into the browser's code on purpose)
//   - the names in PUBLIC_BY_DESIGN below
// A value under 12 characters is too short to search for without false matches; it is listed.
import { readFileSync, readdirSync, lstatSync } from "node:fs";
import { join, resolve } from "node:path";

export const PUBLIC_BY_DESIGN = new Set([
  "EMAIL_FROM", // a From address, printed on every email
  "VAPID_PUBLIC_KEY", // sent to every browser that turns notifications on
  "RAZORPAY_KEY_ID", // sent to the browser to open checkout; the secret is RAZORPAY_KEY_SECRET
  "HOST_PLATFORM",
]);
const MIN_LENGTH = 12;

export function classify(settings) {
  const secret = [], open = [], short = [];
  for (const [name, value] of Object.entries(settings)) {
    if (typeof value !== "string" || value === "") continue;
    if (name.startsWith("NEXT_PUBLIC_")) continue;
    if (value.length < MIN_LENGTH) short.push(name);
    else if (PUBLIC_BY_DESIGN.has(name)) open.push({ name, needle: Buffer.from(value) });
    else secret.push({ name, needle: Buffer.from(value) });
  }
  return { secret, open, short };
}

export function scan(dirs, excludes, needles) {
  const skip = excludes.map((e) => resolve(e));
  const hits = new Map(needles.map((n) => [n.name, 0]));
  let files = 0, bytes = 0;
  const stack = dirs.map((d) => resolve(d));
  while (stack.length) {
    const p = stack.pop();
    if (skip.some((s) => p === s || p.startsWith(s + "/") || p.startsWith(s + "\\"))) continue;
    let st;
    try {
      st = lstatSync(p);
    } catch {
      continue;
    }
    if (st.isSymbolicLink()) continue;
    if (st.isDirectory()) {
      for (const n of readdirSync(p)) stack.push(join(p, n));
      continue;
    }
    if (!st.isFile()) continue;
    const buf = readFileSync(p);
    files++;
    bytes += buf.length;
    for (const n of needles) if (buf.includes(n.needle)) hits.set(n.name, hits.get(n.name) + 1);
  }
  return { hits, files, bytes };
}

const isMain = process.argv[1] && resolve(process.argv[1]) === resolve(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));
if (isMain) {
  const args = process.argv.slice(2);
  const file = args.shift();
  const excludes = args.filter((a) => a.startsWith("--exclude=")).map((a) => a.slice("--exclude=".length));
  const dirs = args.filter((a) => !a.startsWith("--"));
  if (!file || dirs.length === 0) {
    console.error("usage: check-build-secrets.mjs <settings.json> [--exclude=<path>]... <dir> [<dir>...]");
    process.exit(2);
  }
  const { secret, open, short } = classify(JSON.parse(readFileSync(file, "utf8")));
  const { hits, files, bytes } = scan(dirs, excludes, [...secret, ...open]);
  console.log(`searched ${files} files, ${(bytes / 1e6).toFixed(0)} MB, for ${secret.length} secret and ${open.length} public-by-design settings`);
  if (short.length) console.log(`too short to search for (under ${MIN_LENGTH} characters): ${short.join(", ")}`);
  for (const { name } of open) if (hits.get(name)) console.log(`public by design, present in ${hits.get(name)} file(s): ${name}`);
  const found = secret.filter(({ name }) => hits.get(name) > 0);
  for (const { name } of found) console.log(`SECRET VALUE PRESENT in ${hits.get(name)} file(s): ${name}`);
  if (found.length) {
    console.log("Result: NOT safe to save.");
    process.exit(1);
  }
  console.log("Result: no secret value found.");
}
