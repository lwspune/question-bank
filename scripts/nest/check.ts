/**
 * Read-only check of one paper's transcription: `npx tsx scripts/nest/check.ts <paper>`.
 * Prints the lane's issues (a paper still being read reports its missing count too).
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { DATA } from "./config";
import { planNestPaper, type NestTranscription } from "./lib";

const paper = process.argv[2];
if (!paper) throw new Error("usage: check.ts <paper>");
const t = JSON.parse(readFileSync(join(DATA, `${paper}.questions.json`), "utf8")) as NestTranscription;
const plan = planNestPaper(paper, t);
console.log(`${paper}: ${t.questions.length} read, ${plan.rows.length} rows planned, ${plan.issues.length} issue(s)`);
for (const i of plan.issues) console.log(`  ${i}`);
