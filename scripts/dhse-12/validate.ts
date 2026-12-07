/**
 * Check one Kerala Plus Two (DHSE) paper (or --all). Read-only; exits 1 on any hard error.
 *
 *   npx tsx scripts/dhse-12/validate.ts 2024-524
 *   npx tsx scripts/dhse-12/validate.ts --all
 *
 * Hard errors: lib.paperIssues (the solved gate and the Malayalam print), the
 * printed 60 scores (lib.klManifest), and every blind/key disagreement not
 * settled by hand (lib.keyDisputes against data/<id>.settled.json).
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { DATA, DERIVED, PAPERS, SUBJECTS, subtopicCatalog } from "./config";
import { klManifest, paperIssues, keyDisputes, type AnswerFile, type KlPaper, type Settled } from "./lib";

const read = <T>(f: string): T => JSON.parse(readFileSync(f, "utf8")) as T;

/** Every hard error in paper <id>, with a one-line summary. Shared with commit.ts. */
export function checkPaper(id: string): { paper: KlPaper; summary: string; errors: string[] } {
  const file = join(DATA, `${id}.questions.json`);
  if (!existsSync(file)) throw new Error(`${file} not found`);
  const paper = read<KlPaper>(file);
  if (`${paper.year}-${paper.code}` !== id) throw new Error(`file says ${paper.year}-${paper.code}, expected ${id}`);
  if (!PAPERS[id]) throw new Error(`${id} is not in config.ts PAPERS`);
  if (PAPERS[id].subject !== paper.subject) throw new Error(`${id}: config says ${PAPERS[id].subject}, the file ${paper.subject}`);
  const errors = paperIssues(paper, subtopicCatalog(SUBJECTS[paper.subject]));
  const bFile = join(DERIVED, `${id}.blind.json`);
  const kFile = join(DERIVED, `${id}.key.json`);
  if (!existsSync(bFile)) errors.push(`${bFile} not found`);
  if (!existsSync(kFile)) errors.push(`${kFile} not found (read the DHSE key into it)`);
  if (existsSync(bFile)) {
    const sFile = join(DATA, `${id}.settled.json`);
    const settled = existsSync(sFile) ? read<Settled>(sFile) : {};
    const key = existsSync(kFile) ? read<AnswerFile>(kFile) : null;
    for (const d of keyDisputes(paper, read<AnswerFile>(bFile), key, settled)) errors.push(`unsettled: ${d}`);
    for (const [ref, s] of Object.entries(settled)) {
      const q = paper.questions.find((x) => x.ref === ref);
      if (!q) errors.push(`settled names ${ref}, which the paper does not have`);
      else if ((q.answer ?? null) !== s.answer) errors.push(`${ref}: settled says ${s.answer ?? "none"}, the paper stores ${q.answer ?? "none"}`);
    }
  }
  let marks = "";
  try {
    const r = klManifest(paper);
    if (!r.ok) errors.push(r.reason);
    else marks = `${r.manifest.totalMarks} scores`;
  } catch (e) {
    errors.push((e as Error).message);
  }
  const mcq = paper.questions.filter((q) => q.format === "mcq").length;
  const ml = paper.questions.filter((q) => q.ml).length;
  const summary = `${id} (${paper.subject}): ${paper.questions.length} rows, ${mcq} mcq, ${ml} Malayalam; ${marks}; grace ${paper.questions.filter((q) => q.grace).map((q) => q.ref).join(", ") || "none"}`;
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
