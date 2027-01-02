import Link from "next/link";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import AppHeader from "@/components/AppHeader";
import PerformanceBody from "@/components/performance/PerformanceBody";
import { getSessionUser } from "@/lib/auth";
import { getOwnPerformance, getOwnPracticeEvidence } from "@/lib/performance/service";
import { latestEvidenceExam, withPractice } from "@/lib/performance/practice";
import { practiceSoFar } from "@/lib/performance/practiceSoFar";
import PracticeSoFarCard from "@/components/performance/PracticeSoFarCard";
import { getTaxonomyLinks } from "@/lib/performance/taxonomy";
import { EMPTY_TAXONOMY_LINKS, type TaxonomyLinks } from "@/lib/performance/links";
import { buildPerformance } from "@/lib/performance/compute";
import { buildLaneNav } from "@/lib/performance/laneNav";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getPremiumLimits, premiumPassCta } from "@/lib/billing/premiumLimits";
import { projectionAccess } from "@/lib/performance/projectionAccess";
import { projectionReady } from "@/lib/performance/projectionView";
import ProjectionGate from "@/components/performance/ProjectionGate";
import { logActivityOnce } from "@/lib/activity/service";
import { surfaceViewedEvent } from "@/lib/activity/views";
import type { SupabaseClient } from "@supabase/supabase-js";
import StarterCard from "@/components/performance/StarterCard";
import { pickStarter } from "@/lib/performance/starter";
import { loadLastPractisedChapter, loadStarterCatalogue } from "@/lib/performance/starterQuery";
import { profileFieldsFromRow } from "@/lib/header-session";
import { EXAM_REGISTRY, getExamBySlug, isBoardExam, resolveBoardHref } from "@/lib/exam/examContext";
import AnswerSheetsCard from "@/components/answerSheets/AnswerSheetsCard";
import { listOwnSubmissions } from "@/lib/answerSheets/query";
import { cardSheetRows } from "@/lib/answerSheets/sheetRows";
import MeHeader from "@/components/me/MeHeader";
import { loadMeHeader } from "@/lib/me/header";
import { performanceFocus } from "@/lib/me/focus";
import { getExamIdMap } from "@/lib/exam/examIdMap";
import { mockCatalogueHref } from "@/lib/exam/examLinks";
import RecentPapers from "@/components/me/RecentPapers";
import AttemptsTrend from "@/app/mock/attempts/AttemptsTrend";
import { laneTrendKey, subjectKey, subjectLabel, trendFor } from "@/lib/mocks/attemptHistory";
import { getUserAttempts } from "@/lib/mocks/query";
import { summarizeUserMocks } from "@/lib/mocks/perf";
import AnswerOrSkipCard from "@/components/performance/AnswerOrSkipCard";
import { answerOrSkip } from "@/lib/performance/answerOrSkip";

/**
 * A student's own performance diagnosis — the same readout staff have had since
 * migration 0099, now shown to the person it is about.
 *
 * WHY THE STUDENT SEES THE WHOLE THING, not a softened subset: CLAUDE.md's
 * engagement gate makes metacognition a principle — "every metric we track is
 * shown to the student in plain language". A diagnosis that hides its weakest
 * findings is not kinder, it is less useful, and the student is the only person
 * who can act on them.
 *
 * Per-attempt, per-student data behind a login: never cached, never indexed.
 */
export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Your performance",
  robots: { index: false },
};

type Search = { exam?: string; subject?: string };

