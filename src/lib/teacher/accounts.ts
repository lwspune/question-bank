/**
 * Teacher accounts (migration 0320, TEACHER_SITE_SPEC.md): anyone who signs in
 * on the teacher site is recorded here. Unverified by design.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { readAllPages } from "@/lib/supabase/readAllPages";

/**
 * Record `userId` as a teacher; a no-op when already recorded. Called with the
 * user's own client (RLS lets a user insert only their own row).
 */
export async function ensureTeacherAccount(db: SupabaseClient, userId: string): Promise<void> {
  const { error } = await db
    .from("teacher_accounts")
    .upsert({ user_id: userId }, { onConflict: "user_id", ignoreDuplicates: true });
  if (error) throw new Error(`ensureTeacherAccount: ${error.message}`);
}

export async function isTeacherAccount(db: SupabaseClient, userId: string): Promise<boolean> {
  const { data, error } = await db.from("teacher_accounts").select("user_id").eq("user_id", userId).maybeSingle();
  if (error) throw new Error(`isTeacherAccount: ${error.message}`);
  return data !== null;
}

/** Every teacher account's id (service role), paged past PostgREST's 1000-row cap. */
export async function readTeacherIds(admin: SupabaseClient): Promise<Set<string>> {
  const rows = await readAllPages<{ user_id: string }>((from, to) =>
    admin.from("teacher_accounts").select("user_id").order("user_id").range(from, to)
  );
  return new Set(rows.map((r) => r.user_id));
}
