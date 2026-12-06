/**
 * Print the chapters and subtopics a Telangana Board Class 12 subject may file onto.
 *
 *   npx tsx scripts/ts-12/catalog.ts Biology
 */
import { SUBJECT_NAMES, subtopicCatalog } from "./config";

const name = process.argv[2];
if (!SUBJECT_NAMES.includes(name)) throw new Error(`usage: catalog.ts <${SUBJECT_NAMES.join("|")}>`);
for (const [chapter, subs] of subtopicCatalog(name)) {
  console.log(chapter);
  for (const s of subs) console.log(`  - ${s}`);
}
