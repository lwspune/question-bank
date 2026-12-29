/**
 * Step by step's database reads and writes (migration 0374), service role.
 * Routes: GET /api/steps/[questionId] and POST /api/steps/answer.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { solutionHash } from "@/lib/chat/boardAnswer";
import { readInChunks } from "@/lib/supabase/readInChunks";
import { parseStoredSteps, resolveStepSet, sharedIdsOf, type SharedCheck, type StepSet, type StoredStepSet } from "./core";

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
  const stored = parseStoredSteps(row.steps);
  if (!stored) return null;
  const bank = await loadSharedChecks(db, sharedIdsOf(stored));
  return { set: resolveStepSet(stored, bank, questionId), hash };
}

/**
 * loadFreshSteps for a list of questions (lib/basics): the PUBLIC ones whose
 * steps match their solution as it is now, with whether the server can grade
 * the question itself.
 */
export async function loadFreshStepsMany(db: SupabaseClient, questionIds: readonly string[]): Promise<Map<string, FreshSteps & { mcq: boolean }>> {
  type Q = { id: string; solution: string | null; question_format: string | null };
  type S = { question_id: string; steps: unknown; solution_hash: string };
  const [questions, rows] = await Promise.all([
    readInChunks<Q>(questionIds, (ids, from, to) =>
      db.from("questions").select("id, solution, question_format").in("id", ids).eq("visibility", "PUBLIC").order("id").range(from, to)
    ),
    readInChunks<S>(questionIds, (ids, from, to) =>
      db.from("question_steps").select("question_id, steps, solution_hash").in("question_id", ids).order("question_id").range(from, to)
    ),
  ]);
  const byId = new Map(questions.map((q) => [q.id, q]));
  const fresh: { id: string; stored: StoredStepSet; hash: string; mcq: boolean }[] = [];
  for (const r of rows) {
    const q = byId.get(r.question_id);
    if (!q?.solution || solutionHash(q.solution) !== r.solution_hash) continue;
    const stored = parseStoredSteps(r.steps);
    if (stored) fresh.push({ id: q.id, stored, hash: r.solution_hash, mcq: q.question_format !== "subjective" });
  }
  const bank = await loadSharedChecks(db, fresh.flatMap((f) => sharedIdsOf(f.stored)));
  return new Map(fresh.map((f) => [f.id, { set: resolveStepSet(f.stored, bank, f.id), hash: f.hash, mcq: f.mcq }]));
}

type SharedRow = {
  id: string;
  kind: SharedCheck["kind"];
  concept: string;
  concept_name: string | null;
  question: string;
  options: SharedCheck["options"];
  right_option: number;
};

/** The live (not retired) shared checks among these ids; a retired or missing one is left out. */
export async function loadSharedChecks(db: SupabaseClient, ids: readonly string[]): Promise<Map<string, SharedCheck>> {
  const out = new Map<string, SharedCheck>();
  if (!ids.length) return out;
  const { data, error } = await db
    .from("step_checks")
    .select("id, kind, concept, concept_name, question, options, right_option")
    .in("id", [...new Set(ids)])
    .is("retired_at", null);
  if (error) throw new Error(`shared checks: ${error.message}`);
  for (const r of (data ?? []) as SharedRow[]) {
    out.set(r.id, { id: r.id, kind: r.kind, concept: r.concept, conceptName: r.concept_name, question: r.question, options: r.options, right: r.right_option });
  }
  return out;
}

export type StepAnswerRow = {
  question_id: string;
  step: number;
  solution_hash: string;
  kind: string;
  concept: string | null;
  check_id: string | null;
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