export default async function OwnPerformancePage(props: { searchParams: Promise<Search> }) {
  const searchParams = await props.searchParams;
  const user = await getSessionUser();
  if (!user) redirect("/login?next=/performance");

  const now = new Date();
  const db = createSupabaseServerClient();
  // ROUND 1: every read that needs nothing from another, at once (2026-11-08:
  // the page ran them one after another, six database round trips).
  const [payload, header, , limits, ownSheets, attempts] = await Promise.all([
    getOwnPerformance(),
    // The header (greeting, exams, focus).
    getExamIdMap().then((ids) => loadMeHeader(db, user, ids, { now })),
    // Who has opened this page was never recorded; now once a day.
    logActivityOnce(db, user.id, surfaceViewedEvent(user.id, "performance", now)),
    // The projected score's free trial (migration 0134, owner 2026-10-05).
    getPremiumLimits(db),
    // Board papers written on paper and checked by hand (migration 0153). Read
    // with the student's own session: the tables only return their own sheets.
    listOwnSubmissions(db),
    // "Papers you sat" (moved from Home, 2026-11-08). A failed read shows none.
    getUserAttempts(db, user.id).catch((e: unknown) => {
      console.error("performance attempts read failed", e instanceof Error ? e.message : e);
      return [];
    }),
  ]);
  if (!payload) redirect("/login?next=/performance");

  const built = buildPerformance(payload, now);
  // The papers list follows the exam focus, as Home's did.
  const focusSlug = header.focus.selected;
  const shownAttempts = focusSlug ? attempts.filter((a) => a.examSlug === focusSlug) : attempts;

  // Past the trial, or before it is revealed, the projection is LEFT OUT of
  // what this page renders, so it never reaches the browser: a real lock, not
  // a hidden card.
  const access = projectionAccess({
    trialDays: limits?.projectionTrialDays ?? null,
    hasPass: limits?.hasPass ?? false,
    startedAt: limits?.projectionStartedAt ?? null,
    now,
  });
  const locked = access.kind === "not_started" || access.kind === "expired";
  const perf = locked
    ? { ...built, lanes: built.lanes.map((l) => ({ ...l, projection: null })) }
    : built;
  // The exam focus (2026-11-08): a two-exam student's chosen exam opens here,
  // and the header's chips stand in for the page's own exam row. A link that
  // names an exam still wins.
  const satExams = [...new Set(perf.lanes.map((l) => l.exam))];
  const focusExams = header.focus.switchable
    ? header.focus.options.flatMap((slug) => getExamBySlug(slug)?.examName ?? [])
    : [];
  const pf = performanceFocus({
    satExams,
    focusExams,
    filterExamName: header.focus.filterExamName,
    urlExam: searchParams.exam,
  });
  const nav = buildLaneNav(perf.lanes, perf.summary.latest?.exam ?? null, {
    exam: pf.exam,
    subject: searchParams.subject,
  });
  // The exam a chip asked for: a tap under All (`?exam=`), else the focus.
  const chosenExam =
    searchParams.exam && focusExams.includes(searchParams.exam) ? searchParams.exam : header.focus.filterExamName;
  const focusExam = pf.noPaperFor ? EXAM_REGISTRY.find((e) => e.examName === pf.noPaperFor) : null;
  // Offer the lock only on a lane that HAD a projection to hide, and one worth
  // showing (2026-12-08): under a quarter of the marks tested it is mostly
  // zeros, so no trial day is spent on it and no lock card offers it.
  const hadProjection = locked
    ? built.lanes.some(
        (l) => l.exam === nav.selected?.exam && l.subject === nav.selected?.subject && projectionReady(l.projection)
      )
    : false;
  const showGate = hadProjection && (access.kind === "not_started" || access.kind === "expired");
  const projectionNote =
    access.kind === "trial"
      ? `Free for ${access.daysLeft === 1 ? "1 more day" : `${access.daysLeft} more days`}.`
      : undefined;

  // ROUND 2: the reads that need round 1, at once.
  // No paper to report on, here or in the exam in focus: read their practice.
  const noPaper = built.summary.graded === 0 || Boolean(pf.noPaperFor);
  const [pass, links, starter, practice] = await Promise.all([
    showGate && access.kind === "expired" ? premiumPassCta() : Promise.resolve(null),
    nav.selected
      ? getTaxonomyLinks(nav.selected.exam, nav.selected.subject)
      : Promise.resolve<TaxonomyLinks>(EMPTY_TAXONOMY_LINKS),
    // Two in three active students have no graded paper (2026-10-06); for them
    // the page offers one short test instead of a blank box. Read only then.
    built.summary.graded === 0 ? loadStarterCard(db, user.id) : Promise.resolve(undefined),
    noPaper ? getOwnPracticeEvidence() : Promise.resolve(null),
  ]);
  const projectionLocked = showGate ? <ProjectionGate state={access} pass={pass} /> : undefined;

  const soFar = practice
    ? practiceSoFar(
        withPractice(payload, built, practice, now).lanes,
        chosenExam,
        latestEvidenceExam(built, practice)
      )
    : null;
  const practiceCard = soFar ? (
    <PracticeSoFarCard
      data={soFar}
      examLabel={EXAM_REGISTRY.find((e) => e.examName === soFar.exam)?.displayName ?? soFar.exam}
    />
  ) : undefined;

  // Answer or skip (2026-12-03): the subject on screen, penalty papers only.
  const aos = nav.selected ? answerOrSkip(payload, nav.selected.exam, nav.selected.subject) : null;
  if (aos) {
    const seen = surfaceViewedEvent(user.id, "answer_or_skip", now);
    await logActivityOnce(db, user.id, {
      ...seen,
      dedupeKey: `${seen.dedupeKey}:progress`,
      metadata: {
        ...seen.metadata,
        action: "shown",
        where: "progress",
        tryMore: aos.tryMore.length,
        costing: aos.costing.length,
        quick: aos.quick.length,
      },
    });
  }

  const sheets = cardSheetRows(ownSheets, { kind: "self" });
  // The marks line for the subject on screen (2026-11-10): that subject's
  // paper, its last few finished full papers with the same total.
  const trendKey = nav.selected ? laneTrendKey(attempts, nav.selected) : null;
  const trend = trendKey ? trendFor(attempts, trendKey) : null;
  const trendOf = trendKey ? attempts.find((a) => subjectKey(a) === trendKey) : undefined;

  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-5xl space-y-8 px-4 py-6 sm:px-6 sm:py-8">
        <MeHeader
          data={header}
          active="progress"
          readOnly={false}
          examPage={{
            path: "/performance",
            shownExam: pf.noPaperFor ?? nav.selectedExam ?? chosenExam ?? soFar?.exam ?? null,
            extraExams: satExams,
          }}
        />

        {pf.noPaperFor && focusExam ? (
          <>
            <NoPaperFor examName={focusExam.displayName} href={mockCatalogueHref(focusExam.slug)} />
            {practiceCard}
          </>
        ) : (
          <PerformanceBody
            perf={perf}
            nav={nav}
            links={links}
            basePath="/performance"
            viewer="self"
            projectionLocked={projectionLocked}
            projectionNote={projectionNote}
            starter={starter}
            practice={practiceCard}
            showExamRow={pf.showExamRow && !header.focus.switchable}
            trend={
              trend && trendOf ? (
                <AttemptsTrend
                  label={subjectLabel(trendOf.examSlug, trendOf.examName, trendOf.paperCode)}
                  trend={trend}
                  className=""
                />
              ) : undefined
            }
            answerOrSkip={
              aos && nav.selected ? (
                <AnswerOrSkipCard data={aos} exam={nav.selected.exam} subject={nav.selected.subject} links={links} />
              ) : undefined
            }
            headerAction={allPapers("bg-white/10 text-white ring-1 ring-white/25 hover:bg-white/20")}
          />
        )}
        <RecentPapers
          mocks={summarizeUserMocks(shownAttempts)}
          attempts={shownAttempts}
          browseHref={focusSlug ? mockCatalogueHref(focusSlug) : "/mock"}
        />
        <AnswerSheetsCard rows={sheets.rows} more={sheets.more} />
      </main>
    </>
  );
}

