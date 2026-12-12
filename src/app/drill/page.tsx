import type { Metadata } from "next";
import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { Sparkles, Target, Timer } from "lucide-react";
import AppHeader from "@/components/AppHeader";
import { getSessionUser } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { diagnosableAmong } from "@/lib/diagnose/service";
import { logActivity, logActivityOnce } from "@/lib/activity/service";
import { surfaceViewedEvent } from "@/lib/activity/views";
import { getOwnDrill } from "@/lib/drill/service";
import { getOnboardingState } from "@/lib/profile/service";
import { needsPushPrompt } from "@/lib/profile/push";
import DrillRunner from "./DrillRunner";
import { scopeCopy, type DrillScope } from "@/lib/drill/scope";
import { drillHref, parseDrillFrom } from "@/lib/drill/from";
import PremiumLimitCard from "@/components/premium/PremiumLimitCard";
import { premiumPassCta } from "@/lib/billing/premiumLimits";
import { paywallEvent } from "@/lib/activity/clientEvents";
import { isIntlHost } from "@/lib/sites/intl";
import { readCountry } from "@/lib/acquisition/country";

/**
 * `/drill` — five questions this student has already got wrong, served back.
 *
 * THE FIRST READER OF `answer_wrong`. The engagement spine has recorded every
 * missed mock question since migration 0052 — 10,401 of them over 132 students
 * by the time this shipped — and until now nothing anywhere showed a student
 * one of them again. That is the whole feature: retrieval practice on material
 * that is already known to be weak, which is the "deliberate practice" and
 * "spaced repetition" pair the engagement gate names.
 *
 * Per-student and never cached: force-dynamic, noindex.
 */
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Fix your mistakes",
  robots: { index: false },
};

/** A uuid, loosely: enough to keep junk out of a query without a 400 page. */
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export default async function DrillPage(
  props: {
    searchParams?: Promise<{ attempt?: string; chapter?: string; scope?: string; from?: string | string[] }>;
  }
) {
  const searchParams = await props.searchParams;
  const user = await getSessionUser();
  if (!user) redirect("/login?next=/drill");

  // `?attempt=<id>`: "Fix these mistakes" from a result page narrows the pool
  // to that sitting's wrong answers (ENGAGEMENT_SPEC.md A1). Anything that is
  // not a uuid is ignored, not rejected: the page's job is to serve practice.
  const attemptId =
    searchParams?.attempt && UUID_RE.test(searchParams.attempt) ? searchParams.attempt : null;
  // `?chapter=<id>`: a chapter's Fix button in /me's Weak spots (2026-11-06).
  // A paper scope wins when both are given; a non-uuid is ignored the same way.
  const chapterId =
    !attemptId && searchParams?.chapter && UUID_RE.test(searchParams.chapter) ? searchParams.chapter : null;

  // `?scope=path`: today's Fix task on the board path (2026-11-07). The
  // questions are the server's stored pick, never taken from the URL.
  const path = !attemptId && !chapterId && searchParams?.scope === "path";
  // `?scope=checks`: check-backs only, fixes due a check (2026-12-03, lib/drill/recheck).
  const checks = !attemptId && !chapterId && searchParams?.scope === "checks";

  // Which link brought them (lib/drill/from): recorded, never acted on.
  const from = parseDrillFrom(searchParams?.from);

  // On intl.pyqvault.com the drill holds the international exams alone.
  const intl = isIntlHost((await headers()).get("host"));
  const [drill, profile] = await Promise.all([
    getOwnDrill({ attemptId, chapterId, path, checks, intl }),
    getOnboardingState(createSupabaseServerClient(), user.id),
  ]);
  if (!drill) redirect("/login?next=/drill");
  // The end screen's reminder ask, until it is answered on any screen.
  const remind = needsPushPrompt(profile) ? { vapidKey: process.env.VAPID_PUBLIC_KEY ?? "" } : null;
  // "Find what's missing" after a wrong answer the pilot covers. Never blocks the drill.
  const diagnosable = await diagnosableAmong(
    createSupabaseAdminClient(),
    drill.questions.map((q) => q.id),
  ).catch((e) => {
    console.error("drill page: diagnosable", e instanceof Error ? e.message : e);
    return [] as string[];
  });

  // Reach: the view (once a day) and, when there is something to do, the
  // start — so "opened the drill and left" is no longer invisible.
  {
    const db = createSupabaseServerClient();
    const now = new Date();
    const view = surfaceViewedEvent(user.id, "drill", now, attemptId ?? chapterId ?? undefined);
    await logActivityOnce(db, user.id, { ...view, metadata: { ...view.metadata, from } });
    if (drill.questions.length > 0) {
      await logActivity(db, user.id, {
        kind: "drill_started",
        refId: drill.scope?.kind === "attempt" ? drill.scope.attemptId : drill.scope?.kind === "chapter" ? drill.scope.chapterId : undefined,
        refKind: drill.scope?.kind === "attempt" ? "mock_attempt" : drill.scope?.kind === "chapter" ? "chapter" : undefined,
        // `checks`: how many were check-backs (lib/drill/recheck), for the fix-checks readout.
        metadata: { count: drill.questions.length, scoped: Boolean(drill.scope), from, checks: drill.questions.filter((q) => q.check).length },
      });
    }
  }

  // Today's free questions are used (migration 0134): the pass card, and the
  // impression, once a day.
  const pass =
    drill.allowance.kind === "locked"
      ? await premiumPassCta(intl ? "intl" : "pyqvault", intl ? readCountry(await headers()) : null)
      : null;
  if (drill.allowance.kind === "locked") {
    await logActivityOnce(
      createSupabaseServerClient(),
      user.id,
      paywallEvent("shown", "drill", pass?.urlKey, { userId: user.id, now: new Date() })
    );
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;

  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-2xl px-4 py-6 sm:px-6 sm:py-8">
        <header className="flex items-start gap-3">
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand-accent">
            <Target className="h-5 w-5" aria-hidden />
          </span>
          <div className="min-w-0">
            <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">
              {drill.scope?.kind === "checks" ? "Check your fixes" : drill.scope ? "Fix these mistakes" : "Fix your mistakes"}
            </h1>
            <p className="line-clamp-2 text-sm text-muted-foreground">
              {drill.scope
                ? scopeCopy(drill.scope).from
                : drill.fresh > 0 && drill.fresh === drill.questions.length
                  ? "Five new questions from where you are weakest."
                  : drill.fresh > 0
                    ? "Your mistakes first, then new ones from the same topics."
                    : "Questions you\u2019ve got wrong or saved for review, one at a time."}
            </p>
            {drill.focusExam && (
              // The exam focus on /me (2026-11-08): say which exam this is,
              // and where to switch it.
              <p className="mt-1 text-xs text-muted-foreground">
                {drill.focusExam} only.{" "}
                <Link
                  href="/me"
                  prefetch={false}
                  className="font-medium text-brand-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Switch exam on Home
                </Link>
              </p>
            )}
          </div>
        </header>

        <div className="mt-6">
          {drill.allowance.kind === "locked" ? (
            <PremiumLimitCard
              title={`You've done today's ${drill.allowance.limit} free questions`}
              body={`Your mistakes are saved, and more come back free tomorrow. ${
                pass
                  ? `The ${pass.label} gives you unlimited Fix your mistakes for ${pass.length}.`
                  : "A pass gives you unlimited Fix your mistakes."
              }`}
              pass={pass}
              returnTo="/drill"
            />
          ) : drill.questions.length > 0 ? (
            <>
              <DrillRunner
                // A new set is a new runner: without a key, any client
                // navigation back to /drill kept the old one's answers and
                // its finished state over the new questions.
                key={drill.questions.map((q) => q.id).join(",")}
                questions={drill.questions}
                dueTotal={drill.dueTotal}
                fresh={drill.fresh}
                supabaseUrl={supabaseUrl}
                scope={drill.scope}
                remind={remind}
                diagnosable={diagnosable}
              />
              {drill.allowance.kind === "free" && (
                <p className="mt-3 text-center text-xs text-muted-foreground">
                  Today: {drill.allowance.limit - drill.allowance.left} of {drill.allowance.limit} free questions done.
                </p>
              )}
            </>
          ) : drill.scope ? (
            <ScopedEmptyState scope={drill.scope} />
          ) : (
            <EmptyState />
          )}
        </div>
      </main>
    </>
  );
}

