/**
 * Check one Bihar Board Class 10 paper's JSON. Read-only; exits 1 on any hard error.
 *
 *   npx tsx scripts/bseb-matric/validate.ts 2026-110-D                  # transcribed stage
 *   npx tsx scripts/bseb-matric/validate.ts 2026-110-D --stage=solved   # before commit
 *
 * Hard errors come from lib.paperIssues, with the MCQ count held to the printed
 * Section A. Also prints rows and marks per section, to compare with the cover.
 */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { DATA, PAPER_RULES, SUBJECTS, subtopicCatalog } from "./config";
import { paperIssues, type BiPaper, type Stage } from "./lib";

function main() {
  const id = process.argv[2];
  if (!id || id.startsWith("--")) throw new Error("usage: validate.ts <paperId> [--stage=transcribed|solved]");
  const stage = (process.argv.find((a) => a.startsWith("--stage="))?.split("=")[1] ?? "transcribed") as Stage;
  const file = join(DATA, `${id}.questions.json`);
  if (!existsSync(file)) throw new Error(`${file} not found`);
  const paper = JSON.parse(readFileSync(file, "utf8")) as BiPaper;
  if (`${paper.year}-${paper.paper}` !== id) throw new Error(`file says ${paper.year}-${paper.paper}, expected ${id}`);
  const subject = SUBJECTS[paper.subject];
  if (!subject) throw new Error(`unknown subject "${paper.subject}"`);
  const expectMcq = PAPER_RULES[subject.key].blocks.find((b) => b.section === "A")!.last;

  const issues = paperIssues(paper, subtopicCatalog(subject), stage, { expectMcq });
  const mcq = paper.questions.filter((q) => q.format === "mcq").length;
  const bySection = new Map<string, { n: number; marks: number }>();
  for (const q of paper.questions) {
    const s = bySection.get(q.section) ?? { n: 0, marks: 0 };
    bySection.set(q.section, { n: s.n + 1, marks: s.marks + q.marks });
  }
  console.log(`${id} (${subject.key}, ${stage}): ${paper.questions.length} rows, ${mcq} mcq, ${paper.questions.length - mcq} written`);
  console.log(`  sections: ${[...bySection].map(([s, v]) => `${s} ${v.n} q / ${v.marks} marks`).join(" · ")}`);
  console.log(`  figures: ${paper.questions.filter((q) => q.figure).map((q) => q.ref).join(", ") || "none"}`);
  console.log(`  flags: ${paper.questions.filter((q) => q._flag).map((q) => q.ref).join(", ") || "none"}`);
  if (issues.length) {
    console.log(`ERRORS (${issues.length}):`);
    for (const e of issues.slice(0, 60)) console.log(`  - ${e}`);
    process.exit(1);
  }
  console.log("ok");
}

main();
