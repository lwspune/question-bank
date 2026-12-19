/**
 * Merge a paper's per-section files (data/<id>.t<N>.json, in section order) into
 * data/<id>.questions.json, the file commit.ts reads. Refuses, and writes
 * nothing, on a repeated ref, a model answer that breaks the board-answer
 * format, or (a Hindi or Marathi paper) a field that is mostly Latin letters.
 *
 *   npx tsx scripts/mh-hsc-12-lang/merge.ts <paperId>
 */
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { DATA, questionsJsonPath, requirePaper, languageGateRows } from "./config";
import { answerStyleIssues, languageIssues, mergeGateRows, type PaperQuestion } from "../mh-ssc-10/lib";

function main() {
  const paper = requirePaper(process.argv[2]);
  const files = readdirSync(DATA)
    .filter((f) => new RegExp(`^${paper.id}\\.t\\d+\\.json$`).test(f))
    .sort((a, b) => Number(/\.t(\d+)\./.exec(a)![1]) - Number(/\.t(\d+)\./.exec(b)![1]));
  if (!files.length) throw new Error(`no ${paper.id}.t<N>.json files in data/`);

  const all: PaperQuestion[] = [];
  const seen = new Set<string>();
  for (const f of files) {
    const part: PaperQuestion[] = JSON.parse(readFileSync(join(DATA, f), "utf8"));
    for (const q of part) {
      if (seen.has(q.ref)) throw new Error(`duplicate ref "${q.ref}" (in ${f})`);
      seen.add(q.ref);
      all.push(q);
    }
    console.log(`  ${f.padEnd(26)} ${part.length} rows`);
  }

  const style = mergeGateRows(paper, all).flatMap(answerStyleIssues);
  const language = paper.language ? languageGateRows(all).flatMap((q) => languageIssues(q)) : [];
  for (const f of style) console.error(`  ${f.ref}: ${f.reason}${f.quote ? `  [${f.quote}]` : ""}`);
  for (const f of language) console.error(`  ${f.ref}: ${f.field} is mostly Latin letters (Devanagari ${Math.round(f.share * 100)}%)`);
  if (style.length || language.length) throw new Error(`${style.length + language.length} gate failure(s); nothing written`);

  writeFileSync(questionsJsonPath(paper.id), JSON.stringify(all, null, 2) + "\n", "utf8");
  const unanswered = all.filter((q) => !q.solution).map((q) => q.ref);
  console.log(`\nmerged ${all.length} rows → ${paper.id}.questions.json`);
  console.log(unanswered.length ? `without an answer (${unanswered.length}): ${unanswered.join(", ")}` : "every row has an answer");
}

main();
