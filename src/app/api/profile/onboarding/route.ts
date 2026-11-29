/**
 * POST /api/profile/onboarding — a signed-in student saves their intent capture
 * (target exam(s) + stage) shown once right after sign-up. Writes their OWN
 * student_profiles row through their JWT (RLS own-row upsert, 0045/0048).
 *
 * Skippable by design: an empty body is a valid skip — it still stamps
 * onboarded_at so we never ask again. Returns the primary exam so the client can
 * set the qb_exam cookie and personalise immediately.
 */
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { boundedArray } from "@/lib/validation/boundedArray";
import { getSessionUser } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { validateOnboardingSubmission, primaryExam } from "@/lib/profile/onboarding";
import { saveOnboarding, persistAcquisition, saveSignupCountry } from "@/lib/profile/service";
import { readAcquisitionCookie } from "@/lib/acquisition/cookie";
import { acquisitionForAccount } from "@/lib/acquisition/source";
import { isNewAccount } from "@/lib/auth/oneTap";
import { attachReferralAtSignIn } from "@/lib/referrals/service";
import { REF_COOKIE } from "@/lib/referrals/referral";
import { readCountry } from "@/lib/acquisition/country";

const BodySchema = z.object({
  targetExams: boundedArray(z.string(), 20).optional().default([]),
  stage: z.string().nullable().optional().default(null),
});

export async function POST(request: NextRequest) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Not signed in." }, { status: 401 });

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const parsed = BodySchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Pure sanitiser — drops unknown exams, nulls an unknown stage, tolerates empty.
  const clean = validateOnboardingSubmission(parsed.data);

  try {
    const db = createSupabaseServerClient();
    await saveOnboarding(db, user.id, clean);

    // First-touch attribution (0106). The channel was parked in a cookie by the
    // client island on the visitor's FIRST page load, possibly weeks ago; this
    // is the earliest point at which a profile row exists to hang it on. The
    // write is write-once at the query level, and its failure must never cost a
    // student their onboarding — hence the inner catch.
    // A direct record is saved only for a new account (acquisitionForAccount),
    // so the full auth user is needed for the new-account check.
    let authUser: {
      id: string;
      created_at?: string | null;
      last_sign_in_at?: string | null;
      email_confirmed_at?: string | null;
    } | null = null;
    try {
      authUser = (await db.auth.getUser()).data.user;
    } catch (e) {
      console.error("onboarding auth user read", e instanceof Error ? e.message : e);
    }
    try {
      const acq = acquisitionForAccount(
        readAcquisitionCookie(request.cookies.get("qb_acq")?.value ?? null),
        isNewAccount(authUser?.created_at, authUser?.last_sign_in_at, authUser?.email_confirmed_at)
      );
      if (acq) await persistAcquisition(db, user.id, acq);
    } catch (e) {
      console.error("acquisition persist", e instanceof Error ? e.message : e);
    }
    // A friend's invite link (0249), the backstop for an email signup as for
    // the country below. Only a new account is tied; never throws.
    await attachReferralAtSignIn(authUser, request.cookies.get(REF_COOKIE)?.value);
    // Country (0142): the backstop for an email signup, which reaches /welcome
    // without passing the OAuth callback. Same never-fail rule as the channel.
    try {
      if (authUser) await saveSignupCountry(db, authUser, readCountry(request.headers));
    } catch (e) {
      console.error("signup country persist", e instanceof Error ? e.message : e);
    }

    return NextResponse.json({ ok: true, primaryExam: primaryExam(clean.targetExams) });
  } catch (err) {
    console.error("profile onboarding save error", err);
    return NextResponse.json(
      { error: "Could not save. Please try again." },
      { status: 500 }
    );
  }
}