/** The scoped drill has nothing left: every mistake from that paper is fixed
 *  or resting. The general pool may still have work, so that is the offer. */
function ScopedEmptyState({ scope }: { scope: DrillScope }) {
  const copy = scopeCopy(scope);
  return (
    <div className="rounded-2xl border bg-card p-6 text-center">
      <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand/10 text-brand-accent">
        <Sparkles className="h-6 w-6" aria-hidden />
      </span>
      <p className="mt-3 font-semibold">{copy.emptyTitle}</p>
      <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
        {scope.kind === "checks"
          ? "Every fix you've made is either under two weeks old or already checked."
          : `Every mistake ${copy.unit} is either fixed or resting until its check comes round.`}
      </p>
      <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
        <Link
          href={drillHref("again")}
          prefetch={false}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-brand px-6 text-base font-medium text-brand-foreground transition-colors hover:bg-brand/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <Target className="h-5 w-5" aria-hidden />
          {copy.otherLabel}
        </Link>
        <Link
          href="/mock"
          className="inline-flex h-12 items-center justify-center rounded-xl border px-6 text-base font-medium transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          Take a mock test
        </Link>
      </div>
    </div>
  );
}

/**
 * One empty state for two cases: "you have never missed anything" and "you
 * have fixed everything you missed" both arrive as an empty drill with no
 * target exam to fill from, and the copy has to be true of both.
 */
function EmptyState() {
  return (
    <div className="rounded-2xl border bg-card p-6 text-center">
      <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand/10 text-brand-accent">
        <Sparkles className="h-6 w-6" aria-hidden />
      </span>
      <p className="mt-3 font-semibold">Nothing to practise right now</p>
      <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
        Nothing is due, and there are no new questions to draw from until you pick a target
        exam on your account page. A question you miss in a mock or in the bank lands here. Get it
        right once and it leaves the list; miss it again and it comes back.
      </p>
      <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
        <Link
          href="/mock"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-brand px-6 text-base font-medium text-brand-foreground transition-colors hover:bg-brand/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <Timer className="h-5 w-5" aria-hidden />
          Take a mock test
        </Link>
        <Link
          href="/browse"
          className="inline-flex h-12 items-center justify-center rounded-xl border px-6 text-base font-medium transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          Answer questions in the bank
        </Link>
      </div>
    </div>
  );
}
