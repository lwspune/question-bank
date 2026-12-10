"use server";

// Assembly lives in the CLI (`npm run quiz:assemble`) — the dashboard is a
// read-only view. The only write action here is publish-to-public.
import { revalidatePath } from "next/cache";
import { getSessionSuperadmin } from "@/lib/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export type PublishResult = { ok: true; publicSlug: string } | { ok: false; error: string };

/**
 * Publish a quiz to the PUBLIC lead-magnet funnel: sets quizzes.public_slug to
 * the quiz's (already clean, unique) slug, which is BOTH the public gate and the
 * shareable URL /quiz/<slug>. Pass publish=false to take it back private.
 * Superadmin-only — quizzes are platform-wide content (service-role-write), not
 * org-scoped, so a per-org admin must not publish them.
 */
export async function setQuizPublicAction(quizId: string, publish: boolean): Promise<PublishResult> {
  if (!(await getSessionSuperadmin())) return { ok: false, error: "Not authorized." };

  const db = createSupabaseAdminClient();
  const { data: quiz, error: readErr } = await db
    .from("quizzes")
    .select("slug, public_slug")
    .eq("id", quizId)
    .maybeSingle();
  if (readErr || !quiz) return { ok: false, error: "Quiz not found." };

  const publicSlug = publish ? (quiz.public_slug ?? quiz.slug) : null;
  // Taking a quiz private also takes it out of the daily rotation (a DB check
  // refuses a private quiz there, migration 0342); publishing again does not put it back.
  const update = publish ? { public_slug: publicSlug } : { public_slug: null, daily_rotation: false };
  const { error } = await db.from("quizzes").update(update).eq("id", quizId);
  if (error) return { ok: false, error: error.message };

  revalidatePath("/dashboard/quizzes");
  if (publicSlug) revalidatePath(`/quiz/${publicSlug}`);
  return { ok: true, publicSlug: publicSlug ?? "" };
}
