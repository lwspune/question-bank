import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { ensureTeacherAccount } from "@/lib/teacher/accounts";
import { teacherAuthNext, teacherWelcomeDestination } from "@/lib/sites/teacher";

/**
 * The teacher site's /welcome (the middleware rewrites it here). Every sign-in
 * and sign-up on the teacher host passes it (teacherAuthNext): it records the
 * account as a teacher (migration 0319) and sends them on. PYQ Vault's student
 * onboarding (exams, mobile number) never runs here.
 *
 * A page that redirects, not a route handler, so a client navigation (the
 * sign-up form's router.replace) follows it as well as a full load does.
 * Recording is best-effort: a failed save is logged and never blocks the teacher;
 * the next sign-in records it.
 */
export const dynamic = "force-dynamic";

export default async function TeacherWelcome({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const raw = typeof params.next === "string" ? params.next : null;
  const destination = teacherWelcomeDestination(raw ? `?next=${encodeURIComponent(raw)}` : "");

  const user = await getSessionUser().catch(() => null);
  if (!user) redirect(`/login?next=${encodeURIComponent(teacherAuthNext(destination))}`);

  try {
    await ensureTeacherAccount(createSupabaseServerClient(), user.id);
  } catch (e) {
    console.error("teacher welcome: recording the teacher account failed", e instanceof Error ? e.message : e);
  }
  redirect(destination);
}
