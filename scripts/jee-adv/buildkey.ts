/**
 * The final key of one paper, from its answer cells in printed order.
 *
 *   npx tsx scripts/jee-adv/buildkey.ts 2026-p1 <cells.json>
 *
 * <cells.json> is the list of "Answer" cells read off the institute's solutions booklet (2025,
 * 2026: the answer printed under each question) or its key table, one per question in paper
 * order (the first subject's Q1 first). Each cell is read by parseAnswerCell as the type its
 * printed slot takes, so a cell that does not fit its slot stops the run. Writes
 * data/<paper>.key.json.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { jeeAdvSlot } from "../../src/lib/mocks/blueprints";
import type { KeyEntry } from "../uceed/lib";
import { DATA } from "./config";
import { jadvSitting, parseAnswerCell } from "./lib";

const [paper, file] = process.argv.slice(2);
if (!paper || !file) throw new Error("usage: buildkey.ts <year>-p<n> <cells.json>");
const sitting = jadvSitting(paper);
const cells: string[] = JSON.parse(readFileSync(file, "utf8"));
const answers: KeyEntry[] = cells.map((cell, i) => {
  const slot = jeeAdvSlot(paper, i + 1);
  if (!slot) throw new Error(`cell ${i + 1} ("${cell}"): the paper has only ${i} questions`);
  try {
    return { n: i + 1, ...parseAnswerCell(slot.kind, cell) } as KeyEntry;
  } catch (e) {
    throw new Error(`${slot.subject} Q${slot.printed} (${slot.kind}): ${(e as Error).message}`);
  }
});
if (!jeeAdvSlot(paper, cells.length) || jeeAdvSlot(paper, cells.length + 1)) {
  throw new Error(`${cells.length} cells, but the paper's layout has a different number of questions`);
}
writeFileSync(join(DATA, `${paper}.key.json`), JSON.stringify({ year: sitting.year, answers }, null, 2) + "\n");
const odd = answers.filter((a) => "also" in a || "printed" in a || ("sets" in a && a.sets.length > 1));
console.log(`${sitting.sourceFile}: ${answers.length} answers; more than one accepted: ${odd.map((a) => `Q${a.n}`).join(", ") || "none"}`);
