/**
 * Print the chapters and subtopics a Rajasthan Board Class 10 subject may file onto.
 *
 *   npx tsx scripts/rbse-10/catalog.ts maths
 */
import { SUBJECTS, subtopicCatalog, type RbseSubjectKey } from "./config";

const key = process.argv[2] as RbseSubjectKey;
const subject = SUBJECTS[key];
if (!subject) throw new Error(`usage: catalog.ts <${Object.keys(SUBJECTS).join("|")}>`);
for (const [chapter, subs] of subtopicCatalog(subject)) {
  console.log(chapter);
  for (const s of subs) console.log(`  - ${s}`);
}
