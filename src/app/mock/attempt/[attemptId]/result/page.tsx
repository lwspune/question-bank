import { redirect } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import AppHeader from "@/components/AppHeader";
import { getSessionUser } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { logActivityOnce } from "@/lib/activity/service";
import { surfaceViewedEvent } from "@/lib/activity/views";
import { getAttemptReview, MockError, type ReviewItem } from "@/lib/mocks/service";
import { getOwnProfile } from "@/lib/profile/service";
import { getMockFeedback } from "@/lib/mocks/feedbackService";
import { needsMobile } from "@/lib/profile/mobile";
import { resultPageAsk } from "@/lib/profile/push";
import { drillHref } from "@/lib/drill/from";
import AttemptReviewList from "@/app/mock/_components/AttemptReviewList";
import { diagnosableAmong } from "@/lib/diagnose/service";
import { QuestionLangDefaultProvider } from "@/lib/i18n/QuestionLangDefault";
import { examDefaultLang, getExamByName } from "@/lib/exam/examContext";
import MobileGate from "./MobileGate";
import MockFeedback from "./MockFeedback";
import ShareResult from "./ShareResult";
import TogetherCard from "./TogetherCard";
import { loadTogetherCard } from "@/lib/practiceTests/togetherService";
import WhatsappOptIn from "./WhatsappOptIn";
import PushOptIn from "@/components/push/PushOptIn";
import Findings from "./Findings";
import ScorePlanCard from "./ScorePlanCard";
import GivenBackCard from "./GivenBackCard";
import { readTraps } from "@/lib/questions/commonTrapServer";
import { trapSummary } from "@/lib/questions/commonTrap";
import TrapLine from "@/components/reveal/TrapLine";
import { resultGivenBack, type ResultGivenBack } from "@/lib/performance/answerOrSkip";
import { buildScorePlan, type ScorePlan } from "@/lib/mocks/scorePlan";
import { loadChapterWeights } from "@/lib/me/startNextServer";
import ScoreCard from "./ScoreCard";
import { displayMockTitle } from "@/lib/mocks/hub";
import ReviewFilterShell from "./ReviewFilterShell";
import { getUserAttempts } from "@/lib/mocks/query";
import { summarizeUserMocks } from "@/lib/mocks/perf";
import { getLastNpsAt } from "@/lib/feedback/service";
import { needsNps } from "@/lib/feedback/nps";
import { NpsCard } from "@/app/me/FeedbackCards";
import { formatElapsed, previousComparable } from "@/lib/mocks/attemptHistory";
import PulseRefresh from "./PulseRefresh";
import CelebrateOnMount from "@/components/celebrate/CelebrateOnMount";
import { awardAnsweredMilestone } from "@/lib/celebrate/service";
import { pathCelebrationsAfterTest } from "@/lib/path/service";
import { milestoneMessage } from "@/lib/celebrate/milestones";
import { buildResultHeadline } from "@/lib/mocks/resultHeadline";
import { getOwnPerformance } from "@/lib/performance/service";
import { buildMockReport, type MockReport } from "@/lib/email/mockReport";
import { planSiteForPath, progressPathFor } from "@/lib/sites/intl";
import { readPeerAccuracy } from "@/lib/email/mockReportService";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

type Params = { attemptId: string };

/**
 * "Your result · NDA 2025 (II) · Paper I · Mathematics" in the browser tab
 * (2026-11-12): it showed the site's generic title. One small own-row read
 * (RLS); any failure falls back to "Your result" rather than failing the page.
 */
export async function generateMetadata(props: { params: Promise<Params> }): Promise<Metadata> {
  const { attemptId } = await props.params;
  let title = "Your result";
  try {
    const { data } = await createSupabaseServerClient()
      .from("mock_attempts")
      .select("mock:mock_tests(title)")
      .eq("id", attemptId)
      .maybeSingle();
    const mockTitle = (data?.mock as { title?: string } | null)?.title;
    if (mockTitle) title = `Your result · ${displayMockTitle(mockTitle)}`;
  } catch (e) {
    console.error("mock result title failed", e);
  }
  return { title, robots: { index: false } };
}

