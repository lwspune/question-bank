/**
 * Saved papers on the teacher site (migration 0321, TEACHER_SITE_SPEC.md
 * Phase 2). Called with the teacher's OWN client: RLS keeps every paper to its
 * teacher and lets only teacher accounts save; the table's CHECKs hold the
 * 200-question cap and the title, a trigger the 500-paper cap.
 */
import type { SupabaseClient } from "@supabase/supabase-js";

export const MAX_PAPER_QUESTIONS = 200;
export const MAX_TITLE_CHARS = 120;

export type TeacherPaper = {
  id: string;
  title: string;
  questionIds: string[];
  createdAt: string;
  updatedAt: string;
};

type Row = { id: string; title: string; question_ids: string[] | null; created_at: string; updated_at: string };
const COLUMNS = "id, title, question_ids, created_at, updated_at";

function toPaper(r: Row): TeacherPaper {
  return { id: r.id, title: r.title, questionIds: r.question_ids ?? [], createdAt: r.created_at, updatedAt: r.updated_at };
}

/** The teacher's papers, most recently edited first (500 at most, by the trigger). */
export async function listPapers(db: SupabaseClient): Promise<TeacherPaper[]> {
  const { data, error } = await db.from("teacher_papers").select(COLUMNS).order("updated_at", { ascending: false }).limit(500);
  if (error) throw new Error(`listPapers: ${error.message}`);
  return ((data ?? []) as Row[]).map(toPaper);
}

/** One paper, or null when it does not exist or is not this teacher's. */
export async function getPaper(db: SupabaseClient, id: string): Promise<TeacherPaper | null> {
  const { data, error } = await db.from("teacher_papers").select(COLUMNS).eq("id", id).maybeSingle();
  if (error) throw new Error(`getPaper: ${error.message}`);
  return data ? toPaper(data as Row) : null;
}

export async function createPaper(
  db: SupabaseClient,
  userId: string,
  input: { title: string; questionIds: string[] }
): Promise<TeacherPaper> {
  const { data, error } = await db
    .from("teacher_papers")
    .insert({ user_id: userId, title: input.title.trim(), question_ids: input.questionIds })
    .select(COLUMNS)
    .single();
  if (error) throw new Error(`createPaper: ${error.message}`);
  return toPaper(data as Row);
}

/** Rename a paper or replace its questions (in their new order). No match = no change. */
export async function updatePaper(
  db: SupabaseClient,
  id: string,
  input: { title?: string; questionIds?: string[] }
): Promise<void> {
  const patch: Record<string, unknown> = {};
  if (input.title !== undefined) patch.title = input.title.trim();
  if (input.questionIds !== undefined) patch.question_ids = input.questionIds;
  if (Object.keys(patch).length === 0) return;
  const { error } = await db.from("teacher_papers").update(patch).eq("id", id);
  if (error) throw new Error(`updatePaper: ${error.message}`);
}

export async function deletePaper(db: SupabaseClient, id: string): Promise<void> {
  const { error } = await db.from("teacher_papers").delete().eq("id", id);
  if (error) throw new Error(`deletePaper: ${error.message}`);
}
