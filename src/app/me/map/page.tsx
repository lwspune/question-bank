import type { Metadata } from "next";
import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { ArrowRight, Map as MapIcon, Target, Timer } from "lucide-react";
import AppHeader from "@/components/AppHeader";
import { getSessionUser } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { logActivityOnce } from "@/lib/activity/service";
import { surfaceViewedEvent } from "@/lib/activity/views";
import { getOwnPerformance, getOwnPracticeEvidence } from "@/lib/performance/service";
import { buildPerformance } from "@/lib/performance/compute";
import { latestEvidenceExam, withPractice } from "@/lib/performance/practice";
import { buildMasteryMap, type Band } from "@/lib/performance/masteryMap";
import MapTileCard, { BAND_DOT, BAND_LABEL } from "@/components/performance/MapTile";
import { cn } from "@/lib/utils";
import { drillHref } from "@/lib/drill/from";
import { isIntlHost } from "@/lib/sites/intl";
import { forSite } from "@/lib/sites/siteScope";
import MeHeader from "@/components/me/MeHeader";
import { getExamIdMap } from "@/lib/exam/examIdMap";
import { loadMeHeader } from "@/lib/me/header";
import { mapExamFor } from "@/lib/me/progress";
import { segments } from "@/lib/me/charts";
import SegmentBar from "@/components/me/SegmentBar";
import { buildMapNav, focusExamRow } from "@/lib/me/mapNav";
import { getExamBySlug } from "@/lib/exam/examContext";
import { subjectSyllabus } from "@/lib/me/syllabus";
import { rankNotStarted } from "@/lib/me/startNext";
import { loadChapterWeights } from "@/lib/me/startNextServer";
import { listAllChapterRows, type ExamChapterIndexRow } from "@/lib/questions/landing";
import SyllabusLine from "@/components/me/SyllabusLine";
import NotStartedList from "@/components/me/NotStartedList";

/**
 * `/me/map` — the mastery map. ENGAGEMENT_SPEC.md B1.
 *
 * Chapter tiles in a two-column grid, one dot per subtopic, coloured by the
 * band the performance core computes, shaped to be SEEN on a phone. Since
 * 2026-11-06 (migration 0221) the bands count PRACTICE answers too (bank,
 * board, question of the day, drill), the latest answer per question, so a
 * fixed mistake moves its dot and a student who has only practised has a map.
 * /performance stays the report on papers alone (lib/performance/practice.ts
 * says why). The drill's end screen links here.
 *
 * ONE EXAM AND ONE SUBJECT AT A TIME, chosen by the same `?exam=&subject=`
 * links /performance uses (buildLaneNav, widened by lib/me/mapNav to the
 * subjects of the student's exams they have not answered in), so the two
 * pages agree on what is selected. Nothing scrolls sideways.
 *
 * On www (2026-12-08, the four-tab cleanup) the subject opens with its chapter
 * line, Home's own row for it, and ends with EVERY chapter that line counts as
 * not started. The outcome tiles left: their numbers were Review's and this
 * page's own legend.
 *
 * Tiles expand with a native <details>: no client JS for a tap, keyboard and
 * screen-reader behaviour for free, and the page stays a server component
 * over a single RPC read. Per-student, never cached, never indexed.
 */
export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Your map",
  robots: { index: false },
};

type Search = { exam?: string; subject?: string };

