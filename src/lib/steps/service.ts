/**
 * Step by step's database reads and writes (migration 0374), service role.
 * Routes: GET /api/steps/[questionId] and POST /api/steps/answer.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { solutionHash } from "@/lib/chat/boardAnswer";
import { parseStoredSteps, type StepSet } from "./core";

export type FreshSteps = { set: StepSet; hash: string };

/**
 * A PUBLIC question's steps, only while they were written from its solution as
 * it is now: an edited solution hides its stale steps until they are rewritten.
 */
export async function loadFreshSteps(db: SupabaseClient, questionId: string): Promise<FreshSteps | null> {
  const [q, s] = await Promise.all([
    db.from("questions").select("solution").eq("id", questionId).eq("visibility", "PUBLIC").maybeSingle(),
    db.from("question_steps").select("steps, solution_hash").eq("question_id", questionId).maybeSingle(),
  ]);
  if (q.error) throw new Error(`steps question: ${q.error.message}`);
  if (s.error) throw new Error(`steps row: ${s.error.message}`);
  const solution = (q.data as { solution: string | null } | null)?.solution;
  const row = s.data as { steps: unknown; solution_hash: string } | null;
  if (!solution || !row) return null;
  const hash = solutionHash(solution);
  if (row.solution_hash !== hash) return null;
  const set = parseStoredSteps(row.steps);
  return set ? { set, hash } : null;
}

export type StepAnswerRow = {
  question_id: string;
  step: number;
  solution_hash: string;
  kind: string;
  concept: string | null;
  pick: number;
  correct: boolean | null;
  seconds: number | null;
  surface: string;
  who: string;
  user_id: string | null;
  day: string;
};

/** Keeps the pick unless this person already answered this step today; first = it was kept. */
export async function keepStepAnswer(db: SupabaseClient, row: StepAnswerRow): Promise<{ first: boolean }> {
  const { data, error } = await db
    .from("step_check_answers")
    .upsert(row, { onConflict: "question_id,step,who,day", ignoreDuplicates: true })
    .select("id");
  if (error) throw new Error(`step answer: ${error.message}`);
  return { first: (data ?? []).length > 0 };
}