export default async function MockResultPage(props: { params: Promise<Params> }) {
  const params = await props.params;
  const user = await getSessionUser();
  if (!user) redirect("/login?next=/mock");

  const db = createSupabaseServerClient();
  let res;
  try {
    res = await getAttemptReview(db, user.id, params.attemptId);
  } catch (e) {
    if (e instanceof MockError && e.status === 404) redirect("/mock");
    throw e;
  }
  if (res.status === "in_progress") redirect(`/mock/${res.slug}/attempt/${params.attemptId}`);
  // The A1 reframe's audience: who actually SAW a result screen.
  await logActivityOnce(db, user.id, surfaceViewedEvent(user.id, "result", new Date(), params.attemptId));

  const { summary, mock } = res.review!;

  // Gate the reward: a signed-in student must give their contact mobile once
  // before the score + review are revealed. Attempt is already graded + stored —
  // this gates only the VIEW, and is server-checked every render so it can't be
  // bypassed by refresh / back / URL-sharing. Once a mobile is on file, skipped.
  const profile = await getOwnProfile(db, user.id);
  if (needsMobile(profile)) {
    return (
      <>
        <AppHeader />
        <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
          <p className="text-sm text-muted-foreground">{mock.title}</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight">You&apos;re done!</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Your test has been submitted and graded.
          </p>
          <MobileGate mockTitle={mock.title} />
        </main>
      </>
    );
  }
  const ask = resultPageAsk(profile);
  // Past the gate → a mobile is on file. Load any existing feedback (to render
  // the widget vs a filled state) and decide whether to offer the WhatsApp opt-in.
  const feedback = await getMockFeedback(db, params.attemptId);
  const flaggedIds = res.review!.items.filter((i) => i.isFlagged).map((i) => i.questionId);
  const { report, plan, givenBack } = await loadFindings(params.attemptId, mock.slug, flaggedIds);
  // "Find what's missing" under a wrong answer the pilot covers. Never blocks the result.
  const wrongIds = res.review!.items.filter((i) => i.verdict === -1).map((i) => i.questionId);
  const diagnosable = await diagnosableAmong(createSupabaseAdminClient(), wrongIds).catch((e) => {
    console.error("result page: diagnosable", e instanceof Error ? e.message : e);
    return [] as string[];
  });
  // An intl paper's result links to intl's own progress page (2026-11-15).
  const progressHref = progressPathFor(planSiteForPath(`/mock/${mock.slug}`));
  if (givenBack) {
    const seen = surfaceViewedEvent(user.id, "answer_or_skip", new Date(), params.attemptId);
    await logActivityOnce(db, user.id, {
      ...seen,
      dedupeKey: `${seen.dedupeKey}:result:${params.attemptId}`,
      metadata: { ...seen.metadata, action: "shown", where: "result", tryMore: givenBack.tryMore ? 1 : 0, flagged: givenBack.flagged ? 1 : 0 },
    });
  }
  // The common trap in the review (2026-12-03, lib/questions/commonTrap): which
  // wrong picks chose the option most OTHER students who miss that question
  // pick. One service-role read of counts; a failure shows no trap.
  const wrongPicks = res.review!.items.filter((i) => i.verdict === -1 && i.format === "mcq" && i.selectedLabel && !i.grace);
  const traps = wrongPicks.length
    ? await readTraps(createSupabaseAdminClient(), wrongPicks.map((i) => i.questionId), user.id).catch((e: unknown) => {
        console.error("mock review common trap read failed", e instanceof Error ? e.message : e);
        return new Map<string, string>();
      })
    : new Map<string, string>();
  for (const i of wrongPicks) if (traps.get(i.questionId) === i.selectedLabel) i.trap = true;
  const trapCount = wrongPicks.filter((i) => i.trap).length;
  const trapLine = trapSummary(trapCount, res.review!.items.filter((i) => i.verdict === -1).length);
  if (trapCount > 0) {
    const seen = surfaceViewedEvent(user.id, "common_trap", new Date(), params.attemptId);
    await logActivityOnce(db, user.id, {
      ...seen,
      dedupeKey: `${seen.dedupeKey}:mock_review:${params.attemptId}`,
      metadata: { ...seen.metadata, action: "shown", from: "mock_review", count: trapCount },
    });
  }
  // "See where you earn and lose marks" opens the subject on /performance; intl has none.
  const givenBackHref =
    givenBack && progressHref === "/performance"
      ? givenBack.tryMore
        ? `/performance?${new URLSearchParams({ exam: givenBack.tryMore.exam, subject: givenBack.tryMore.subject })}`
        : "/performance"
      : null;
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const multiSection = mock.sections.length > 1;
  // The headline is about what they ATTEMPTED (lib/mocks/resultHeadline.ts).
  // It used to print score/max and a percentage of max marks: median 11% on a
  // paper 27% answered, read as a verdict on the student. See ENGAGEMENT_SPEC.md.
  const headline = buildResultHeadline(summary);
  const fixHref = drillHref("result", params.attemptId);
  // The student's own attempts (RLS own-row, a few dozen rows at most): the
  // change since their last full paper in this subject, and the time taken.
  // Best-effort like the findings: a failure costs the chips, not the result.
  const history = await getUserAttempts(db, user.id).catch((e) => {
    console.error("mock result history failed", e);
    return [];
  });
  // The 0 to 10 question (2026-12-04): asked HERE, where a student who has
  // sat 2+ mocks just finished one, by the same rule as /me (needsNps: 2+
  // graded mocks, not asked in 90 days). On /me alone it sat at the foot of
  // the page and drew 30 answers in all time. Best effort: a failed read asks
  // nothing.
  const showNps = await npsDue(db, user.id, history);
  const self = history.find((a) => a.attemptId === params.attemptId);
  const delta = previousComparable(history, params.attemptId)?.delta ?? null;
  const elapsed = self?.durationSecs ? formatElapsed(self.startedAt, self.submittedAt, self.durationSecs) : null;
  const sections = multiSection
    ? mock.sections.flatMap((s) => {
        const ss = summary.sectionScores[s.key];
        return ss ? [{ key: s.key, label: s.label, score: ss.score, maxScore: ss.maxScore }] : [];
      })
    : [];
  // "N questions answered", celebrated at the trigger surface (2026-10-04).
  // Awarded only past the mobile gate, where the result is actually seen;
  // once per milestone by the table's dedupe key, so a refresh shows nothing.
  const milestone = await awardAnsweredMilestone(db, user.id);
  // A board-path chapter this test finished (MENTOR_SPEC.md Phase 2), said by V
  // here, where it finished; once, by the event's dedupe key. Best effort.
  const pathDone = await pathCelebrationsAfterTest(db, user.id, res.slug).catch((e) => {
    console.error("path celebration failed", e);
    return [] as string[];
  });
  // Practise together (step 2): what this student and the friends who sat the
  // same test missed: a practice test's copies (0163), or on a published paper
  // the friends an invite links them to (0166). Service role, because a
  // friend's attempts are their rows; the loader answers only for an attempt
  // this student owns, and gives null when nobody is linked, so most mock
  // results pay three small reads and show nothing.
  // Best-effort: a failure costs the card, not the result.
  const together = await loadTogetherCard(createSupabaseAdminClient(), user.id, params.attemptId).catch((e) => {
    console.error("practice together card failed", e);
    return null;
  });

  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <p className="text-sm text-muted-foreground">{displayMockTitle(mock.title)}</p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight">Your result</h1>
        {res.status === "expired" && (
          <p className="mt-1 text-sm text-amber-600">Time ran out, so the test was auto-submitted.</p>
        )}

        <PulseRefresh />
        <CelebrateOnMount messages={pathDone} message={milestone !== null ? milestoneMessage(milestone, "mock") : null} />

        <ScoreCard
          headline={headline}
          score={summary.score}
          maxScore={summary.maxScore}
          correct={summary.correct}
          partial={summary.partial}
          wrong={summary.wrong}
          skipped={summary.skipped}
          sections={sections}
          delta={delta}
          elapsed={elapsed}
          fixHref={fixHref}
          mockSlug={mock.slug}
          practice={mock.scope === "custom"}
        />

        {/* Value before asks (2026-10-11): what to fix sits straight under the
            score; the rating, Share and the notification ask follow it, and
            all three stay above the review, which on a 150-question paper is
            the bottom of the page and would bury them. */}
        {/* A fair full paper gets "How to raise your score"; anything else keeps "What to fix next" (lib/mocks/scorePlan). */}
        {plan ? (
          <ScorePlanCard plan={plan} attemptId={params.attemptId} progressHref={progressHref} />
        ) : (
          report && <Findings report={report} progressHref={progressHref} />
        )}
        {givenBack && <GivenBackCard data={givenBack} progressHref={givenBackHref} />}

        {together && <TogetherCard state={together} />}

        <MockFeedback
          attemptId={params.attemptId}
          initialRating={feedback?.rating ?? null}
          initialComment={feedback?.comment ?? null}
        />

        {/* The distribution loop: a finished mock is the moment a student has
            something worth passing on. Offer only, never a gate, never
            rewarded. See ShareResult + lib/mocks/share.ts. */}
        {/* A practice test's own link opens for nobody else, so it has no
            share card (its send-to-a-friend box was removed 2026-11-16). */}
        {mock.scope !== "custom" && (
          <ShareResult
            slug={mock.slug}
            title={mock.title}
            score={summary.score}
            maxScore={summary.maxScore}
          />
        )}

        {/* One ask per screen: push first, the WhatsApp card as its fallback
            (PushOptIn renders it when this browser cannot push) or on a later
            visit. See lib/profile/push.ts. */}
        {ask.push ? (
          <PushOptIn vapidKey={process.env.VAPID_PUBLIC_KEY ?? ""}>{ask.whatsapp && <WhatsappOptIn />}</PushOptIn>
        ) : (
          ask.whatsapp && <WhatsappOptIn />
        )}

        <h2 className="mt-8 text-lg font-semibold">Review your answers</h2>
        {trapLine && (
          <div className="mt-2">
            <TrapLine text={trapLine} />
          </div>
        )}
        <ReviewFilterShell
          items={res.review!.items.map((i) => ({ position: i.position, verdict: i.verdict, partial: i.partial, trap: i.trap }))}
        >
          <QuestionLangDefaultProvider value={examDefaultLang(getExamByName(mock.examName))}>
            <AttemptReviewList
              items={res.review!.items}
              supabaseUrl={supabaseUrl}
              pace={{ durationSecs: mock.durationSecs, totalQuestions: mock.totalQuestions }}
              diagnosable={diagnosable}
            />
          </QuestionLangDefaultProvider>
        </ReviewFilterShell>

        {/* After the review, not beside the difficulty rating: one ask at a time. */}
        {showNps && (
          <div className="mt-8">
            <NpsCard />
          </div>
        )}
      </main>
    </>
  );
}

