import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { getSessionUser } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getOnboardingState } from "@/lib/profile/service";
import { needsOnboarding } from "@/lib/profile/onboarding";
import { guessExam } from "@/lib/exam/examFromPath";
import { readAcquisitionCookie } from "@/lib/acquisition/cookie";
import { firstQuestionEligible } from "@/lib/firstQuestion/rules";
import { logActivityOnce } from "@/lib/activity/service";
import { welcomeViewedEvent } from "@/lib/activity/views";
import ExamOnboarding from "./ExamOnboarding";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Welcome to PYQ Vault",
  robots: { index: false },
};

/** Only same-origin app paths are allowed as a post-onboarding destination. */
function safeNext(raw: string | string[] | undefined): string {
  const v = Array.isArray(raw) ? raw[0] : raw;
  return typeof v === "string" && v.startsWith("/") && !v.startsWith("//") ? v : "/browse";
}

export default async function WelcomePage(
  props: {
    searchParams: Promise<{ next?: string | string[] }>;
  }
) {
  const searchParams = await props.searchParams;
  const next = safeNext(searchParams.next);

  const user = await getSessionUser();
  if (!user) redirect(`/login?next=${encodeURIComponent(`/welcome?next=${next}`)}`);

  // Self-guard: a returning / already-onboarded student never sees this — one
  // cheap read, then straight on to where they were headed.
  const db = createSupabaseServerClient();
  const state = await getOnboardingState(db, user.id);
  if (!needsOnboarding(state)) redirect(next);

  // The exam to CONFIRM rather than ask cold (2026-11-13): the one they tapped
  // (qb_exam), else the page they are going back to, else the page they first
  // landed on (the qb_acq cookie sign-in reads). Most sign-ups start on a
  // chapter page, which never sets qb_exam. Only offered: nothing is saved
  // until they tap. See lib/exam/examFromPath.
  const jar = await cookies();
  const guess = guessExam({
    cookie: jar.get("qb_exam")?.value,
    next,
    landing: readAcquisitionCookie(jar.get("qb_acq")?.value ?? null)?.landing,
  });

  // Which version they met, so finishing can be read per screen (2026-12-22).
  // Best effort: a failed write never blocks the page.
  await logActivityOnce(db, user.id, welcomeViewedEvent(user.id, guess ? "confirm" : "cold", new Date()));

  // One question on day one, for half of new accounts (lib/firstQuestion/rules).
  // The route re-checks, staff included; this only spares the other half a wait.
  const firstQuestion = firstQuestionEligible({ userId: user.id, createdAt: user.createdAt, isStaff: false });

  return <ExamOnboarding next={next} guess={guess?.slug ?? null} firstQuestion={firstQuestion} />;
}
