/**
 * Read-only check of one paper's transcription while it is being written:
 *   npx tsx scripts/inst/check.ts isi/2017-uga [--file=<a draft outside data/>]
 * Parses the blocks, renders every maths zone through KaTeX, lists chapters, and (when a key or
 * second pass exists) runs the planner. Writes nothing.
 */
import { existsSync, readFileSync } from "node:fs";
import katex from "katex";
import { parseLatex } from "../../src/components/math/parseLatex";
import { CHAPTERS, EXAMS, dataFile, paperCfg, subjectOf } from "./config";
import { answerFromSolution, numericFromSolution, parseBlocks, planPaper } from "./lib";

function katexIssues(where: string, s: string): string[] {
  const out: string[] = [];
  for (const seg of parseLatex(s)) {
    if (seg.type === "text") continue;
    try {
      katex.renderToString(seg.content, { throwOnError: true, strict: false });
    } catch (e) {
      out.push(`${where}: KaTeX: ${seg.content.slice(0, 60)} :: ${String((e as Error).message).slice(0, 80)}`);
    }
  }
  return out;
}

const id = process.argv[2];
const p = paperCfg(id);
const draft = process.argv.find((a) => a.startsWith("--file="))?.slice(7);
const parsed = parseBlocks(readFileSync(draft ?? dataFile(p, "blocks.txt"), "utf8"));
const issues = [...parsed.issues];
for (const q of parsed.questions) {
  issues.push(...katexIssues(`Q${q.n} text`, q.text), ...katexIssues(`Q${q.n} solution`, q.solution));
  for (const o of q.options) issues.push(...katexIssues(`Q${q.n} ${o.label}`, o.text));
}
for (const [k, v] of Object.entries(parsed.contexts)) issues.push(...katexIssues(`context ${k}`, v));
const read = (ext: string) => (existsSync(dataFile(p, ext)) ? JSON.parse(readFileSync(dataFile(p, ext), "utf8")) : undefined);
const key = read("key.json");
const pass2 = read("pass2.json");
const adjudications = read("adjudication.json");
if (key || pass2 || parsed.questions.every((q) => q.type === "SUBJ")) {
  const plan = planPaper({ authority: EXAMS[p.exam].authority, subjectOf: subjectOf(p), chapters: CHAPTERS }, parsed, { key, pass2, adjudications });
  issues.push(...plan.issues.filter((i) => !issues.includes(i)));
  console.log(`planned ${plan.rows.length} rows`);
}
console.log(`${id}: ${parsed.questions.length} questions, numbers ${parsed.questions.map((q) => q.n).join(",")}`);
const answers = parsed.questions.filter((q) => q.type !== "SUBJ").map((q) => `${q.n}:${q.type === "NUM" ? numericFromSolution(q.solution) : answerFromSolution(q.solution)}`);
if (answers.length) console.log(`answers ${answers.join(" ")}`);
for (const q of parsed.questions) {
  const allowed = CHAPTERS[subjectOf(p)(q.n)];
  const i = `Q${q.n}: chapter "${q.chapter}" is not in the ${subjectOf(p)(q.n)} catalog`;
  if (allowed && !allowed.includes(q.chapter) && !issues.includes(i)) issues.push(i);
}
const ch = new Map<string, number>();
for (const q of parsed.questions) ch.set(`${q.chapter} / ${q.subtopic}`, (ch.get(`${q.chapter} / ${q.subtopic}`) ?? 0) + 1);
console.log(`difficulty E${parsed.questions.filter((q) => q.difficulty === "Easy").length} M${parsed.questions.filter((q) => q.difficulty === "Moderate").length} H${parsed.questions.filter((q) => q.difficulty === "Hard").length}`);
if (process.argv.includes("--chapters")) for (const [k, v] of [...ch].sort()) console.log(`  ${v} ${k}`);
console.log(issues.length ? `ISSUES ${issues.length}:\n  ${issues.join("\n  ")}` : "no issues");
