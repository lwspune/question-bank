/**
 * Which route files still carry the notes content in their server bundle?
 * (CLOUDFLARE_MOVE_SPEC.md Phase 2; why: scripts/lib/notesContentReach.ts.)
 *
 *   npm run notes:content-reach              # counts by kind and by folder, nothing written
 *   npm run notes:content-reach -- --update  # rewrite scripts/notes/content-reach-baseline.json
 *
 * tests/notes-content-reach.test.ts holds the code to the baseline, so the count only goes down.
 * Update the baseline only after a change REMOVES reach; a route that newly reaches the content
 * is a regression to fix, not a baseline to bump. Reads only.
 */
import fs from "node:fs";
import path from "node:path";
import { contentReachByEntry, isRouteEntryName, KIND_NAMES } from "../lib/notesContentReach";

const REPO = path.resolve(__dirname, "../..");
const BASELINE = path.join(REPO, "scripts/notes/content-reach-baseline.json");

function routeEntries(): string[] {
  const out: string[] = [];
  (function walk(rel: string) {
    for (const n of fs.readdirSync(path.join(REPO, rel))) {
      const r = `${rel}/${n}`;
      if (fs.statSync(path.join(REPO, r)).isDirectory()) walk(r);
      else if (isRouteEntryName(n)) out.push(r);
    }
  })("src/app");
  if (fs.existsSync(path.join(REPO, "src/middleware.ts"))) out.push("src/middleware.ts");
  return out.sort();
}

const cache = new Map<string, string | null>();
function read(rel: string): string | null {
  if (cache.has(rel)) return cache.get(rel)!;
  let v: string | null = null;
  try {
    const p = path.join(REPO, rel);
    v = fs.statSync(p).isFile() ? fs.readFileSync(p, "utf8") : null;
  } catch {
    v = null;
  }
  cache.set(rel, v);
  return v;
}

const entries = routeEntries();
const t = Date.now();
const routes = contentReachByEntry(entries, read);
const reached = Object.keys(routes);
console.log(`${entries.length} route files; ${reached.length} carry notes content (${Date.now() - t} ms)`);
for (const k of KIND_NAMES) console.log(`  ${k}: ${reached.filter((e) => routes[e].includes(k)).length}`);
const byFolder = new Map<string, number>();
for (const e of reached) {
  const top = e.replace(/^src\/app\//, "").split("/")[0];
  byFolder.set(top, (byFolder.get(top) ?? 0) + 1);
}
console.log(`by folder: ${[...byFolder].sort((a, b) => b[1] - a[1]).map(([f, n]) => `${f} ${n}`).join(", ")}`);

if (process.argv.includes("--update")) {
  const body = {
    about: "Route files whose server bundle carries notes content, and which kinds. Only goes down. See scripts/lib/notesContentReach.ts.",
    count: reached.length,
    routes,
  };
  fs.writeFileSync(BASELINE, JSON.stringify(body, null, 2) + "\n");
  console.log(`wrote ${path.relative(process.cwd(), BASELINE)}`);
}
