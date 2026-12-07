/**
 * Print the chapters and subtopics a Bihar Board Class 10 subject may file onto.
 *
 *   npx tsx scripts/bseb-matric/catalog.ts science
 *
 * Copy names EXACTLY: validate.ts refuses any name not printed here.
 */
import { SUBJECTS, subtopicCatalog, type BiSubjectKey } from "./config";

const key = process.argv[2] as BiSubjectKey;
const subject = SUBJECTS[key];
if (!subject) throw new Error(`usage: catalog.ts <${Object.keys(SUBJECTS).join("|")}>`);
for (const [chapter, subs] of subtopicCatalog(subject)) {
  console.log(chapter);
  for (const s of subs) console.log(`  - ${s}`);
}
