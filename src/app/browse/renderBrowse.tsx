import Link from "next/link";
import { redirect } from "next/navigation";
import { Inbox } from "lucide-react";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { PageIdentity } from "@/lib/auth-identity";
import { paperKey } from "@/lib/export/freePaper";
import { offerForNeed, passCta } from "@/lib/billing/plans";
import { downloadScopesFor } from "@/lib/billing/passScope";
import { listActivePlansCached } from "@/lib/billing/plansQuery";
import { getCachedPyqYears } from "@/lib/exam/bankYears";
import { yearsSource } from "@/lib/questions/browseSharedReads";
import {
  listExams,
  listSubjects,
  listChapters,
  listSubtopics,
  getExamNameById,
  getExamIdByName,
} from "@/lib/questions/taxonomy";
import {
  examAltLang,
  examDefaultLang,
  getExamByName,
  isPracticeOnlyExam,
  getExamBySlug,
  isExamSlug,
} from "@/lib/exam/examContext";
import { shouldScopeToPracticeOnlyCookieExam } from "@/lib/questions/browseDefaults";
import AppHeader from "@/components/AppHeader";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import {
  parseFilters,
  buildSearchParams,
  type Filters,
} from "@/lib/questions/filters";
import { queryQuestions, DEFAULT_PAGE_SIZE, type QueryResult } from "@/lib/questions/query";
import {
  shouldShowBrowseLanding,
  buildExamStarters,
  pickStarterChapters,
} from "@/lib/questions/browseLanding";
import { getDefaultViewCountsByExam } from "@/lib/questions/defaultViewCounts";
import {
  mixedFormatExamIds,
  shouldShowFormatFilter,
} from "@/lib/questions/formatMix";
import { getExamCatalogForRender } from "@/lib/exam/allExamStats";
import { getExamIdMap } from "@/lib/exam/examIdMap";
import { QuestionLangSwitch } from "@/components/i18n/BilingualText";
import { QuestionLangDefaultProvider } from "@/lib/i18n/QuestionLangDefault";
import { altLangOfAny } from "@/lib/i18n/bilingual";
import { listChapterLandings } from "@/lib/questions/landing";
import { INTL_EXAMS, WWW_ORIGIN, intlOriginFor, isIntlHost } from "@/lib/sites/intl";
import { examsForSite, isNicheExam } from "@/lib/sites/nicheExams";
import BrowseLanding from "./BrowseLanding";
import { mergeAndSortFacets, type FacetedOption } from "@/lib/questions/facets";
import { getResourceTagsForQuestions } from "@/lib/links/getResourceTagsForQuestions";
import FilterBar from "./FilterBar";
import MobileFilters from "./MobileFilters";
import QuestionList from "./QuestionList";
import { getItemStatsForQuestions } from "@/lib/itemStats/query";
import { fetchPapersOfQuestions, paperLinkMap, yearsOf } from "@/lib/questions/paperLinks";
import Pagination from "./Pagination";
import DownloadDialog from "./DownloadDialog";
import CartPill from "./CartPill";
import TeacherDownload from "@/components/teacher/TeacherDownload";
import TeacherPaperPill from "@/components/teacher/TeacherPaperPill";
import TeacherChatBar from "@/components/teacher/TeacherChatBar";
import TeacherHeader from "@/components/header/TeacherHeader";
import TeacherFooter from "@/components/footer/TeacherFooter";
import BackToNotes from "./BackToNotes";
import Hero from "./Hero";
import ActiveFilterChips from "./ActiveFilterChips";
import ChapterFixLine from "@/components/drill/ChapterFixLine";
import { CHAPTER_FIX_FROM } from "@/lib/drill/from";
import FitCoverageNote from "./FitCoverageNote";
import { fitCoverage } from "@/lib/relevance/fit";
import { TOP_PRINCIPLES } from "@/app/guide/nda-maths/_data/principles";

