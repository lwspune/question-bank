/**
 * Feedback V passes on (migration 0314): a feature request or a problem a
 * student told V, saved as their user_feedback row with source 'v', so it
 * lands on /dashboard/feedback beside the form's and can be replied to the
 * same way. Service role: a student's own insert must stay source 'form'
 * (0314's insert policy). An email or phone number is masked first, the rule
 * for everything V stores (lib/chat/maskPersonal). Server-only.
 * Spec: tests/user-feedback-v-source.test.ts.
 */
import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { maskPersonal } from "@/lib/chat/maskPersonal";

export type VFeedback = { kind: "feature" | "problem"; message: string };

/** Saves it and returns the row's id; throws on a failed write. */
export async function saveVFeedback(admin: SupabaseClient, userId: string, input: VFeedback): Promise<string> {
  const { data, error } = await admin
    .from("user_feedback")
    .insert({ user_id: userId, kind: input.kind, message: maskPersonal(input.message.trim()), source: "v" })
    .select("id")
    .single();
  if (error) throw new Error(`saveVFeedback: ${error.message}`);
  return (data as { id: string }).id;
}

/** A drawing V could not find (show_diagram, 2026-12-28), as a feature request; the same one again is not saved twice. */
export async function saveVDiagramRequest(admin: SupabaseClient, userId: string, message: string): Promise<string> {
  const { data, error } = await admin
    .from("user_feedback")
    .select("id")
    .eq("user_id", userId)
    .eq("source", "v")
    .eq("message", maskPersonal(message.trim()))
    .limit(1);
  if (error) throw new Error(`saveVDiagramRequest: ${error.message}`);
  const held = (data as { id: string }[])[0];
  return held ? held.id : saveVFeedback(admin, userId, { kind: "feature", message });
}
