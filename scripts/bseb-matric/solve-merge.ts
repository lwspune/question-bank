/**
 * Key a transcribed Bihar Board Class 10 paper from the blind pass, checked
 * against the reader's pen ticks on the scan, and write in the solutions.
 *
 *   npx tsx scripts/bseb-matric/solve-merge.ts 2026-110-D           # report agreement + disputes
 *   npx tsx scripts/bseb-matric/solve-merge.ts 2026-110-D --apply   # write answers + solutions
 *
 * Reads  data/<id>.questions.json      the transcription (no answers)
 *        derived/<id>.blind.json       {answers}: every MCQ solved here
 *        derived/<id>.ticks.json       {answers}: the pen ticks as read (a second reading, never a key)
 *        derived/<id>.solutions.json   {ref: solution}: every row, in our own words
 *        data/<id>.settled.json        (optional) disagreements settled by hand
 *
 * --apply refuses while any blind/tick disagreement is unsettled, then writes the
 * solved paper back and runs the solved-stage gate on it.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { DATA, DERIVED, PAPER_RULES, SUBJECTS, subtopicCatalog } from "./config";
import { applySolutions, paperIssues, tickSummary, type BiPaper, type Label, type Settled } from "./lib";

const read = <T>(f: string): T => JSON.parse(readFileSync(f, "utf8")) as T;

function main() {
  const id = process.argv[2];
  if (!id || id.startsWith("--")) throw new Error("usage: solve-merge.ts <paperId> [--apply]");
  const apply = process.argv.includes("--apply");
  const qFile = join(DATA, `${id}.questions.json`);
  const files = { blind: join(DERIVED, `${id}.blind.json`), ticks: join(DERIVED, `${id}.ticks.json`), sol: join(DERIVED, `${id}.solutions.json`) };
  for (const f of [qFile, ...Object.values(files)]) if (!existsSync(f)) throw new Error(`${f} not found`);
  const sFile = join(DATA, `${id}.settled.json`);

  const paper = read<BiPaper>(qFile);
  if (paper.questions.some((q) => q.answer || q.solution)) throw new Error(`${id} is already solved; edit by hand`);
  const blind = read<{ answers: Record<string, Label> }>(files.blind).answers;
  const ticks = read<{ answers: Record<string, Label> }>(files.ticks).answers;
  const solutions = read<Record<string, string>>(files.sol);
  const settled: Settled = existsSync(sFile) ? read<Settled>(sFile) : {};

  const mcqs = paper.questions.filter((q) => q.format === "mcq");
  const { agreed, unticked, disputed } = tickSummary(paper.questions, blind, ticks);
  console.log(
    `${id}: ${mcqs.length} MCQ; a tick agrees on ${Object.keys(agreed).length}, ${Object.keys(unticked).length} unticked, ${disputed.length} disputed; ${Object.keys(settled).length} settled by hand`
  );
  for (const d of disputed) console.log(`  ${settled[d.ref] ? "settled" : "OPEN   "} ${d.ref}: blind ${d.blind ?? "-"}  tick ${d.tick ?? "-"}${settled[d.ref] ? ` -> ${settled[d.ref].answer ?? "none"}` : ""}`);
  const missing = paper.questions.filter((q) => !settled[q.ref] && !solutions[q.ref]).map((q) => q.ref);
  if (missing.length) console.log(`  no solution: ${missing.join(", ")}`);
  const extra = Object.keys(solutions).filter((r) => !paper.questions.some((q) => q.ref === r));
  if (extra.length) console.log(`  solutions for refs the paper does not have: ${extra.join(", ")}`);

  if (!apply) {
    console.log("[dry-run] pass --apply to write.");
    return;
  }
  const solved = applySolutions(paper, blind, ticks, solutions, settled);
  const expectMcq = PAPER_RULES[paper.subject].blocks.find((b) => b.section === "A")!.last;
  const issues = paperIssues(solved, subtopicCatalog(SUBJECTS[paper.subject]), "solved", { expectMcq });
  if (issues.length) {
    for (const i of issues.slice(0, 40)) console.log(`  - ${i}`);
    throw new Error(`${issues.length} solved-stage error(s); nothing written`);
  }
  writeFileSync(qFile, JSON.stringify(solved, null, 2) + "\n");
  console.log(`wrote ${qFile} (solved stage ok)`);
}

try {
  main();
} catch (e) {
  console.error((e as Error).message);
  process.exit(1);
}
