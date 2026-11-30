/**
 * Print the pages to compare before and after a step of Phase 2 (the notes move out of the
 * code). What and why: scripts/lib/notesParityPages.ts. Reads only.
 *
 *   npm run notes:parity-pages
 *
 * Then, for each list it prints (www and intl are separate hosts):
 *   npm run audit:page-weight -- --html-diff --before=https://www.pyqvault.com --after=http://localhost:3000 --pages=<list>
 */
import fs from "node:fs";
import path from "node:path";
import { NOTES_CHAPTER_INDEX } from "@/lib/notes/chapterLoaders.generated";
import { parityPages } from "../lib/notesParityPages";

const BASELINE = path.resolve(__dirname, "content-reach-baseline.json");
const routes = Object.keys(JSON.parse(fs.readFileSync(BASELINE, "utf8")).routes as Record<string, string[]>);
const r = parityPages(NOTES_CHAPTER_INDEX, routes);

console.log(`www (${r.www.length} pages):`);
console.log(r.www.join(","));
console.log(`\nintl (${r.intl.length} pages, fetch from https://intl.pyqvault.com):`);
console.log(r.intl.join(","));
console.log(`\nroutes with a [param]: pick a few real pages of each by hand (${r.needParams.length}):`);
for (const p of r.needParams) console.log(`  ${p}`);