/**
 * The /browse page, as a function of the request rather than a reader of it
 * (2026-11-07). browse/page.tsx resolves every per-request fact (identity,
 * cookies, headers, the signed-in Supabase client) and passes them in; the
 * cached bare landing (/browse-start/<x>) passes a fixed signed-out request.
 * So this file must never read the request itself: that would make the cached
 * copy per-request again. tests/browse-landing-cache.test.ts pins it.
 */
export type BrowseRequest = {
  searchParams: Record<string, string | string[] | undefined>;
  identity: PageIdentity;
  host: string | null;
  country: string | null;
  /** The raw qb_exam cookie value. */
  qbExam: string | undefined;
  supabase: SupabaseClient;
  /** Signed-in, non-staff viewer holds a pass for this host's downloads. */
  hasDownloadPass: boolean;
  /** Whether this account's one free paper is still free for these filters; null when no account. */
  paperFree: ((paperKey: string | null) => Promise<boolean>) | null;
  /**
   * The teacher site (createquestionpaper.pyqvault.com, TEACHER_SITE_SPEC.md
   * Phase 2): the same view as a paper builder, with the teacher header,
   * download box and "Your paper", and nothing that leads to a student page.
   * `hasDownloadPass` then means the Teacher Plan.
   */
  teacher?: { isTeacher: boolean };
};

/** The whole query string, every value of every key, for a redirect that keeps it. */
function fullQuery(searchParams: Record<string, string | string[] | undefined>, examId?: string): string {
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(searchParams)) {
    if (v == null || (examId && k === "examId")) continue;
    for (const one of Array.isArray(v) ? v : [v]) sp.append(k, one);
  }
  if (examId) sp.set("examId", examId);
  const q = sp.toString();
  return q ? `?${q}` : "";
}

function paramsFromSearch(
  searchParams: Record<string, string | string[] | undefined>
): URLSearchParams {
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(searchParams)) {
    if (v == null) continue;
    sp.set(k, Array.isArray(v) ? v[0] : v);
  }
  return sp;
}

