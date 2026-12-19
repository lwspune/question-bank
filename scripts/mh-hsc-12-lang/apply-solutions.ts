/**
 * Write the solutions edited in data/<id>.questions.json to the bank (a row
 * settled against the textbook, a corrected answer). Only the solution column
 * changes: the content hash is stem + context, so every row keeps its id, and
 * visibility is left to flip-public.ts.
 *
 *   npx tsx scripts/mh-hsc-12-lang/apply-solutions.ts <paperId>          # dry run
 *   npx tsx scripts/mh-hsc-12-lang/apply-solutions.ts <paperId> --apply  # write
 *
 * Runs the same answer gates as merge.ts first and writes nothing on a failure.
 * Production keys as for commit.ts.
 */
import { join } from "node:path";
import { readFileSync } from "node:fs";
import { createClient } from "@supabase/supabase-js";
import { EXAM_ID, languageGateRows, questionsJsonPath, requirePaper } from "./config";
import { answerStyleIssues, languageIssues, type PaperQuestion } from "../mh-ssc-10/lib";
import { solutionUpdates } from "./solutions";

async function main() {
  const paper = requirePaper(process.argv[2]);
  const apply = process.argv.includes("--apply");
  const questions: PaperQuestion[] = JSON.parse(readFileSync(questionsJsonPath(paper.id), "utf8"));

  const style = questions.filter((q) => q.solution).flatMap(answerStyleIssues);
  const language = paper.language ? languageGateRows(questions).flatMap((q) => languageIssues(q)) : [];
  for (const f of style) console.error(`  ${f.ref}: ${f.reason}${f.quote ? `  [${f.quote}]` : ""}`);
  for (const f of language) console.error(`  ${f.ref}: ${f.field} is mostly Latin letters (Devanagari ${Math.round(f.share * 100)}%)`);
  if (style.length || language.length) throw new Error(`${style.length + language.length} gate failure(s); nothing written`);

  require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });
  const client = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
  const { data: rows, error } = await client
    .from("questions")
    .select("id, question_number, solution")
    .eq("exam_id", EXAM_ID)
    .eq("source_file", paper.sourceFile);
  if (error) throw new Error(`read failed: ${error.message}`);

  const { updates, notInBank } = solutionUpdates(questions, rows ?? []);
  console.log(`${paper.id}: ${updates.length} solution(s) differ from the bank.`);
  for (const u of updates) console.log(`  ${u.ref}`);
  if (notInBank.length) console.log(`  not stored under this paper (repeats of an earlier sitting): ${notInBank.join(", ")}`);
  if (!apply) return console.log("[dry-run] pass --apply to write them.");
  for (const u of updates) {
    const { error: uErr } = await client.from("questions").update({ solution: u.solution }).eq("id", u.id);
    if (uErr) throw new Error(`${u.ref}: update failed: ${uErr.message}`);
  }
  console.log(`wrote ${updates.length} solution(s).`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
