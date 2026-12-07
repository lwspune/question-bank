/**
 * Print the chapters and subtopics a Kerala Plus Two subject may file onto.
 *
 *   npx tsx scripts/dhse-12/catalog.ts physics
 */
import { SUBJECTS, subtopicCatalog, type KlSubjectKey } from "./config";

const key = process.argv[2] as KlSubjectKey;
const subject = SUBJECTS[key];
if (!subject) throw new Error(`usage: catalog.ts <${Object.keys(SUBJECTS).join("|")}>`);
for (const [chapter, subs] of subtopicCatalog(subject)) {
  console.log(chapter);
  for (const s of subs) console.log(`  - ${s}`);
}