export default async function renderBrowse(req: BrowseRequest) {
  const searchParams = req.searchParams;
  // Public page: anon users are welcome. RLS scopes the question list.
  // isStaff (org member) unlocks the tagged sheet + "Add to paper"; any signed-in
  // account unlocks the paper/key downloads. canEditContent is superadmin-only
  // (migration 0056): the per-question "Edit" shows only for the platform admin.
  // All three, and the pass, are resolved by the caller (browse/page.tsx).
  const { isStaff, isSignedIn, canEditContent } = req.identity;
  // Each host sells its own passes (0206): www the Premium Pass, intl its exams'.
  const passSite = isIntlHost(req.host) ? "intl" : "pyqvault";
  const hasDownloadPass = req.hasDownloadPass;

  const rawParams = paramsFromSearch(searchParams);
  let filters = parseFilters(rawParams);

  // intl.pyqvault.com (2026-10-30): each host shows only its own exams. A bank
  // view of the other host's exam moves there, and a bare /browse on intl opens
  // its exam, since PYQ Vault's landing lists Indian exams.
  const host = req.host;
  const intl = isIntlHost(host);
  const teacher = req.teacher ?? null;
  if (intl && !filters.examId && INTL_EXAMS[0]) {
    const examId = await getExamIdByName(INTL_EXAMS[0].examName);
    if (examId) redirect(`/browse${fullQuery(searchParams, examId)}`);
  }
  if (filters.examId) {
    const examName = await getExamNameById(filters.examId);
    const isIntlExam = examName ? isNicheExam(examName) : false;
    if (intl && !isIntlExam) redirect(`${WWW_ORIGIN}/browse${fullQuery(searchParams)}`);
    const intlOrigin = !intl && !teacher && isIntlExam ? intlOriginFor(host) : null;
    if (intlOrigin) redirect(`${intlOrigin}/browse${fullQuery(searchParams)}`);
  }
  const supabase = req.supabase;
  // The pass the download dialog offers a non-staff viewer (null = none on sale).
  // The remembered price list (cleared on every price save), started now and
  // awaited after the main batch so it never adds a trip of its own.
  const plansPromise = isStaff || hasDownloadPass || teacher ? null : listActivePlansCached();

  // Practice-only exams (e.g. Foundation Course — no PYQ corpus) default the
  // kind filter to "practice" so the default view isn't an empty PYQ list.
  // Only when the user hasn't explicitly chosen a kind in the URL.
  if (filters.examId && !rawParams.has("kind")) {
    const examName = await getExamNameById(filters.examId);
    if (isPracticeOnlyExam(examName ?? undefined)) {
      filters = { ...filters, kind: "practice" };
    }
  }

  // Entry-path gap: a typed/bookmarked bare `/browse` (no examId) carries no
  // exam, so the practice-only default above can't fire even when the user's
  // active-exam cookie is a practice-only exam. Consult the cookie and, ONLY for
  // a practice-only exam, scope to it + default to Practice — mirroring what the
  // header "PYQs" tab does. A PYQ-first cookie leaves bare /browse untouched.
  else if (!filters.examId && !rawParams.has("kind")) {
    const raw = req.qbExam;
    const entry = isExamSlug(raw) ? getExamBySlug(raw) : null;
    if (
      shouldScopeToPracticeOnlyCookieExam({
        urlHasExamId: false,
        urlHasKind: false,
        cookieExamIsPracticeOnly: entry?.practiceOnly === true,
      }) &&
      entry
    ) {
      const examId = await getExamIdByName(entry.examName);
      if (examId) filters = { ...filters, examId, kind: "practice" };
    }
  }

  // The one free PAPER (0131, one paper since 0139): free when unused, or when
  // it was spent on these same filters, so the Answer Key of a paper taken free
  // stays free. Keyed on the FINAL filters (the cookie branch above can change
  // them) and looked up only for an account the pass would otherwise be
  // offered to. Started here, awaited with the plans, so it adds no round trip.
  // A Class 9-10 exam's paper needs the pass too (owner, 2026-11-05).
  const freePromise =
    isSignedIn && !isStaff && !hasDownloadPass && req.paperFree
      ? req.paperFree(paperKey({ filters: filters as unknown as Record<string, unknown> }))
      : null;

  // Facet RPC args — context-aware: chapter facets reflect all OTHER active
  // filters (so the chapter list shrinks as the user narrows difficulty/year),
  // and subtopic facets additionally respect the chapter selection.
  const facetArgs = {
    p_exam_id: filters.examId,
    p_subject_id: filters.subjectId,
    p_difficulties:
      filters.difficulties.length > 0 ? filters.difficulties : null,
    p_pyq_years: filters.pyqYears.length > 0 ? filters.pyqYears : null,
    p_q: filters.q || null,
    p_kind: filters.kind,
    // Without this the sidebar keeps printing the unfiltered total while the
    // list shows the filtered subset — ~13-25x out on the board exams. See
    // migration 0078.
    p_format: filters.format,
  };

  // The bare page (no filters, anonymous viewer) skips the question query
  // entirely and renders a cached starting panel instead. MEASURED: 48% of
  // /browse renders carry no filters, and that shape runs the ~2.1s unfiltered
  // id-query that produces 98% of this database's statement timeouts. Org
  // members keep the live list — their reads include own-org PRIVATE rows that
  // the PUBLIC-only cached catalog cannot see. See lib/questions/browseLanding.
  const showLanding = shouldShowBrowseLanding({ filters, isStaff });

  // The card chips need only the page's ids, so they are fetched the moment
  // queryQuestions knows them, alongside the rows rather than after them.
  // Failures degrade to the chapter-level chips, as before.
  let tagsPromise: Promise<Awaited<ReturnType<typeof getResourceTagsForQuestions>>> =
    Promise.resolve(new Map());
  // The same ids find the paper each question came from, for its source pill.
  let papersPromise: ReturnType<typeof fetchPapersOfQuestions> = Promise.resolve([]);
  const startTagLookup = (ids: string[]) => {
    tagsPromise = getResourceTagsForQuestions(supabase, ids).catch(() => new Map());
    papersPromise = fetchPapersOfQuestions(supabase, ids);
  };

  // Taxonomy (exams/subjects/chapters/subtopics) is cached — it's identical for
  // every visitor and only moves on an ingest. The facet RPCs and the question
  // query below are NOT cached: they're `security invoker`, so their results are
  // RLS-scoped per viewer. See src/lib/questions/taxonomy.ts.
  const [
    exams,
    subjects,
    chapters,
    subtopics,
    { data: chapterFacets },
    { data: subtopicFacets },
    { data: pyqYears },
    questionsResult,
    landing,
    examIdsBySlug,
  ] = await Promise.all([
    listExams(),
    filters.examId ? listSubjects(filters.examId) : Promise.resolve([]),
    filters.subjectId ? listChapters(filters.subjectId) : Promise.resolve([]),
    listSubtopics(filters.chapterIds),
    filters.subjectId
      ? supabase.rpc("get_chapter_facets", facetArgs)
      : Promise.resolve({
          data: [] as { chapter_id: string; q_count: number }[],
        }),
    filters.chapterIds.length > 0
      ? supabase.rpc("get_subtopic_facets", {
          p_chapter_ids: filters.chapterIds,
          ...facetArgs,
        })
      : Promise.resolve({
          data: [] as { subtopic_id: string; q_count: number }[],
        }),
    // The remembered signed-out year list for viewers who see PUBLIC only;
    // staff and the superadmin read live (they can see private questions).
    yearsSource({ isStaff, canEditContent }) === "cached"
      ? getCachedPyqYears()
          .then((data) => ({ data }))
          .catch(() => supabase.rpc("get_pyq_years"))
      : supabase.rpc("get_pyq_years"),
    showLanding
      ? Promise.resolve<QueryResult>({ totalCount: 0, rows: [] })
      : // Superadmins read the RAW pyq_note; everyone else gets it redacted in
        // the read layer, so the source blurb (a publisher, the founding org,
        // or how we derived the answer) never reaches the payload at all.
        queryQuestions(supabase, null, filters, DEFAULT_PAGE_SIZE, {
          includeRawProvenance: canEditContent,
          onPageIds: startTagLookup,
          withRepeatLines: true,
          withPassages: true,
        }),
    showLanding ? loadLandingPanel() : Promise.resolve(null),
    // slug → uuid, cached hourly and already paid for by the header. Needed
    // because /browse filters by examId while the registry is keyed by slug.
    getExamIdMap(),
  ]);

  // Hidden on the five exams that are 100% MCQ, where it could only be a no-op.
  // Sourced from EXAM_REGISTRY.mixedFormats, NOT a live count — the live count
  // is a 49k-row seq scan that exceeds the anon statement_timeout. See
  // lib/questions/formatMix.ts, and tests/format-mix-registry for the probe
  // that keeps the flag honest.
  const showFormat = shouldShowFormatFilter({
    mixedExamIds: mixedFormatExamIds(examIdsBySlug),
    examId: filters.examId,
    activeFormat: filters.format,
  });

  // On the landing branch the hero + header count come from the cached catalog
  // rather than the question query's `count: "exact"` — the SAME source the
  // homepage uses, so the two pages can no longer print different totals.
  const totalCount = landing?.totalPublicQuestions ?? questionsResult.totalCount;

  const totalPages = Math.max(1, Math.ceil(totalCount / DEFAULT_PAGE_SIZE));

  // Tier 1.5 — batched per-question tag fetch for QuestionCard backlinks.
  // Two parallel SELECTs against the principle + concept tag tables, started
  // by queryQuestions' onPageIds above so they run alongside the row fetch.
  // Never started on the landing branch or an empty page (no ids to tag, and
  // `.in("id", [])` is a PostgREST 400), so it stays an empty Map there.
  const resourceTags = await tagsPromise;
  const paperLinks = paperLinkMap(await papersPromise, yearsOf(questionsResult.rows));

  const downloadPass = plansPromise
    ? passCta(offerForNeed(await plansPromise, downloadScopesFor(passSite)[0], passSite, req.country))
    : null;
  const freeDownloadLeft = freePromise ? await freePromise : false;
  // The teacher site's download box: the Teacher Plan (or staff), else the free paper.
  const teacherAccess = {
    signedIn: isSignedIn,
    hasPlan: isStaff || hasDownloadPass,
    freeLeft: isSignedIn ? freeDownloadLeft : null,
  };

  // Pooled student performance, for the same 25 ids. STAFF ONLY — skipped
  // outright for anon and students, so the hot path and the cached landing
  // panel are untouched. That is a PERFORMANCE gate; the security boundary is
  // the RLS policy on `question_item_stats`, which admits org members and
  // superadmins and refuses everyone else independently of this line.
  const itemStats =
    landing || !isStaff
      ? undefined
      : await getItemStatsForQuestions(
          supabase,
          questionsResult.rows.map((r) => r.id)
        ).catch(() => undefined);

  const examOpts = examsForSite(exams ?? [], intl).map((e) => ({ id: e.id, name: e.name }));
  // A bilingual exam (MPSC prints Marathi + English, SSC and RAS Hindi +
  // English) offers a print-language choice in the download dialog. Registry
  // flag, not a count — see ExamEntry.
  const filteredExam = getExamByName(examOpts.find((e) => e.id === filters.examId)?.name);
  const examAlt = examAltLang(filteredExam);
  // The language the filtered exam's questions open in (UP Board: Hindi).
  const examLangDefault = examDefaultLang(filteredExam);
  // One page-level language switch, shown only where it can change something:
  // a bilingual exam is filtered, or some row on this page carries a
  // translation (an unfiltered page can mix exams). Every other page renders
  // unchanged.
  const switchAlt = questionsResult.rows.length > 0 ? (altLangOfAny(questionsResult.rows) ?? examAlt) : null;
  const subjectOpts = (subjects ?? []).map((s) => ({ id: s.id, name: s.name }));

  // Merge facet counts onto chapter and subtopic options. Both are sorted by
  // count desc and zero-count entries are hidden (per design — keeps the list
  // strategic, no "(0)" rows).
  const chapterFacetRows = (chapterFacets ?? []) as {
    chapter_id: string;
    q_count: number;
  }[];
  const subtopicFacetRows = (subtopicFacets ?? []) as {
    subtopic_id: string;
    q_count: number;
  }[];
  const chapterOpts: FacetedOption[] = mergeAndSortFacets(
    (chapters ?? []).map((c) => ({ id: c.id, name: c.name })),
    chapterFacetRows.map((f) => ({ id: f.chapter_id, count: f.q_count }))
  );
  const subtopicOpts: FacetedOption[] = mergeAndSortFacets(
    (subtopics ?? []).map((s) => ({
      id: s.id,
      name: s.name,
      orderIndex: s.order_index,
    })),
    subtopicFacetRows.map((f) => ({
      id: f.subtopic_id,
      count: f.q_count,
    }))
  );
  const pyqYearOpts = (pyqYears ?? []) as number[];

  const activeCount = countActiveFilters(filters);
  const filtered = activeCount > 0;

  // Recipe chips on the empty state are exam-scoped via the cookie-backed
  // active exam (independent of URL filters). Skipped entirely when any
  // filter is active.

  return (
    <QuestionLangDefaultProvider value={examLangDefault}>
      {teacher ? <TeacherHeader /> : <AppHeader />}
      <main className="mx-auto max-w-7xl px-4 pb-28 pt-8 sm:px-6 sm:pb-32">
        {!filtered && (
          <Hero totalPublicQuestions={landing ? landing.totalPublicQuestions : totalCount} teacher={!!teacher} />
        )}

        {/* Compact on purpose (2026-10-05): on a phone this block was ~205 px,
            about 28% of the first screen, before any question. Filtered, the
            heading IS the count (the chips below say what is filtered), and
            Filters + Download share one row. */}
        <header className="mb-3 flex flex-col gap-2.5 sm:mb-4 sm:flex-row sm:items-end sm:justify-between sm:gap-3">
          <div>
            <h2 className="text-lg font-semibold tracking-tight tabular-nums sm:text-2xl">
              {filtered
                ? `${totalCount.toLocaleString("en-IN")} question${totalCount === 1 ? "" : "s"}`
                : "All questions"}
            </h2>
            {/* The bare page's hero already prints the bank size. */}
            {!filtered && (
              <p className="mt-1 text-sm text-muted-foreground">
                Start with an exam below, or narrow it down with the filters.
              </p>
            )}
          </div>
          <div className="grid grid-cols-2 items-center gap-2 sm:flex sm:flex-wrap">
            {switchAlt && (
              <div className="col-span-2 sm:col-span-1">
                <QuestionLangSwitch alt={switchAlt} />
              </div>
            )}
            <div className="lg:hidden">
              <MobileFilters
                filters={filters}
                exams={examOpts}
                subjects={subjectOpts}
                chapters={chapterOpts}
                subtopics={subtopicOpts}
                pyqYears={pyqYearOpts}
                showFormat={showFormat}
                activeCount={activeCount}
              />
            </div>
            {teacher ? (
              filtered && <TeacherDownload source={{ filters }} count={totalCount} access={teacherAccess} />
            ) : (
              <DownloadDialog
                filters={filters}
                totalCount={totalCount}
                isSignedIn={isSignedIn}
                isStaff={isStaff}
                hasDownloadPass={hasDownloadPass}
                freeDownloadLeft={freeDownloadLeft}
                downloadPass={downloadPass}
                altLang={examAlt}
              />
            )}
          </div>
        </header>

        {filtered && (
          <ActiveFilterChips
            filters={filters}
            exams={examOpts}
            subjects={subjectOpts}
            chapters={chapterOpts}
            subtopics={subtopicOpts}
            principleNames={Object.fromEntries(
              TOP_PRINCIPLES.filter((p) => p.slug).map((p) => [p.slug as string, p.name])
            )}
            className="mb-4"
          />
        )}

        <FitCoverageNote
          coverage={fitCoverage(filters.fit, filters.chapterIds)}
          chapterName={(id) =>
            chapterOpts.find((c) => c.id === id)?.name ?? "this chapter"
          }
        />

        <div className="lg:grid lg:grid-cols-[18rem_1fr] lg:gap-8">
          <aside className="hidden lg:block">
            <div className="sticky top-20">
              <FilterBar
                filters={filters}
                exams={examOpts}
                subjects={subjectOpts}
                chapters={chapterOpts}
                subtopics={subtopicOpts}
                pyqYears={pyqYearOpts}
                showFormat={showFormat}
              />
            </div>
          </aside>

          <div className="min-w-0">
            {landing ? (
              <BrowseLanding
                exams={landing.exams}
                chapters={landing.chapters}
                chapterDirectoryCount={landing.chapterDirectoryCount}
                chosenSlug={isExamSlug(req.qbExam) ? req.qbExam : null}
                teacherSite={!!teacher}
              />
            ) : questionsResult.rows.length === 0 ? (
              <EmptyState filtered={filtered} />
            ) : (
              <>
              {/* Filtered to one chapter, signed in, mistakes waiting there
                  (2026-11-07): one line to fix them. Browser-only. */}
              {!teacher && filters.chapterIds.length === 1 && (
                <ChapterFixLine chapterId={filters.chapterIds[0]} from={CHAPTER_FIX_FROM.browse} className="mb-4" />
              )}
              <QuestionList
                questions={questionsResult.rows}
                pageOffset={(filters.page - 1) * DEFAULT_PAGE_SIZE}
                canEdit={canEditContent}
                supabaseUrl={process.env.NEXT_PUBLIC_SUPABASE_URL!}
                includeExam={!filters.examId}
                breadcrumbFixed={{
                  subject: Boolean(filters.subjectId),
                  chapter: filters.chapterIds.length === 1,
                  subtopic: filters.subtopicIds.length === 1,
                }}
                resourceTags={resourceTags}
                itemStats={itemStats}
                paperLinks={paperLinks}
                passageCut={questionsResult.cut}
                teacherSite={!!teacher}
              />
              </>
            )}

            {!landing && totalPages > 1 && (
              <Pagination
                currentPage={filters.page}
                totalPages={totalPages}
                buildHref={(p) =>
                  `/browse?${buildSearchParams({ ...filters, page: p }).toString()}`
                }
              />
            )}
          </div>
        </div>
      </main>
      {teacher ? (
        <>
          <TeacherPaperPill access={teacherAccess} isTeacher={teacher.isTeacher} raised />
          {/* Room under the page for the chat bar fixed at the bottom (Phase 3). */}
          <div className="h-28" aria-hidden />
          <TeacherFooter />
          <TeacherChatBar examId={filters.examId} signedIn={isSignedIn} />
        </>
      ) : (
        <>
          <BackToNotes />
          <CartPill
            isOrgMember={isStaff}
            download={{
              filters,
              totalCount,
              isSignedIn,
              isStaff,
              hasDownloadPass,
              freeDownloadLeft,
              downloadPass,
              altLang: examAlt,
            }}
          />
          <Footer />
        </>
      )}
    </QuestionLangDefaultProvider>
  );
}

