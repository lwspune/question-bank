/**
 * Check one Tamil Nadu Board Class 12 paper (or --all). Read-only; exits 1 on any hard error.
 *
 *   npx tsx scripts/tn-12/validate.ts 2026-9017
 *   npx tsx scripts/tn-12/validate.ts --all
 *
 * Hard errors: lib.paperIssues (the printed MCQ count per subject), the printed maximum
 * (lib.tnManifest), and every blind/tick disagreement not settled by hand
 * (lib.tickDisputes against data/<id>.settled.json).
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { DATA, DERIVED, SUBJECTS, subtopicCatalog, type TnSubjectKey } from "./config";
import { tnManifest, paperIssues, tickDisputes, type BlindFile, type TnPaper, type Settled } from "./lib";

/** Part I's multiple-choice questions: 15 (Maths 20; Biology 8 + 8). */
export const EXPECT_MCQ: Record<TnSubjectKey, number> = { physics: 15, chemistry: 15, maths: 20, biology: 16 };
const read = <T>(f: string): T => JSON.parse(readFileSync(f, "utf8")) as T;

/** Every hard error in paper <id>, with a one-line summary. Shared with commit.ts. */
export function checkPaper(id: string): { paper: TnPaper; summary: string; errors: string[] } {
  const file = join(DATA, `${id}.questions.json`);
  if (!existsSync(file)) throw new Error(`${file} not found`);
  const paper = read<TnPaper>(file);
  if (`${paper.year}-${paper.paper}` !== id) throw new Error(`file says ${paper.year}-${paper.paper}, expected ${id}`);
  const errors = paperIssues(paper, subtopicCatalog(SUBJECTS[paper.subject]), { expectMcq: EXPECT_MCQ[paper.subject] });
  const bFile = join(DERIVED, `${id}.blind.json`);
  if (!existsSync(bFile)) errors.push(`${bFile} not found`);
  else {
    const sFile = join(DATA, `${id}.settled.json`);
    const settled = existsSync(sFile) ? read<Settled>(sFile) : {};
    for (const d of tickDisputes(paper, read<BlindFile>(bFile), settled)) errors.push(`unsettled: ${d}`);
    for (const [ref, s] of Object.entries(settled)) {
      const q = paper.questions.find((x) => x.ref === ref);
      if (!q) errors.push(`settled names ${ref}, which the paper does not have`);
      else if ((q.answer ?? null) !== s.answer) errors.push(`${ref}: settled says ${s.answer ?? "none"}, the paper stores ${q.answer ?? "none"}`);
    }
  }
  let marks = "";
  try {
    const r = tnManifest(paper);
    if (!r.ok) errors.push(r.reason);
    else marks = `${r.manifest.totalMarks} marks`;
  } catch (e) {
    errors.push((e as Error).message);
  }
  const mcq = paper.questions.filter((q) => q.format === "mcq").length;
  const summary = `${id} (${paper.subject}): ${paper.questions.length} rows, ${mcq} mcq, ${paper.questions.filter((q) => q.alternativeTo).length} (b); ${marks}; grace ${paper.questions.filter((q) => q.grace).map((q) => q.ref).join(", ") || "none"}`;
  return { paper, summary, errors };
}

function main() {
  const arg = process.argv[2];
  if (!arg) throw new Error("usage: validate.ts <paperId> | --all");
  const ids = arg === "--all" ? readdirSync(DATA).filter((f) => f.endsWith(".questions.json")).map((f) => f.replace(".questions.json", "")).sort() : [arg];
  let bad = 0;
  for (const id of ids) {
    const { summary, errors } = checkPaper(id);
    console.log(summary);
    for (const e of errors.slice(0, 40)) console.log(`  - ${e}`);
    if (errors.length) bad++;
  }
  if (bad) process.exit(1);
  console.log("ok");
}

if (require.main === module) main();
