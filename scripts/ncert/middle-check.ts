/**
 * Check one Class 6 to 9 chapter draft: everything that must hold before commit.
 *
 *   npx tsx scripts/ncert/middle-check.ts <chapterId>             # exit 1 on any problem
 *   npx tsx scripts/ncert/middle-check.ts <chapterId> --anchors   # headings an answer may cite
 *   npx tsx scripts/ncert/middle-check.ts <chapterId> --blind     # stems only, for the second solver
 *
 * Read-only on the database. Writes data/<id>.questions.json (the merged draft)
 * and out/<id>-figs/*.png (the drawn figures, to look at).
 */
import { existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { groundingViolations, type GroundedRow } from "./scienceLib";
import { figureTableAnchors, headingAnchors, parseSocialCitations } from "./socialLib";
import { chapterLines } from "./socialPdf";
import { assignSections, buildRecords, latexImbalances, type SBQuestion } from "./lib";
import { DATA, OUT, questionsJsonPath, requireChapter } from "./config";
import { sectionsFor } from "./sections";
import { draftProblems, type Figure } from "./middle";
import { renderSvg } from "./render-svg";
import { hasMethodNote } from "../../src/lib/questions/methodNotes";

const read = <T>(f: string): T => JSON.parse(readFileSync(f, "utf8")) as T;

async function main() {
  const id = process.argv[2];
  const ch = requireChapter(id);

  const anchors = () => {
    const { body, lines } = chapterLines(ch.pdf);
    return [...headingAnchors(lines, body), ...figureTableAnchors(lines.map((l) => l.text).join("\n"), ch.chapterNo!)];
  };
  if (process.argv.includes("--anchors")) {
    for (const a of anchors()) console.log(`§ ${a}`);
    return;
  }

  const rows = read<(SBQuestion & GroundedRow)[]>(join(DATA, `${id}.exercise.json`));
  if (process.argv.includes("--blind")) {
    mkdirSync(join(OUT, "blind"), { recursive: true });
    const f = join(OUT, "blind", `${id}.stems.json`);
    writeFileSync(f, JSON.stringify(rows.map((r) => ({ ref: r.ref, context: r.context, stem: r.stem, options: r.options })), null, 1));
    console.log(f);
    return;
  }

  const figFile = join(DATA, `${id}.fig.json`);
  const figures = existsSync(figFile) ? read<Figure[]>(figFile) : [];
  const problems = draftProblems(rows, figures);
  for (const r of rows) if (hasMethodNote(r.solution)) problems.push(`${r.ref}: a method note in the solution`);

  const { rows: built, flags } = buildRecords(ch, rows);
  for (const f of flags) problems.push(`${f.ref}: ${f.reason}`);
  problems.push(...latexImbalances(built));
  const seen = new Map<string, string>();
  for (const b of built) {
    const other = seen.get(b.contentHash);
    if (other) problems.push(`${b.questionNumber}: same text as ${other} (give each its own context)`);
    seen.set(b.contentHash, b.questionNumber!);
  }
  const s = assignSections(rows, sectionsFor(id));
  for (const r of s.unmatched) problems.push(`${r}: no section`);
  for (const m of s.mismatches) problems.push(`${m.ref}: ${m.reason}`);
  for (const e of s.emptySpecs) problems.push(`section with no question: ${e}`);
  for (const t of ch.subtopics) if (!rows.some((r) => r.subtopic === t)) problems.push(`subtopic with no question: ${t}`);

  if (ch.subjectName !== "Mathematics") {
    for (const v of groundingViolations(rows, anchors(), parseSocialCitations)) problems.push(`${v.ref}: ${v.reason}`);
  }
  for (const f of new Set(figures.map((x) => x.file))) {
    try {
      await renderSvg(join(DATA, f), join(OUT, `${id}-figs`));
    } catch (e) {
      problems.push(`${f}: ${(e as Error).message}`);
    }
  }

  writeFileSync(questionsJsonPath(id), JSON.stringify(rows, null, 2), "utf8");
  const mcq = rows.filter((r) => r.format !== "subjective").length;
  console.log(`${id} ${ch.chapterName}: ${rows.length} q (${mcq} mcq), ${figures.length} with a figure, ${ch.subtopics.length} topics`);
  for (const p of problems) console.log(`  ✗ ${p}`);
  console.log(problems.length ? `FAIL: ${problems.length} problem(s)` : "CHECK OK");
  if (problems.length) process.exitCode = 1;
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
