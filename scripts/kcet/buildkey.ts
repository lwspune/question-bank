/**
 * The final key of one KCET subject paper, from KEA's key column for the paper's version.
 *
 *   npx tsx scripts/kcet/buildkey.ts 2026-physics <cells.json>
 *
 * <cells.json> lists KEA's 60 cells for the version (config.ts VERSION) in question order, as
 * KEA prints them ("3", "23", "G", "EX", ...), each read by keaCell. A cell KEA graced or left out
 * of the marks has no answer of KEA's, so it is keyed with the answer the solution works out
 * (data/<paper>.questions.json must exist) and kept as `printed`, which planKcetPaper turns into
 * the notice. Writes data/<paper>.key.json.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import type { KeyEntry, UceedPaper } from "../uceed/lib";
import { DATA } from "./config";
import { keaCell, kcetSitting } from "./lib";

const [paper, file] = process.argv.slice(2);
if (!paper || !file) throw new Error("usage: buildkey.ts <year>-<subject> <cells.json>");
const sitting = kcetSitting(paper);
const cells: string[] = JSON.parse(readFileSync(file, "utf8"));
if (cells.length !== 60) throw new Error(`${cells.length} cells, a KCET paper has 60`);
const transcription: UceedPaper = JSON.parse(readFileSync(join(DATA, `${paper}.questions.json`), "utf8"));
const worked = (n: number): string => {
  const sol = transcription.questions.find((q) => q.n === n)?.solution ?? "";
  const m = [...sol.matchAll(/\*\*Answer:\s*\(?([A-D])\)?\s*\*\*/g)].pop();
  if (!m) throw new Error(`Q${n}: KEA graced it, and the solution has no **Answer: (X)** to key it with`);
  return m[1];
};
const answers: KeyEntry[] = cells.map((cell, i) => {
  const n = i + 1;
  const c = keaCell(cell);
  return "grace" in c ? { n, type: "MCQ", value: worked(n), printed: cell.trim() } : { n, ...c };
});
writeFileSync(join(DATA, `${paper}.key.json`), JSON.stringify({ year: sitting.year, answers }, null, 2) + "\n");
const odd = answers.filter((a) => "printed" in a);
console.log(`${sitting.sourceFile}: 60 answers; not a single KEA answer: ${odd.map((a) => `Q${a.n} (${a.printed})`).join(", ") || "none"}`);
