/**
 * Check a transcription before it is solved. Prints no answer, so it is safe at
 * any time.
 *
 *   npx tsx scripts/cuet/validate.ts <paper-id>      e.g. 2026-physics
 *
 * cuetPaperIssues (shape, taxonomy, id order, Hindi), then against NTA's key:
 * every question id is in it, all under ONE sitting, and the option ids the key
 * lists for a question are among that row's printed option ids.
 */
import { hasHindi, paperById, rowsIn } from "./config";
import { loadPaper, paperKey } from "./io";
import { cuetPaperIssues, keySectionFor } from "./lib";
import { taxonomyFor } from "./taxonomy";

const id = process.argv[2];
if (!id) throw new Error("usage: validate.ts <paper-id>");
const p = paperById(id);
const paper = loadPaper(p);
if (!paper) throw new Error(`${id}: no transcription (scripts/cuet/data/${id}.questions.json)`);
const { key, sitting, omr, keyByNumber } = paperKey(p);
const issues = cuetPaperIssues(paper, { taxonomy: taxonomyFor(p.subject), hindi: hasHindi(p), count: rowsIn(p), omr, keyByNumber });
issues.push(...keySectionFor(key, paper.rows).issues);
const sittings = new Set(paper.rows.map((r) => JSON.stringify(sitting(r.qid) ?? null)));
if (sittings.size !== 1) issues.push(`${id}: ids span ${sittings.size} sittings: ${[...sittings].join(" ")}`);
console.log(`${id}: ${paper.rows.length} rows, sitting ${[...sittings][0]}, ${issues.length ? `${issues.length} issue(s)` : "ok"}`);
if (issues.length) {
  console.error(issues.join("\n"));
  process.exit(1);
}
