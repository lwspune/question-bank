/**
 * Who is looking at a teacher-site page (TEACHER_SITE_SPEC.md Phase 2): one
 * read per request, shared by the builder, My papers, settings and pricing.
 * Server only.
 */
import { getPageIdentity, getSessionUser } from "@/lib/auth";
import type { PageIdentity } from "@/lib/auth-identity";
import { sessionHasAnyScope } from "@/lib/entitlements/session";
import { SCOPE_TEACHER } from "@/lib/entitlements/access";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { isTeacherAccount } from "./accounts";

export type TeacherViewer = {
  identity: PageIdentity;
  userId: string | null;
  /** Signed in with a teacher account (0320 row). */
  isTeacher: boolean;
  /** An active Teacher Plan (scope `teacher`); institute staff count as having it. */
  hasPlan: boolean;
};

export async function getTeacherViewer(): Promise<TeacherViewer> {
  const identity = await getPageIdentity();
  if (!identity.isSignedIn) return { identity, userId: null, isTeacher: false, hasPlan: false };
  const user = await getSessionUser();
  if (!user) return { identity, userId: null, isTeacher: false, hasPlan: false };
  const [isTeacher, plan] = await Promise.all([
    isTeacherAccount(createSupabaseServerClient(), user.id).catch((e) => {
      console.error("teacher viewer: account read failed", e instanceof Error ? e.message : e);
      return false;
    }),
    identity.isStaff ? Promise.resolve(true) : sessionHasAnyScope([SCOPE_TEACHER]),
  ]);
  return { identity, userId: user.id, isTeacher, hasPlan: plan };
}
