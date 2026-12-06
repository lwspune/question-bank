/**
 * Print the chapters and subtopics a Tamil Nadu Board Class 12 subject may file onto.
 *
 *   npx tsx scripts/tn-12/catalog.ts physics
 */
import { SUBJECTS, subtopicCatalog, type TnSubjectKey } from "./config";

const key = process.argv[2] as TnSubjectKey;
const subject = SUBJECTS[key];
if (!subject) throw new Error(`usage: catalog.ts <${Object.keys(SUBJECTS).join("|")}>`);
for (const [chapter, subs] of subtopicCatalog(subject)) {
  console.log(chapter);
  for (const s of subs) console.log(`  - ${s}`);
}
