/**
 * Print a year's paper (fixes applied) for proofreading and solving, no answers.
 *   npx tsx scripts/ailet/dump.ts <year> [from] [to]
 */
import { loadPaper } from "./io";

const [year, from = 1, to = 999] = process.argv.slice(2).map(Number);
const paper = loadPaper(year);
const shown = new Set<string>();
for (const r of paper.rows) {
  const n = Number(r.ref);
  if (n < from || n > to) continue;
  if (r.passage && !shown.has(r.passage)) {
    const p = paper.passages.find((x) => x.id === r.passage)!;
    console.log(`\n=== ${p.id} (Q${p.refs[0]}-${p.refs[1]}, p${p.page})\n${p.text}`);
    shown.add(r.passage);
  }
  console.log(`\nQ${r.ref} [${r.section.split(" ")[0]} p${r.page}] ${r.text}`);
  r.options.forEach((o, i) => console.log(`  ${"ABCD"[i]}) ${o}`));
}
