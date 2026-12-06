/**
 * Key a transcribed Karnataka II PUC paper from KSEAB's scheme, checked against
 * a blind pass, and write in the solutions.
 *
 *   npx tsx scripts/kseab-puc/solve-merge.ts 2026-33-EX2           # report agreement + disputes
 *   npx tsx scripts/kseab-puc/solve-merge.ts 2026-33-EX2 --apply   # write answers + solutions
 *
 * Reads  data/<id>.questions.json      the transcription (no answers)
 *        derived/<id>.blind.json       {answers}: MCQ letters worked out BEFORE the scheme was opened
 *        derived/<id>.key.json         {answers}: the scheme's letters, as printed
 *        derived/<id>.second.json      {answers}: a SECOND blind pass, in place of key.json
 *                                      for a paper KSEAB posted no scheme for (config NO_SCHEME)
 *        derived/<id>.solutions.json   {ref: solution}: every row, in our own words
 *        data/<id>.settled.json        (optional) disagreements settled by hand
 *
 * --apply refuses while any blind/key disagreement is unsettled, then writes the
 * solved paper back and runs the solved-stage gate on it.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { DATA, DERIVED, SUBJECTS, hasScheme, subtopicCatalog } from "./config";
import { applySolutions, keySummary, paperIssues, type KaPaper, type Label, type Settled } from "./lib";

const read = <T>(f: string): T => JSON.parse(readFileSync(f, "utf8")) as T;

function main() {
  const id = process.argv[2];
  if (!id || id.startsWith("--")) throw new Error("usage: solve-merge.ts <paperId> [--apply]");
  const apply = process.argv.includes("--apply");
  const qFile = join(DATA, `${id}.questions.json`);
  const scheme = hasScheme(id);
  const against = scheme ? "the board" : "the second blind pass";
  const files = { blind: join(DERIVED, `${id}.blind.json`), key: join(DERIVED, `${id}.${scheme ? "key" : "second"}.json`), sol: join(DERIVED, `${id}.solutions.json`) };
  for (const f of [qFile, ...Object.values(files)]) if (!existsSync(f)) throw new Error(`${f} not found`);
  const sFile = join(DATA, `${id}.settled.json`);

  const paper = read<KaPaper>(qFile);
  if (paper.questions.some((q) => q.answer || q.solution)) throw new Error(`${id} is already solved; edit by hand`);
  const blind = read<{ answers: Record<string, Label> }>(files.blind).answers;
  const key = read<{ answers: Record<string, Label> }>(files.key).answers;
  const solutions = read<Record<string, string>>(files.sol);
  const settled: Settled = existsSync(sFile) ? read<Settled>(sFile) : {};

  const mcqs = paper.questions.filter((q) => q.format === "mcq");
  const { agreed, disputed } = keySummary(paper.questions, blind, key);
  console.log(`${id}: ${mcqs.length} MCQ, blind pass agrees with ${against} on ${Object.keys(agreed).length}, disagrees on ${disputed.length}; ${Object.keys(settled).length} settled by hand`);
  for (const d of disputed) console.log(`  ${settled[d.ref] ? "settled" : "OPEN   "} ${d.ref}: blind ${d.blind ?? "-"}  ${scheme ? "key" : "second"} ${d.key ?? "-"}${settled[d.ref] ? ` -> ${settled[d.ref].answer}` : ""}`);
  const missing = paper.questions.filter((q) => !settled[q.ref] && !solutions[q.ref]).map((q) => q.ref);
  if (missing.length) console.log(`  no solution: ${missing.join(", ")}`);
  const extra = Object.keys(solutions).filter((r) => !paper.questions.some((q) => q.ref === r));
  if (extra.length) console.log(`  solutions for refs the paper does not have: ${extra.join(", ")}`);

  if (!apply) {
    console.log("[dry-run] pass --apply to write.");
    return;
  }
  const solved = applySolutions(paper, blind, key, solutions, settled);
  const issues = paperIssues(solved, subtopicCatalog(SUBJECTS[paper.subject]), "solved");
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
