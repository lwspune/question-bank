/**
 * Fold answers written as a separate pass (data/<id>.a<N>.solutions.json, each a
 * { ref, solution }[]) into data/<id>.questions.json by ref, through the same
 * gates as merge.ts. Refuses, and writes nothing, on a stray, repeated or empty
 * answer or a gate failure; lists the rows still without one.
 *
 *   npx tsx scripts/mh-hsc-12-lang/join-answers.ts <paperId>
 */
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { DATA, questionsJsonPath, requirePaper, languageGateRows } from "./config";
import { answerStyleIssues, joinAnswers, languageIssues, type PaperQuestion, type RefAnswer } from "../mh-ssc-10/lib";

function main() {
  const paper = requirePaper(process.argv[2]);
  const files = readdirSync(DATA).filter((f) => new RegExp(`^${paper.id}\\.a\\d+\\.solutions\\.json$`).test(f)).sort();
  if (!files.length) throw new Error(`no ${paper.id}.a<N>.solutions.json files in data/`);

  const answers: RefAnswer[] = files.flatMap((f) => JSON.parse(readFileSync(join(DATA, f), "utf8")) as RefAnswer[]);
  const before: PaperQuestion[] = JSON.parse(readFileSync(questionsJsonPath(paper.id), "utf8"));
  const { questions, missing } = joinAnswers(before, answers);

  const style = questions.filter((q) => q.solution).flatMap(answerStyleIssues);
  const language = paper.language ? languageGateRows(questions).flatMap((q) => languageIssues(q)) : [];
  for (const f of style) console.error(`  ${f.ref}: ${f.reason}${f.quote ? `  [${f.quote}]` : ""}`);
  for (const f of language) console.error(`  ${f.ref}: ${f.field} is mostly Latin letters (Devanagari ${Math.round(f.share * 100)}%)`);
  if (style.length || language.length) throw new Error(`${style.length + language.length} gate failure(s); nothing written`);

  writeFileSync(questionsJsonPath(paper.id), JSON.stringify(questions, null, 2) + "\n", "utf8");
  console.log(`joined ${answers.length} answers from ${files.length} file(s)`);
  console.log(missing.length ? `still without an answer (${missing.length}): ${missing.join(", ")}` : "every row has an answer");
}

main();
