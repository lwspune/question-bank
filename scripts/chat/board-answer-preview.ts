/**
 * Preview V's board answers (lib/chat/boardAnswer.ts, migration 0286) for real
 * questions, written exactly as the button would write them, and STORE NOTHING.
 *
 *   npm run v:board-preview -- <questionId> [<questionId> ...]
 *   npm run v:board-preview -- --sample=5      # 5 random eligible questions, one per board exam
 *
 * WHY. Nobody reviews a board answer before it is stored and served to every
 * later student (owner, 2026-11-24), so a change to the prompt or the model is
 * checked here, on real questions, before it ships. Each call costs about $0.04.
 *
 * Reads PUBLIC questions with the anon key and calls the model; writes nothing,
 * so it needs NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY and
 * ANTHROPIC_API_KEY, no service role. Prints the stored solution's length beside
 * the answer's, and every line the answer dropped from it is the point.
 */
import { join } from "node:path";
require("dotenv").config({ path: join(process.cwd(), ".env.local") });

import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { boardAnswerEligible, boardAnswerPrompt, cleanBoardAnswer } from "@/lib/chat/boardAnswer";
import { loadBoardFacts } from "@/lib/chat/boardAnswerServer";
import { generateOnce } from "@/lib/chat/anthropic";

const SAMPLE_EXAMS = ["Maharashtra HSC Class 12", "CBSE Class 12", "CBSE Class 10", "Maharashtra State Board Class 10"];

async function sampleIds(anon: SupabaseClient, n: number): Promise<string[]> {
  const out: string[] = [];
  for (const exam of SAMPLE_EXAMS) {
    const { data: e } = await anon.from("exams").select("id").eq("name", exam).maybeSingle();
    if (!e) continue;
    // Questions a published paper prints with their own marks.
    const { data } = await anon
      .from("board_paper_items")
      .select("question_id, marks, paper:board_papers!inner(published), q:questions!inner(exam_id, question_format, question_kind)")
      .eq("paper.published", true)
      .eq("q.exam_id", (e as { id: string }).id)
      .eq("q.question_format", "subjective")
      .eq("q.question_kind", "pyq")
      .not("marks", "is", null)
      .limit(200);
    const rows = (data ?? []) as { question_id: string }[];
    for (let i = 0; i < Math.ceil(n / SAMPLE_EXAMS.length) && rows.length > 0; i++) {
      out.push(rows.splice(Math.floor(Math.random() * rows.length), 1)[0].question_id);
    }
  }
  return out.slice(0, n);
}

async function main() {
  const anon: SupabaseClient = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    auth: { persistSession: false },
  });
  const args = process.argv.slice(2);
  const sample = args.find((a) => a.startsWith("--sample="));
  const ids = sample ? await sampleIds(anon, Number(sample.split("=")[1]) || 5) : args.filter((a) => !a.startsWith("--"));
  if (ids.length === 0) throw new Error("Give question ids, or --sample=N");

  for (const id of ids) {
    const f = await loadBoardFacts(anon, id);
    console.log(`\n=== ${id}`);
    if (!f) {
      console.log("not found (or not PUBLIC)");
      continue;
    }
    console.log(`${f.examName} · ${f.subject} · ${f.chapter} · ${f.marks ?? "no"} marks`);
    if (!boardAnswerEligible(f)) {
      console.log("not eligible (format, kind, marks, exam language or no solution)");
      continue;
    }
    const gen = await generateOnce(boardAnswerPrompt(f));
    if (!gen.ok) {
      console.log(`FAILED: ${gen.error}`);
      continue;
    }
    const answer = cleanBoardAnswer(gen.text);
    console.log(`model ${gen.model} · ${gen.tokensIn} in / ${gen.tokensOut} out · solution ${f.solution!.length} chars → answer ${answer?.length ?? "UNUSABLE"} chars`);
    console.log(`--- question\n${f.text}`);
    console.log(`--- board answer\n${answer ?? gen.text}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