function EmptyState({ filtered }: { filtered: boolean }) {
  return (
    <div className="rounded-xl border bg-card p-10 text-center shadow-sm sm:p-14">
      <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
        <Inbox className="h-6 w-6" aria-hidden />
      </div>
      <h2 className="mt-5 text-base font-semibold sm:text-lg">
        {filtered ? "No questions match" : "No questions yet"}
      </h2>
      <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
        {filtered
          ? "Try clearing chapters, widening difficulty, or removing the search term."
          : "Once an admin uploads an Excel file, questions will appear here."}
      </p>
      {filtered && (
        <Button asChild className="mt-5">
          <Link href="/browse">Clear filters</Link>
        </Button>
      )}
    </div>
  );
}

/**
 * Data for the bare-page starting panel. Three reads, ALL already cached and
 * all already paid for by other surfaces — `getCachedExamCatalog` by the
 * homepage, `getExamIdMap` by the header, `listChapterLandings` by /questions,
 * the 317 chapter landing pages and the sitemap (so the build leaves it warm).
 * No question query, and no cache this page is the sole owner of.
 */
async function loadLandingPanel() {
  const [{ catalog, countsKnown }, examIds, landings, defaultViewCounts] = await Promise.all([
    getExamCatalogForRender(),
    getExamIdMap(),
    listChapterLandings(),
    getDefaultViewCountsByExam(),
  ]);
  return {
    // The hero's headline number stays the whole-bank total, on the same basis
    // the homepage prints — the two pages must not disagree about bank size.
    // The PILL counts are deliberately a different, narrower basis: each is
    // what its own destination will show. See buildExamStarters.
    // null when the catalog failed to load: the hero leaves the number out
    // rather than print 0 (2026-10-08).
    totalPublicQuestions: countsKnown ? catalog.totalPublicQuestions : null,
    exams: buildExamStarters(catalog, examIds, defaultViewCounts),
    chapters: pickStarterChapters(landings, { perExam: 2, total: 8 }),
    chapterDirectoryCount: landings.length,
  };
}

function countActiveFilters(f: Filters): number {
  let n = 0;
  if (f.examId) n++;
  if (f.subjectId) n++;
  if (f.chapterIds.length > 0) n++;
  if (f.subtopicIds.length > 0) n++;
  if (f.difficulties.length > 0) n++;
  if (f.pyqYears.length > 0) n++;
  if (f.principleSlug) n++;
  if (f.kind !== "pyq") n++;
  if (f.format !== "all") n++;
  if (f.q) n++;
  return n;
}
