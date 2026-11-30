/**
 * Print the pages to compare before and after a step of Phase 2 (the notes move out of the
 * code). What and why: scripts/lib/notesParityPages.ts. Reads only.
 *
 *   npm run notes:parity-pages
 *
 * Then, for each list it prints (www and intl are separate hosts). On Windows call tsx through
 * node (`node node_modules/tsx/dist/cli.mjs scripts/perf/pageWeight.ts ...`): the www list is
 * longer than cmd.exe's 8,191-character limit. In Git Bash prefix MSYS_NO_PATHCONV=1, or a page
 * list starting with "/" is rewritten into a Windows path:
 *   npm run audit:page-weight -- --html-diff --before=https://www.pyqvault.com --after=http://localhost:3000 --pages=<list>
 *
 * The routes come from what READS notes data (the registry, the outline, the chapter index or
 * the chapter reader), not from the content-reach baseline: that baseline shrinks as Phase 2
 * succeeds, and on 2026-11-30 a list built from it silently dropped the guide pages and the
 * sitemap, the very pages step 3 had changed.
 */
import fs from "node:fs";
import path from "node:path";
import { NOTES_CHAPTER_INDEX } from "@/lib/notes/chapterIndex.generated";
import { parityPages } from "../lib/notesParityPages";
import { entriesReaching, type ReadFile } from "../lib/importGraph";
import { contentKind, DEV_ONLY_FILES, isRouteEntryName } from "../lib/notesContentReach";

const REPO = path.resolve(__dirname, "../..");
const NOTES_READERS = new Set([
  "src/lib/notes/chapters.ts",
  "src/lib/notes/chapterOutline.ts",
  "src/lib/notes/chapterIndex.ts",
  "src/lib/notes/chapterSource.ts",
]);

const entries: string[] = [];
(function walk(rel: string) {
  for (const n of fs.readdirSync(path.join(REPO, rel))) {
    const r = `${rel}/${n}`;
    if (fs.statSync(path.join(REPO, r)).isDirectory()) walk(r);
    else if (isRouteEntryName(n)) entries.push(r);
  }
})("src/app");
const read: ReadFile = (rel) => {
  try {
    const p = path.join(REPO, rel);
    if (!fs.statSync(p).isFile()) return null;
    return contentKind(rel) || DEV_ONLY_FILES.has(rel) ? "" : fs.readFileSync(p, "utf8");
  } catch {
    return null;
  }
};
const routes = entriesReaching(entries.sort(), read, (f) => NOTES_READERS.has(f), { valueOnly: true });
const r = parityPages(NOTES_CHAPTER_INDEX, routes);

console.log(`www (${r.www.length} pages):`);
console.log(r.www.join(","));
console.log(`\nintl (${r.intl.length} pages, fetch from https://intl.pyqvault.com):`);
console.log(r.intl.join(","));
console.log(`\nroutes with a [param]: pick a few real pages of each by hand (${r.needParams.length}):`);
for (const p of r.needParams) console.log(`  ${p}`);
