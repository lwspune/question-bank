/**
 * Print the chapters and subtopics a Karnataka SSLC subject may file onto.
 *
 *   npx tsx scripts/kseab-sslc/catalog.ts maths
 */
import { SUBJECTS, subtopicCatalog, type KaSubjectKey } from "./config";

const key = process.argv[2] as KaSubjectKey;
const subject = SUBJECTS[key];
if (!subject) throw new Error(`usage: catalog.ts <${Object.keys(SUBJECTS).join("|")}>`);
for (const [chapter, subs] of subtopicCatalog(subject)) {
  console.log(chapter);
  for (const s of subs) console.log(`  - ${s}`);
}