export default async function MasteryMapPage(props: { searchParams: Promise<Search> }) {
  const searchParams = await props.searchParams;
  const user = await getSessionUser();
  if (!user) redirect("/login?next=/me/map");

  const now = new Date();
  const db = createSupabaseServerClient();
  // intl.pyqvault.com holds the international exams alone, www every other
  // exam (lib/sites/siteScope): each site's map is that site's lanes. On www
  // the map is the student's Map tab (2026-11-23; before, Chapters under
  // Progress); intl has no Home or Papers, so it keeps its own header.
  const intl = isIntlHost((await headers()).get("host"));
  const [payload, practice, header] = await Promise.all([
    getOwnPerformance(),
    getOwnPracticeEvidence(),
    intl ? Promise.resolve(null) : getExamIdMap().then((ids) => loadMeHeader(db, user, ids, { now })),
  ]);
  if (!payload) redirect("/login?next=/me/map");
  await logActivityOnce(db, user.id, surfaceViewedEvent(user.id, "map", now));

  const perf = withPractice(payload, buildPerformance(payload, now), practice, now);
  const lanes = forSite(perf.lanes, (l) => l.exam, intl);
  const laneExams = [...new Set(lanes.map((l) => l.exam))];
  // The map follows the exam focus, as Papers does (lib/me/progress mapExamFor).
  const mf = mapExamFor({
    laneExams,
    focusExamName: header?.focus.filterExamName ?? null,
    urlExam: searchParams.exam,
  });
  // Every chapter of the student's exams (their chosen ones and any they have
  // answered in), from the PYQs pages' daily copy. www only; a failed read
  // leaves the map as the lanes alone, as on intl.
  const index: ExamChapterIndexRow[] = header
    ? await listAllChapterRows()
        .then((rows) => {
          const chosen = new Set<string>(header.focus.options);
          return rows.filter((c) => chosen.has(c.examSlug) || laneExams.includes(c.examName));
        })
        .catch((e: unknown) => {
          console.error("map chapter index read failed", e instanceof Error ? e.message : e);
          return [];
        })
    : [];
  // The Focus chips as the header shows them (2+ exams), so the Map's exam
  // row under "All" is those exams by those labels, not every exam answered in.
  const labelOf = new Map((header?.examLinks ?? []).map((l) => [l.slug, l.label]));
  const focusChips =
    header && header.focus.switchable
      ? header.focus.options.flatMap((slug) => {
          const e = getExamBySlug(slug);
          return e ? [{ examName: e.examName, label: labelOf.get(slug) ?? e.displayName }] : [];
        })
      : [];
  const latestExam = latestEvidenceExam(perf, practice);
  let nav = buildMapNav({ lanes, latestExam, want: { exam: mf.exam, subject: searchParams.subject }, index });
  // No link named an exam and the map's own pick is outside Focus: open the
  // first Focus exam instead, so the lit pill is one of the row's.
  const firstRow = focusExamRow({ navExams: nav.exams, focus: focusChips, selectedExam: nav.selectedExam });
  if (!mf.exam && firstRow.defaultExam && firstRow.defaultExam !== nav.selectedExam) {
    nav = buildMapNav({ lanes, latestExam, want: { exam: firstRow.defaultExam, subject: searchParams.subject }, index });
  }
  const examRow = focusExamRow({ navExams: nav.exams, focus: focusChips, selectedExam: nav.selectedExam });
  const lane = nav.selected?.lane ?? null;
  const map = lane ? buildMasteryMap(lane) : null;
  const line =
    nav.selected && nav.selectedExam
      ? subjectSyllabus({ lanes, chapters: index, exam: nav.selectedExam, subject: nav.selected.subject })
      : null;
  // "Not started" (2026-12-08): every chapter the line counts as not started,
  // ranked by what it is worth in the exam's published papers.
  const examId = index.find((c) => c.examName === nav.selectedExam)?.examId;
  const notStarted =
    line && nav.selected && examId
      ? rankNotStarted(
          line.notStartedChapters,
          (await loadChapterWeights(examId)).filter((w) => w.subject === nav.selected!.subject)
        )
      : [];

  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-3xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        {header ? (
          <>
            <MeHeader data={header} active="map" readOnly={false} />
            <p className="text-sm text-muted-foreground">
              Every chapter of your exam, by how you score on it, in papers and in practice. Fixing mistakes
              moves the dots.
            </p>
          </>
        ) : (
          <header className="flex items-start gap-3">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand-accent">
              <MapIcon className="h-5 w-5" aria-hidden />
            </span>
            <div className="min-w-0">
              <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">Your map</h1>
              <p className="text-sm text-muted-foreground">
                Every subtopic you have answered questions on, in papers or in practice. Fixing mistakes moves the dots.
              </p>
            </div>
          </header>
        )}

        {!nav.selected || !nav.selectedExam ? (
          <EmptyState />
        ) : (
          <>
            {/* Exam, then subject — the same two-row picker /performance uses. */}
            {mf.showExamRow && examRow.pills.length > 1 && (
              <nav aria-label="Exam" className="flex flex-wrap gap-2">
                {examRow.pills.map((p) => (
                  <PickLink
                    key={p.exam}
                    href={`/me/map?exam=${encodeURIComponent(p.exam)}`}
                    active={p.exam === nav.selectedExam}
                  >
                    {p.label}
                  </PickLink>
                ))}
              </nav>
            )}
            {nav.subjects.length > 1 && (
              <nav aria-label="Subject" className="flex flex-wrap gap-2">
                {nav.subjects.map((s) => (
                  <PickLink
                    key={s.subject}
                    href={`/me/map?exam=${encodeURIComponent(nav.selectedExam!)}&subject=${encodeURIComponent(s.subject)}`}
                    active={s.subject === nav.selected?.subject}
                  >
                    {s.subject}
                  </PickLink>
                ))}
              </nav>
            )}

            {line ? (
              <SyllabusLine subject={nav.selected.subject} line={line} />
            ) : (
              map && (
                // intl, or a failed index read: the subtopic summary as before
                // (2026-11-10), one bar in the dots' own colours, best first.
                <div className="space-y-2">
                  <SegmentBar
                    parts={segments(SUMMARY_ORDER.map((b) => ({ key: b, n: map.totals[b] })))}
                    colorOf={BAND_DOT}
                    size="lg"
                  />
                  <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground" aria-label="Legend">
                    {SUMMARY_ORDER.map((b) => (
                      <li key={b} className="inline-flex items-center gap-1.5">
                        <span className={cn("inline-block h-2.5 w-2.5 rounded-full", BAND_DOT[b])} aria-hidden />
                        <span className="tabular-nums text-foreground">{map.totals[b]}</span> {BAND_LABEL[b]}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            )}

            {map ? (
              <section aria-labelledby={line ? "started-heading" : undefined} className="space-y-3">
                {line && (
                  <h2 id="started-heading" className="text-sm font-semibold tracking-tight">
                    Chapters you have started
                  </h2>
                )}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {map.tiles.map((t) => (
                    <MapTileCard key={t.chapter} tile={t} />
                  ))}
                </div>
                {line && (
                  <p className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground" aria-label="Dots">
                    <span>Dots are subtopics:</span>
                    {SUMMARY_ORDER.map((b) => (
                      <span key={b} className="inline-flex items-center gap-1.5">
                        <span className={cn("inline-block h-2.5 w-2.5 rounded-full", BAND_DOT[b])} aria-hidden />
                        {BAND_LABEL[b]}
                      </span>
                    ))}
                  </p>
                )}
              </section>
            ) : (
              <p className="text-sm text-muted-foreground">
                You haven&apos;t answered anything in {nav.selected.subject} yet. Pick a chapter below to start.
              </p>
            )}

            <NotStartedList chapters={notStarted} exam={nav.selectedExam} subject={nav.selected.subject} />

            {map && (
              <p className="text-xs text-muted-foreground">
                Bands use the same thresholds as your performance page: under 50% is to fix, 70% and above is
                mastered, and a subtopic needs three judged answers before it is called either. A question you
                answer more than once counts by your latest answer, and recent answers count more.
              </p>
            )}
          </>
        )}
      </main>
    </>
  );
}

/** The summary bar and its legend, best first: a bar that opens on red reads as a verdict. */
const SUMMARY_ORDER: readonly Band[] = ["mastered", "mid", "weak", "unknown"];

function PickLink({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      // Each pill is a full per-user server render of this page; never prefetch
      // them — the 2026-09-15 /performance outage was exactly this shape.
      prefetch={false}
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "inline-flex h-9 items-center rounded-full border px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        active ? "border-brand-accent bg-brand/10 text-brand-accent" : "hover:bg-accent"
      )}
    >
      {children}
    </Link>
  );
}

function EmptyState() {
  return (
    <div className="rounded-2xl border bg-card p-6 text-center">
      <p className="font-semibold">No map yet</p>
      <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
        The map is drawn from the questions you answer, in papers and in practice. Answer a few and their
        subtopics appear here.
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
          href={drillHref("map")}
          prefetch={false}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border px-6 text-base font-medium transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <Target className="h-5 w-5" aria-hidden />
          Fix your mistakes
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    </div>
  );
}