/** Whether to ask the 0 to 10 question here (needsNps, the /me rule). A failed read asks nothing. */
async function npsDue(
  db: ReturnType<typeof createSupabaseServerClient>,
  userId: string,
  history: Parameters<typeof summarizeUserMocks>[0]
): Promise<boolean> {
  const lastNpsAt = await getLastNpsAt(db, userId).catch(() => undefined);
  if (lastNpsAt === undefined) return false;
  return needsNps({ completedMocks: summarizeUserMocks(history).completed, lastNpsAt, now: Date.now() });
}

/**
 * The findings card's data, and it is BEST-EFFORT ON PURPOSE.
 *
 * `get_own_performance` returns the student's whole answer history, so it is
 * both the most expensive read on this page and the most likely to fail on a
 * slow database. The score and the review below are the page's reason to exist
 * and they are already in hand by this point — losing the diagnosis must not
 * cost the student their result, so a failure logs at the boundary and renders
 * nothing. Same discipline as the activity writer, which never blocks the
 * action it is recording.
 *
 * PEER RATES, QUESTION LEVEL ONLY (ENGAGEMENT_SPEC.md C4, the user's decision
 * 2026-09-24). question_item_stats is staff-read by RLS, so this is the one
 * SERVICE-ROLE read on a student page — scoped to the ids of THIS attempt's
 * questions and pooled at read time by readPeerAccuracy, the same read the
 * report email makes. It says "62% of students got this right" about a
 * QUESTION; it never says anything about a person, which is the line the
 * engagement gate draws. Best-effort like the rest of this loader.
 */
