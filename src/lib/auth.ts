import { pyqsTabArmFor } from "@/lib/pyqs/tabSplit";
import { readPyqsTabMode } from "@/lib/pyqs/tabModeServer";
import { cookies } from "next/headers";
import type { User } from "@supabase/supabase-js";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import {
  hasSupabaseAuthCookie,
  deriveIdentity,
  ANON_IDENTITY,
  type PageIdentity,
} from "@/lib/auth-identity";

import { hasPassFromEntitlements, profileFieldsFromRow, type HeaderSession } from "@/lib/header-session";
import { loadEntitlements } from "@/lib/entitlements/query";
import { accountNameOf } from "@/lib/ebooks/coverName";

export type { PageIdentity, HeaderSession };

export class HttpError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

export type SessionUser = {
  id: string;
  email: string;
  /** The name a sign-up stored on the account (Google's full_name), when there is one. */
  name?: string | null;
  /** The name the student chose to be greeted by on /me (user_metadata.preferred_name). */
  preferredName?: string | null;
  /** When the account was made (auth.users.created_at): which Home exam card it gets (lib/profile/examGuess). */
  createdAt?: string | null;
};

export type SessionMember = {
  user: SessionUser;
  orgId: string;
  orgName: string;
  role: "ADMIN" | "TEACHER";
};

export async function getSessionUser(): Promise<SessionUser | null> {
  const supabase = createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user || !user.email) return null;
  const preferred = user.user_metadata?.preferred_name;
  return {
    id: user.id,
    email: user.email,
    name: accountNameOf(user.user_metadata),
    preferredName: typeof preferred === "string" ? preferred : null,
    createdAt: user.created_at ?? null,
  };
}

export async function getSessionMember(): Promise<SessionMember | null> {
  const supabase = createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user || !user.email) return null;

  const { data: membership } = await supabase
    .from("org_members")
    .select("role, org:organizations(id, name)")
    .eq("user_id", user.id)
    .maybeSingle();

  if (!membership || !membership.org) return null;

  const org = Array.isArray(membership.org) ? membership.org[0] : membership.org;
  return {
    user: { id: user.id, email: user.email },
    orgId: org.id,
    orgName: org.name,
    role: membership.role as "ADMIN" | "TEACHER",
  };
}

/**
 * Resolve the viewer of a PUBLIC page in a single pass.
 *
 * Replaces the `getSessionMember()` + `getSessionUser()` + `getSessionSuperadmin()`
 * trio that `/browse` used to await sequentially — three Supabase clients and
 * three `auth.getUser()` calls per request, on the site's busiest and most
 * anon-heavy route. Here: one cookie sniff (free) short-circuits anon entirely,
 * then one `getUser()` and the two membership lookups run in parallel.
 *
 * Use this on public pages that only need the three booleans. Pages that need the
 * org id/name/role still want `getSessionMember()`.
 */
export async function getPageIdentity(): Promise<PageIdentity> {
  // No Supabase cookie ⇒ no session ⇒ nothing to ask Supabase about. This is the
  // path the overwhelming majority of /browse traffic takes.
  if (!hasSupabaseAuthCookie((await cookies()).getAll().map((c) => c.name))) {
    return ANON_IDENTITY;
  }

  const supabase = createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user || !user.email) return ANON_IDENTITY;

  const [{ data: membership }, superadmin] = await Promise.all([
    supabase
      .from("org_members")
      .select("user_id")
      .eq("user_id", user.id)
      .maybeSingle(),
    isSuperadmin(user.id),
  ]);

  return deriveIdentity({
    hasUser: true,
    isOrgMember: !!membership,
    isSuperadmin: superadmin,
  });
}

/**
 * Resolve everything AppHeader needs about the viewer in a single pass.
 *
 * AppHeader renders on every page and used to await getSessionMember() +
 * getSessionUser() + getSessionSuperadmin() together — three Supabase clients
 * and three auth.getUser() calls, on every request site-wide. Same shape as
 * getPageIdentity(), but carries the email / org name / role the header
 * actually displays.
 */
export async function getHeaderSession(): Promise<HeaderSession | null> {
  return (await getHeaderIdentity())?.session ?? null;
}

/**
 * getHeaderSession plus what /api/me/header needs for the second-chance signup
 * save (lib/profile/signupFacts): the auth user, the server client that read it,
 * and the saved country. Kept apart from HeaderSession, which goes to the
 * browser and must carry none of it.
 */
