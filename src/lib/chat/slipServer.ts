/**
 * V's saved slips (migration 0355, lib/chat/rememberSlip.ts): the three
 * database calls. saveSlip runs with the service role after V answers the
 * working (students cannot write slips); readLiveSlip and forgetSlip run with
 * the student's own login, so RLS and auth.uid() keep each student to theirs.
 * Spec: tests/chat-slip.integration.test.ts.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { SLIP_MAX, type SavedSlip } from "./rememberSlip";

/** The most of a student's working kept beside a slip (0367's CHECK; a chat message is capped there too). */
export const WORKING_MAX = 500;

/**
 * Keep `slip` against the question's topic, replacing that topic's older slip. False when nothing was kept.
 * `working` is the student's own message V read (0367): shown to them under Why? on Home as the proof.
 */
export async function saveSlip(
  admin: SupabaseClient,
  input: { userId: string; questionId: string; slip: string; working?: string | null }
): Promise<boolean> {
  if (input.slip.length > SLIP_MAX) return false;
  const working = input.working?.trim().slice(0, WORKING_MAX) || null;
  const q = await admin.from("questions").select("subtopic_id").eq("id", input.questionId).maybeSingle();
  if (q.error) throw new Error(`slip: question read failed: ${q.error.message}`);
  const subtopicId = (q.data as { subtopic_id: string | null } | null)?.subtopic_id;
  if (!subtopicId) return false;
  const { error } = await admin.from("v_slips").upsert(
    { user_id: input.userId, subtopic_id: subtopicId, question_id: input.questionId, slip: input.slip, working, created_at: new Date().toISOString() },
    { onConflict: "user_id,subtopic_id" }
  );
  if (error) throw new Error(`slip: save failed: ${error.message}`);
  return true;
}

/** The signed-in student's live slip for this question's topic, or null (public.v_live_slip). */
export async function readLiveSlip(client: SupabaseClient, questionId: string): Promise<SavedSlip | null> {
  const { data, error } = await client.rpc("v_live_slip", { p_question_id: questionId });
  if (error) throw new Error(`slip: read failed: ${error.message}`);
  const row = (data as { slip: string; subtopic_name: string; created_at: string }[] | null)?.[0];
  return row ? { slip: row.slip, subtopic: row.subtopic_name, savedAt: new Date(row.created_at).toISOString() } : null;
}

/** Forget this: delete the signed-in student's slip for this question's topic. */
export async function forgetSlip(client: SupabaseClient, questionId: string): Promise<void> {
  const q = await client.from("questions").select("subtopic_id").eq("id", questionId).maybeSingle();
  if (q.error) throw new Error(`slip: question read failed: ${q.error.message}`);
  const subtopicId = (q.data as { subtopic_id: string | null } | null)?.subtopic_id;
  if (!subtopicId) return;
  const { error } = await client.from("v_slips").delete().eq("subtopic_id", subtopicId);
  if (error) throw new Error(`slip: forget failed: ${error.message}`);
}
