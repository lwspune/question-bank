/**
 * Check transcriptions before they are committed (no database).
 *   npx tsx scripts/cbse-10-lang/check.ts 2025-2-1-1 [more ids]   # or --all
 *   npx tsx scripts/cbse-10-lang/check.ts --catalog hindi-a       # chapters and subtopics
 */
import { CATALOG, parseId } from "./config";
import { checkPaper, isCopy } from "./lib";
import { readFile, readPaper, transcribedIds } from "./io";

const args = process.argv.slice(2);
let bad = 0;
if (args[0] === "--catalog") {
  for (const [c, subs] of Object.entries(CATALOG[args[1] as keyof typeof CATALOG].chapters)) console.log(`${c}\n    ${subs.join(" | ")}`);
  process.exit(0);
}
for (const id of args.includes("--all") ? transcribedIds() : args) {
  const p = parseId(id);
  try {
    const paper = readPaper(id);
    const issues = checkPaper(paper, CATALOG[p.lang], { hindi: p.lang !== "english" });
    if (paper.paper !== p.code || paper.year !== p.year) issues.unshift(`the file says ${paper.paper} ${paper.year}`);
    const copied = readFile(id).questions.filter(isCopy).length;
    const figures = paper.questions.filter((q) => q._figure).map((q) => q.ref);
    console.log(`${id}: ${paper.questions.length} rows (${copied} copied), figures: ${figures.join(", ") || "none"} -> ${issues.length ? `${issues.length} ISSUE(S)` : "clean"}`);
    for (const i of issues.slice(0, 40)) console.log(`  ${i}`);
    bad += issues.length;
  } catch (e) {
    console.log(`${id}: ${(e as Error).message}`);
    bad++;
  }
}
process.exit(bad ? 1 : 0);