export async function getHeaderIdentity(): Promise<{
  session: HeaderSession;
  user: User;
  db: ReturnType<typeof createSupabaseServerClient>;
  signupCountry: string | null;
} | null> {
  // Anon short-circuit: no Supabase cookie ⇒ no session to resolve.
  if (!hasSupabaseAuthCookie((await cookies()).getAll().map((c) => c.name))) {
    return null;
  }

  const supabase = createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user || !user.email) return null;

  const [{ data: membership }, superadmin, { data: profile }, entitlements, tabMode] = await Promise.all([
    supabase
      .from("org_members")
      .select("role, org:organizations(id, name)")
      .eq("user_id", user.id)
      .maybeSingle(),
    isSuperadmin(user.id),
    // Own-row read through the user's JWT (RLS, migration 0045). Feeds the exam
    // feed on the cached index pages; a failed read yields empty defaults.
    supabase
      .from("student_profiles")
      .select("stage, target_exams, signup_country")
      .eq("user_id", user.id)
      .maybeSingle(),
    // Own-row read (entitlements RLS, migration 0026) for the Premium diamond.
    // Returns [] on any error, so a failed read hides the mark, never the header.
    loadEntitlements(supabase, user.id),
    // The PYQs tab switch (0341), cached 60 s; the split when unreadable.
    readPyqsTabMode(),
  ]);

  const rawOrg = membership?.org;
  const org = Array.isArray(rawOrg) ? rawOrg[0] : rawOrg;
  // Mirrors getSessionMember(): a membership row without a resolvable org is
  // not staff, so the org chip and Papers tab stay hidden.
  const isStaff = !!membership && !!org;

  const session: HeaderSession = {
    email: user.email,
    role: isStaff ? ((membership.role as "ADMIN" | "TEACHER") ?? null) : null,
    orgName: org?.name ?? null,
    isStaff,
    isSuperadmin: superadmin,
    hasPass: hasPassFromEntitlements(entitlements, Date.now()),
    ...profileFieldsFromRow(profile),
    pyqsTabArm: pyqsTabArmFor({ mode: tabMode, userId: user.id, isSuperadmin: superadmin }),
  };
  const country = (profile as { signup_country?: unknown } | null)?.signup_country;
  return { session, user, db: supabase, signupCountry: typeof country === "string" ? country : null };
}

export async function requireAdmin(): Promise<SessionMember> {
  const member = await getSessionMember();
  if (!member) throw new HttpError(401, "Not signed in");
  if (member.role !== "ADMIN") throw new HttpError(403, "Admin access required");
  return member;
}

/**
 * Platform superadmin — the ONLY identity allowed to add or edit question
 * CONTENT (questions/options/taxonomy/tags/uploads), across all orgs. Distinct
 * from org membership (a superadmin need not be an org_members row). Identity
 * lives in `platform_admins` (migration 0056), a locked table readable only via
 * the service-role client here + the SECURITY DEFINER RLS helper.
 */
export async function isSuperadmin(userId: string): Promise<boolean> {
  const admin = createSupabaseAdminClient();
  const { data } = await admin
    .from("platform_admins")
    .select("user_id")
    .eq("user_id", userId)
    .maybeSingle();
  return !!data;
}

/** The signed-in user IF they're a platform superadmin, else null. */
export async function getSessionSuperadmin(): Promise<SessionUser | null> {
  const user = await getSessionUser();
  if (!user) return null;
  return (await isSuperadmin(user.id)) ? user : null;
}

/** Guard for content add/edit routes — superadmin only. */
export async function requireSuperadmin(): Promise<SessionUser> {
  const user = await getSessionUser();
  if (!user) throw new HttpError(401, "Not signed in");
  if (!(await isSuperadmin(user.id))) {
    throw new HttpError(403, "Only the platform admin can add or edit content.");
  }
  return user;
}

/**
 * Editor = ADMIN or TEACHER. Both can edit question content (text,
 * options, taxonomy moves, tags, images, leave-set, audit-stamped saves).
 * INSERT, DELETE, upload, taxonomy auto-create, visibility flip, reports
 * triage, and member management remain admin-only and use `requireAdmin`.
 */
export async function requireEditor(): Promise<SessionMember> {
  const member = await getSessionMember();
  if (!member) throw new HttpError(401, "Not signed in");
  if (member.role !== "ADMIN" && member.role !== "TEACHER") {
    throw new HttpError(403, "Editor access required");
  }
  return member;
}
