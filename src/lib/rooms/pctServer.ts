/**
 * The read behind "n% students got this right" on a circle question
 * (lib/rooms/pctLine, 2026-11-30): question_answer_tally (0304) pools every
 * answer to a question, wherever it was given (circles, mocks, the bank,
 * /board, drill, V, the daily quiz, classroom tests). Service role (the rooms
 * routes' client and the cron); what leaves here is a share about a QUESTION,
 * never a person (the C4 rule, ENGAGEMENT_SPEC.md).
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { roomPct, roomPctLine, type AnswerTally } from "./pctLine";

/** The ids go into one SQL array per call; the result is one row per question, so 200 stays far under the 1,000-row cap. */
const CHUNK = 200;

/** Every answer per question; absent = none anywhere. */
export async function answerTally(db: SupabaseClient, ids: readonly string[]): Promise<Map<string, AnswerTally>> {
  const out = new Map<string, AnswerTally>();
  const unique = [...new Set(ids)];
  for (let i = 0; i < unique.length; i += CHUNK) {
    const { data, error } = await db.rpc("question_answer_tally", { p_question_ids: unique.slice(i, i + CHUNK) });
    if (error) throw new Error(`rooms answer tally: ${error.message}`);
    for (const r of (data ?? []) as { question_id: string; answered: number; correct: number }[]) {
      out.set(r.question_id, { answered: r.answered, correct: r.correct });
    }
  }
  return out;
}

/** The line for each question with enough answers. Best-effort: a failed read shows no line. */
export async function loadRoomPctLines(db: SupabaseClient, ids: readonly string[]): Promise<Map<string, string>> {
  const out = new Map<string, string>();
  if (ids.length === 0) return out;
  try {
    for (const [id, tally] of await answerTally(db, ids)) {
      const p = roomPct(tally);
      if (p) out.set(id, roomPctLine(p));
    }
  } catch (err) {
    console.error("[rooms] pct line read failed", err);
  }
  return out;
}