async function loadFindings(
  attemptId: string,
  mockSlug: string,
  flaggedIds: readonly string[]
): Promise<{ report: MockReport | null; plan: ScorePlan | null; givenBack: ResultGivenBack | null }> {
  try {
    const payload = await getOwnPerformance();
    if (!payload) return { report: null, plan: null, givenBack: null };
    // "Marks you gave back" (2026-12-03, lib/performance/answerOrSkip): penalty papers only.
    const givenBack = resultGivenBack(payload, attemptId, flaggedIds);
    const mine = payload.facts.filter((f) => f.a === attemptId).map((f) => f.q);
    const admin = createSupabaseAdminClient();
    const peer = await readPeerAccuracy(admin, mine).catch(() => new Map());
    const report = buildMockReport(payload, attemptId, peer, new Date());
    // "How to raise your score" (2026-11-10): the exam's chapter weights, read once a day per exam.
    // Best-effort: a failed read means no plan, and the page shows the findings card as before.
    let plan: ScorePlan | null = null;
    try {
      const { data } = await admin.from("mock_tests").select("exam_id").eq("slug", mockSlug).maybeSingle();
      const weights = data?.exam_id ? await loadChapterWeights(data.exam_id as string) : [];
      plan = buildScorePlan({ payload, attemptId, peer, weights });
    } catch (e) {
      console.error("mock result score plan failed", e);
    }
    return { report, plan, givenBack };
  } catch (e) {
    console.error("mock result findings failed", e);
    return { report: null, plan: null, givenBack: null };
  }
}
