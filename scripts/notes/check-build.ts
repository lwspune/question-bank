/**
 * After `next build`: do the notes content files ship with every route that reads them?
 * (CLOUDFLARE_MOVE_SPEC.md Phase 2, step 2; why: scripts/lib/notesContentFilesRoutes.ts.)
 *
 *   npx tsx scripts/notes/check-build.ts     # exit 1 on any problem
 *
 * Checks, against the build in .next:
 *   1. generated/notes-content/ matches the .ts source (as `notes:content-files -- --check`);
 *   2. every route that reads the files has a trace (.nft.json) that lists them, which is what
 *      Vercel copies into the route's function. A route without them would throw on its first
 *      notes read in production.
 * Runs in .github/workflows/deploy.yml before anything is uploaded. Reads only.
 */
import fs from "node:fs";
import path from "node:path";
import { NOTES_CHAPTERS } from "@/lib/notes/chapters";
import { NOTES_CONTENT_DIR } from "@/lib/notes/contentFiles";
import { buildContentFiles, listContentFiles, readContentFileSync, verifyContentFiles } from "@/lib/notes/contentFilesBuild";
import { isRouteEntryName } from "../lib/notesContentReach";
import { routesReadingContentFiles, traceFileOf } from "../lib/notesContentFilesRoutes";

const REPO = path.resolve(__dirname, "../..");
const problems: string[] = [];

// 1. The files match the source.
const dir = path.join(REPO, NOTES_CONTENT_DIR);
const { manifest } = buildContentFiles(NOTES_CHAPTERS);
for (const p of verifyContentFiles(manifest, (n) => readContentFileSync(dir, n), listContentFiles(dir))) problems.push(`content file ${p}`);

// 2. Each reading route's trace lists them.
const entries: string[] = [];
(function walk(rel: string) {
  for (const n of fs.readdirSync(path.join(REPO, rel))) {
    const r = `${rel}/${n}`;
    if (fs.statSync(path.join(REPO, r)).isDirectory()) walk(r);
    else if (isRouteEntryName(n)) entries.push(r);
  }
})("src/app");
const read = (rel: string) => {
  try {
    const p = path.join(REPO, rel);
    return fs.statSync(p).isFile() ? fs.readFileSync(p, "utf8") : null;
  } catch {
    return null;
  }
};
const reading = routesReadingContentFiles(entries, read);
let traced = 0;
for (const entry of reading) {
  const trace = path.join(REPO, traceFileOf(entry));
  if (!fs.existsSync(trace)) {
    problems.push(`${entry}: no trace at ${traceFileOf(entry)} (was this a full \`next build\`?)`);
    continue;
  }
  const files = (JSON.parse(fs.readFileSync(trace, "utf8")).files ?? []) as string[];
  const listed = files.filter((f) => f.replace(/\\/g, "/").includes("generated/notes-content/")).length;
  if (listed < manifest.count) problems.push(`${entry}: its trace lists ${listed} of ${manifest.count} notes content files`);
  else traced++;
}

if (problems.length) {
  console.error(`notes content: ${problems.length} problem(s)`);
  for (const p of problems.slice(0, 40)) console.error(`  ${p}`);
  if (problems.length > 40) console.error(`  ... and ${problems.length - 40} more`);
  process.exit(1);
}
console.log(`notes content: ${manifest.count} files match the source; all ${traced} routes that read them ship them.`);
