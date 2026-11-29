/**
 * The data sources behind V's board answers (lib/chat/boardAnswer.ts,
 * migration 0286). The question is read with the anon client, so only a PUBLIC
 * question ever gets one; the stored answers are service role only.
 *
 * Shared by the button's route (/api/chat/board-answer) and a typed ask
 * ("Give the topper answer") in /api/chat/typed, so both serve the same text.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { queryQuestionsByIds } from "@/lib/questions/query";
import { generateOnce } from "./anthropic";
import {
  boardAnswerEligible,
  boardAnswerPrompt,
  boardMarksOf,
  type BoardFacts,
  type ServeDeps,
  type StoredBoardAnswer,
} from "./boardAnswer";
import { loadPaperMarks } from "./questionToolsServer";
import { countAiAnswersToday } from "./settingsAdmin";
import { istDayStart, type ChatSettings } from "./settings";

/**
 * New board answers written a day, a cost guard of its own: each is about
 * $0.04 and written once per question, so 200 is ~$8 on the busiest day and
 * far above the ~25 explanations of written board questions a day (Nov 2026).
 * Days start at midnight IST, like V's daily AI cap.
 */
export const BOARD_ANSWERS_PER_DAY = 200;

/** The question and its printed marks. Null when it is not PUBLIC or not found. */
export async function loadBoardFacts(anon: SupabaseClient, id: string): Promise<BoardFacts | null> {
  const [rows, papers] = await Promise.all([
    queryQuestionsByIds(anon, [id]),
    loadPaperMarks(anon, id).catch((err) => {
      console.error("V board answer: marks read failed", err);
      return [];
    }),
  ]);
  const row = rows[0];
  if (!row) return null;
  return {
    id: row.id,
    text: row.text,
    context: row.context,
    solution: row.solution,
    hasFigure: Boolean(row.imageUrl),
    format: row.questionFormat ?? "mcq",
    kind: row.questionKind ?? null,
    examName: row.exam.name,
    subject: row.subject.name,
    chapter: row.chapter.name,
    marks: boardMarksOf(papers),
  };
}

async function readStored(admin: SupabaseClient, id: string): Promise<StoredBoardAnswer | null> {
  const { data, error } = await admin
    .from("question_board_answers")
    .select("answer, marks, solution_hash")
    .eq("question_id", id)
    .maybeSingle();
  if (error) {
    console.error("V board answer: stored read failed", error.message);
    return null;
  }
  const r = data as { answer: string; marks: number; solution_hash: string } | null;
  return r ? { answer: r.answer, marks: Number(r.marks), solutionHash: r.solution_hash } : null;
}

async function boardAnswersWrittenToday(admin: SupabaseClient): Promise<number | null> {
  const { count, error } = await admin
    .from("question_board_answers")
    .select("question_id", { count: "exact", head: true })
    .gte("created_at", istDayStart(new Date()).toISOString());
  if (error) {
    console.error("V board answer: today's count failed", error.message);
    return null;
  }
  return count ?? 0;
}

/**
 * May a new answer be written now: V's AI switched on, V's own daily cap not
 * reached, and this feature's own cap not reached. An unreadable count is
 * treated as the cap reached, as V's cap is: both are cost guards.
 */
async function canGenerate(admin: SupabaseClient, settings: ChatSettings): Promise<boolean> {
  if (!settings.aiEnabled) return false;
  const [chat, board] = await Promise.all([countAiAnswersToday(admin), boardAnswersWrittenToday(admin)]);
  if (chat === null || chat >= settings.aiAnswersPerDay) return false;
  return board !== null && board < BOARD_ANSWERS_PER_DAY;
}

export function boardAnswerDeps(anon: SupabaseClient, admin: SupabaseClient, settings: ChatSettings): ServeDeps {
  return {
    loadFacts: (id) => loadBoardFacts(anon, id),
    readStored: (id) => readStored(admin, id),
    canGenerate: () => canGenerate(admin, settings),
    generate: (f) => generateOnce(boardAnswerPrompt(f)),
    save: async (row) => {
      // A rewrite (the solution changed) replaces the old answer and restarts its day.
      const { error } = await admin.from("question_board_answers").upsert(
        {
          question_id: row.questionId,
          answer: row.answer,
          marks: row.marks,
          solution_hash: row.solutionHash,
          model: row.model.slice(0, 64),
          tokens_in: row.tokensIn,
          tokens_out: row.tokensOut,
          created_at: new Date().toISOString(),
        },
        { onConflict: "question_id" }
      );
      if (error) throw new Error(error.message);
    },
  };
}

/**
 * Whether the board-answer button goes under an explanation of this question:
 * a written past-paper question with printed marks on an English board.
 * Best effort: a failed read shows no button.
 */
export async function offersBoardAnswer(anon: SupabaseClient, id: string): Promise<boolean> {
  try {
    const f = await loadBoardFacts(anon, id);
    return f !== null && boardAnswerEligible(f);
  } catch (err) {
    console.error("V board answer: offer check failed", err);
    return false;
  }
}