/** The focus exam has no marked paper, though another exam does: say so, and
 *  offer that exam's papers. The header's exam row has the others. */
function NoPaperFor({ examName, href }: { examName: string; href: string }) {
  return (
    <section className="rounded-xl border bg-card p-6">
      <h2 className="font-semibold">No marked {examName} paper yet</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Sit one {examName} paper and this page shows your score, chapters and mistakes for it. Your other
        exams are in the row above.
      </p>
      <Link
        prefetch={false}
        href={href}
        className="mt-4 inline-flex h-10 items-center gap-1.5 rounded-md bg-brand px-4 text-sm font-medium text-brand-foreground transition-colors hover:bg-brand/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        See {examName} papers
        <ArrowRight className="h-4 w-4" aria-hidden />
      </Link>
    </section>
  );
}

/** The "All your papers" link, styled for the band or for the plain header. */
function allPapers(tone: string) {
  return (
    <Link
      // Not prefetched: /mock/attempts is a per-user server render, and a
      // link in the viewport would run it whether or not it is tapped.
      prefetch={false}
      href="/mock/attempts"
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${tone}`}
    >
      All your papers
      <ArrowRight className="h-3.5 w-3.5" aria-hidden />
    </Link>
  );
}

/** The empty page's offer: the student's exams, last practised chapter and the published tests. */
async function loadStarterCard(db: SupabaseClient, userId: string) {
  const [{ data: profile }, lastChapterId, catalogue] = await Promise.all([
    // Own-row read through the student's session (RLS, migration 0045).
    db.from("student_profiles").select("stage, target_exams").eq("user_id", userId).maybeSingle(),
    loadLastPractisedChapter(db, userId),
    loadStarterCatalogue(),
  ]);
  const { targetExams } = profileFieldsFromRow(profile);
  const starter = pickStarter({ targetExams, lastChapterId, ...catalogue });
  const exam = starter.kind === "not-yet" ? getExamBySlug(starter.examSlug) : null;
  return (
    <StarterCard
      starter={starter}
      examName={exam?.displayName ?? null}
      boardHref={exam && isBoardExam(exam.slug) ? resolveBoardHref(exam.slug) : null}
    />
  );
}
