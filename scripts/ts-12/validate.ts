/**
 * Check one Telangana Board Class 12 paper (or --all). Read-only; exits 1 on any hard error.
 *
 *   npx tsx scripts/ts-12/validate.ts 2025-0219
 *   npx tsx scripts/ts-12/validate.ts --all
 *
 * Hard errors: lib.paperIssues (marks per section, printed order and row count,
 * catalog, text checks) and the printed maximum (lib.tsManifest).
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { DATA, KINDS, PAPERS, subtopicCatalog } from "./config";
import { tsManifest, paperIssues, type TsPaper } from "./lib";

/** Every hard error in paper <id>, with a one-line summary. Shared with commit.ts. */
export function checkPaper(id: string): { paper: TsPaper; summary: string; errors: string[] } {
  const file = join(DATA, `${id}.questions.json`);
  if (!existsSync(file)) throw new Error(`${file} not found`);
  const paper = JSON.parse(readFileSync(file, "utf8")) as TsPaper;
  if (`${paper.year}-${paper.paper}` !== id) throw new Error(`file says ${paper.year}-${paper.paper}, expected ${id}`);
  const errors = KINDS[paper.kind] ? paperIssues(paper, subtopicCatalog(KINDS[paper.kind].subjectName)) : [`unknown kind "${paper.kind}"`];
  if (PAPERS[id]?.kind !== paper.kind) errors.push(`config PAPERS says ${PAPERS[id]?.kind ?? "nothing"} for ${id}, the file says ${paper.kind}`);
  let marks = "";
  try {
    const r = tsManifest(paper);
    if (!r.ok) errors.push(r.reason);
    else marks = `${r.manifest.totalMarks} marks`;
  } catch (e) {
    errors.push((e as Error).message);
  }
  const summary = `${id} (${paper.kind}): ${paper.questions.length} rows; ${marks}`;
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
