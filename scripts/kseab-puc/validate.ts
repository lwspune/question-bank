/**
 * Check one Karnataka II PUC paper's JSON. Read-only; exits 1 on any hard error.
 *
 *   npx tsx scripts/kseab-puc/validate.ts 2026-33-EX1                  # transcribed stage
 *   npx tsx scripts/kseab-puc/validate.ts 2026-33-EX1 --stage=solved   # before commit
 *
 * Hard errors come from lib.paperIssues. Also prints the marks the rows add up
 * to per PART, to compare with the paper's printed scheme of marks.
 */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { DATA, SUBJECTS, subtopicCatalog } from "./config";
import { paperIssues, type KaPaper, type Stage } from "./lib";

function main() {
  const id = process.argv[2];
  if (!id || id.startsWith("--")) throw new Error("usage: validate.ts <paperId> [--stage=transcribed|solved]");
  const stage = (process.argv.find((a) => a.startsWith("--stage="))?.split("=")[1] ?? "transcribed") as Stage;
  const file = join(DATA, `${id}.questions.json`);
  if (!existsSync(file)) throw new Error(`${file} not found`);
  const paper = JSON.parse(readFileSync(file, "utf8")) as KaPaper;
  if (`${paper.year}-${paper.paper}` !== id) throw new Error(`file says ${paper.year}-${paper.paper}, expected ${id}`);
  const subject = SUBJECTS[paper.subject];
  if (!subject) throw new Error(`unknown subject "${paper.subject}"`);

  const issues = paperIssues(paper, subtopicCatalog(subject), stage);
  const mcq = paper.questions.filter((q) => q.format === "mcq").length;
  const byPart = new Map<string, { n: number; marks: number }>();
  for (const q of paper.questions) {
    if (q.alternativeTo) continue; // an OR alternative adds no marks to its part
    const s = byPart.get(q.section) ?? { n: 0, marks: 0 };
    byPart.set(q.section, { n: s.n + 1, marks: s.marks + q.marks });
  }
  console.log(`${id} (${subject.key}, ${stage}): ${paper.questions.length} rows, ${mcq} mcq, ${paper.questions.length - mcq} written`);
  console.log(`  parts: ${[...byPart].map(([s, v]) => `${s} ${v.n} q / ${v.marks} marks`).join(" · ")}`);
  console.log(`  OR alternatives: ${paper.questions.filter((q) => q.alternativeTo).map((q) => q.ref).join(", ") || "none"}`);
  console.log(`  figures: ${paper.questions.filter((q) => q.figure).map((q) => q.ref).join(", ") || "none"}`);
  if (issues.length) {
    console.log(`ERRORS (${issues.length}):`);
    for (const e of issues.slice(0, 60)) console.log(`  - ${e}`);
    process.exit(1);
  }
  console.log("ok");
}

main();
