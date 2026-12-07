/**
 * Print the chapters and subtopics a MP Board Class 10 subject may file onto.
 *
 *   npx tsx scripts/mpbse-10/catalog.ts maths
 */
import { SUBJECTS, subtopicCatalog, type MpSubjectKey } from "./config";

const key = process.argv[2] as MpSubjectKey;
const subject = SUBJECTS[key];
if (!subject) throw new Error(`usage: catalog.ts <${Object.keys(SUBJECTS).join("|")}>`);
for (const [chapter, subs] of subtopicCatalog(subject)) {
  console.log(chapter);
  for (const s of subs) console.log(`  - ${s}`);
}
