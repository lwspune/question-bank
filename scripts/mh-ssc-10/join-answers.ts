/**
 * Fold a second lane's answers into a merged paper (MARATHI_LANGUAGE_BRIEF.md,
 * Lane 2): every data/<id>.a<N>.solutions.json ({ ref, solution }[]) is joined
 * into data/<id>.questions.json by ref, through the same gates merge.ts applies
 * (board-answer format; Marathi-only for a `language: "mr"` paper). Refuses and
 * writes nothing on a stray, repeated or empty answer, or a gate failure; lists
 * questions still without an answer.
 *
 *   npx tsx scripts/mh-ssc-10/join-answers.ts <paperId>
 */
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { DATA, questionsJsonPath, requirePaper } from "./config";
import { answerStyleIssues, joinAnswers, languageIssues, type PaperQuestion, type RefAnswer } from "./lib";

function main() {
  const id = process.argv[2];
  const paper = requirePaper(id);
  const files = readdirSync(DATA)
    .filter((f) => new RegExp(`^${id}\\.a\\d+\\.solutions\\.json$`).test(f))
    .sort();
  if (!files.length) throw new Error(`no ${id}.a<N>.solutions.json files in data/`);

  const answers: RefAnswer[] = files.flatMap((f) => JSON.parse(readFileSync(join(DATA, f), "utf8")) as RefAnswer[]);
  const before: PaperQuestion[] = JSON.parse(readFileSync(questionsJsonPath(id), "utf8"));
  const { questions, missing } = joinAnswers(before, answers);

  const answered = questions.filter((q) => q.solution);
  const style = paper.answerStyle === "board" ? answered.flatMap(answerStyleIssues) : [];
  const lang = paper.language === "mr" || paper.language === "hi" ? paper.language : null;
  const language = lang ? questions.flatMap((q) => languageIssues(q, lang)) : [];
  for (const f of style) console.error(`  ${f.ref}: ${f.reason}${f.quote ? `  [${f.quote}]` : ""}`);
  for (const f of language) console.error(`  ${f.ref}: ${f.field} is mostly Latin letters (Devanagari ${Math.round(f.share * 100)}%)`);
  if (style.length || language.length) throw new Error(`${style.length + language.length} gate failure(s); nothing written`);

  writeFileSync(questionsJsonPath(id), JSON.stringify(questions, null, 2), "utf8");
  console.log(`joined ${answers.length} answers from ${files.length} file(s) into ${id}.questions.json`);
  console.log(missing.length ? `still without an answer (${missing.length}): ${missing.join(", ")}` : "every question has an answer");
}

main();
