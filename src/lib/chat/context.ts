/**
 * Everything one AI answer from V needs, read live: the system prompt (exams,
 * passes, free limits, bank size, pages), the find_chapters and exam_strategy tools, and the set
 * of paths a reply may link. Moved here from the dormant /api/chat route
 * (2026-10-15) when the typing box started answering.
 *
 * The allowed paths GROW during the answer: each chapter the tool returns is
 * added, so V can link it and nothing else.
 */
import { vHourlyLimitFact } from "@/lib/chat/hourlyLimit";
import { parsePyqsTabMode, pyqsTabVFact } from "@/lib/pyqs/tabSplit";
import type { SupabaseClient } from "@supabase/supabase-js";
import { EXAM_REGISTRY, PYQVAULT_EXAMS } from "@/lib/exam/examContext";
import { freeLimitsFromRow, listActivePlans, readFreeLimitsRow } from "@/lib/billing/plansQuery";
import { answerCheckPriceFromRow, answerCheckVFact } from "@/lib/answerSheets/vFact";
import { plansForBuyer } from "@/lib/billing/plans";
import { downloadPassFor } from "@/lib/billing/downloadPass";
import { getCachedExamCatalog, type ExamCatalog } from "@/lib/exam/allExamStats";
import { listChapterSearchRows } from "./subtopicIndex";
import {
  buildExamFacts,
  buildFreeFacts,
  buildPlanFacts,
  buildSystemPrompt,
  buildSystemTail,
  NAV_FACTS,
  GUIDE_FACTS,
  examFactFromEntry,
  pyqYearsBySlug,
  buildNotesFacts,
  buildIntlFreeFacts,
  buildIntlNotesFacts,
  INTL_NAV_FACTS,
  buildAbroadFacts,
  buildPassRuleFacts,
  type ChatSite,
} from "./facts";
import { ownPassLine, type PassExtras } from "./ownPass";
import type { Entitlement } from "@/lib/entitlements/access";
import { LIVE_INTL_EXAMS } from "@/lib/sites/intl";
import { forSite } from "@/lib/sites/siteScope";
import { payMethods } from "@/lib/billing/paymentLine";
import { getNotesExamGroups } from "@/lib/notes/notesNav";
import { chapterPath, examsNamed, findChapters, formatChapterHits, type ChapterSearchRow } from "./chapterSearch";
import { pathsInReply } from "./replyLinks";
import type { VTool } from "./anthropic";
import type { Performance } from "@/lib/performance/compute";
import type { PracticeCounts } from "@/lib/activity/practiceCounts";
import { progressTool } from "./progress";
import { mockDetailTool, type MockDetailDeps } from "./mockDetail";
import { showDiagramTool } from "./showDiagram";
import { diagramSources } from "./showDiagramServer";
import { pageContext } from "./pageContext";
import { questionTools, type QuestionToolDeps } from "./questionToolSet";
import type { AskedQuestion } from "./questionTools";
import { examStrategyTool, type StrategyData } from "./examStrategy";
import { loadExamStrategy } from "./examStrategyServer";
import { planTools, type PlanDeps } from "./weekPlan";
import { myQuestionTools, type MyQuestionDeps } from "./myQuestions";
import { GUIDE_CATALOG } from "@/lib/guide/guideCatalog";
import type { ExamSlug } from "@/lib/exam/examContext";
import { conceptTool } from "./conceptSearch";
import type { ConceptSources } from "./conceptSearchServer";
import { chapterOverviewTool, type ChapterOverviewDeps } from "./chapterOverview";
import { topQuestionsTool, type TopQuestionsDeps } from "./topQuestions";
import type { VLesson } from "./lesson";
import { notesPageOf } from "./notesItem";
import { languageTool, type VLanguage } from "./language";
import { feedbackTool } from "./feedbackTool";
import { findPaperTool, type PaperEntry } from "./paperSearch";
import { listPaperEntries } from "./paperSearchServer";
import { getPyqYearRows } from "@/lib/exam/pyqYearCounts";
import { examDatesTool, istTodayLine } from "./examDates";
import { formulaPathFor } from "./formulaPages";
import { loadExamCalendar } from "@/lib/exam/calendarQuery";
import type { SittingEntry } from "@/lib/exam/calendar";
import type { YearCountRow } from "@/lib/exam/examShowcase";
import { checkPromptParts } from "./checkLine";

/** Profile slugs as the exam names V's facts use; a retired or unknown slug is dropped. */
export function profileExamNames(slugs: readonly string[]): string[] {
  return slugs.flatMap((s) => {
    const e = EXAM_REGISTRY.find((x) => x.slug === s);
    return e && e.noPublicContent !== true ? [e.displayName] : [];
  });
}

/** Signed out the plan tools answer "sign in" before reading anything, so these are never called. */
const SIGNED_OUT_PLAN: Omit<PlanDeps, "signedIn" | "loadChapters" | "loadStrategy"> = {
  now: () => new Date(),
  loadProfile: async () => ({ targetExams: [], examDate: null, weeklyGoal: null }),
  loadCalendar: async () => [],
  saveExamDate: async () => {},
  loadWeak: async () => [],
  loadDue: async () => 0,
  savePlan: async () => {},
  loadPlan: async () => null,
  loadPlanActivity: async () => ({ drills: 0, mocks: 0, chapterQuestions: {} }),
  onPlan: () => {},
};

const SIGNED_OUT_QUESTIONS: Omit<MyQuestionDeps, "signedIn"> = {
  now: () => new Date(),
  loadRecent: async () => [],
  save: async () => ({ kind: "missing" }),
};

/** `system` is the same for every question (cached); `systemTail` is this question's page and account state. */
export type VContext = { system: string; systemTail: string; tools: VTool[]; allowedPaths: Set<string> };

/**
 * `anon` reads only what the public may read: active plans, free limits, PUBLIC
 * count. `loadChapters` defaults to the cached chapter list with its subtopics; a script outside
 * Next passes the uncached one (scripts/chat/eval/run.ts). `page` is the
 * (already cleaned) path the student asked from; V is told it and may link it.
 */
export async function loadVContext(
  anon: SupabaseClient,
  opts: {
    loadChapters?: () => Promise<readonly ChapterSearchRow[]>;
    /** find_paper's papers (this site's); defaults to the day-cached lists (a script passes an uncached read). */
    loadPapers?: () => Promise<readonly PaperEntry[]>;
    /** Per-chapter past-paper counts for exam_strategy; defaults to the day-cached read (a script passes the uncached one). */
    loadStrategy?: (examSlug: string) => Promise<StrategyData | null>;
    /** Each exam's past-year count for its fact; defaults to the day-cached catalogue (a script, outside Next, passes an uncached one). */
    loadExamCatalog?: () => Promise<ExamCatalog>;
    /** Each exam's past-question years; defaults to the day-cached rows (a script, outside Next, passes an uncached read). */
    loadPyqYearRows?: () => Promise<readonly YearCountRow[]>;
    page?: string | null;
    /** The buyer's country (readCountry), so V quotes the price they would pay; null = sold-everywhere prices. */
    country?: string | null;
    /** False: a signed-out visitor, whose question is their only one (lib/chat/anonLimit.ts). */
    signedIn?: boolean;
    /** The student's own results, for my_progress (lib/chat/progress.ts). Absent when signed out. */
    loadOwnProgress?: () => Promise<Performance | null>;
    /** The student's practice outside mocks, for the same tool (lib/activity/practiceCounts.ts). */
    loadOwnPractice?: () => Promise<PracticeCounts>;
    /**
     * One own mock in detail (lib/chat/mockDetail.ts, V_SPEC.md step 3): present whenever the student_brief
     * switch is not off, signed in or not, so the cached tool list depends on the switch alone.
     */
    mockDetail?: MockDetailDeps | null;
    /** student_profiles.target_exams: V uses them when the student names no exam. */
    profileExamSlugs?: readonly string[];
    /** "Ask V about this question" (0168): its tools' data sources, present only while it is switched on. */
    questionTools?: QuestionToolDeps | null;
    /** V plans the week (chat_settings.plan_enabled, 0170): the plan tools and rule 8a, signed in or not. */
    planEnabled?: boolean;
    /** Photo questions are on (chat_settings.photo_enabled, 0364): V is told about the camera button. */
    photoEnabled?: boolean;
    /** Home shows the "What V noticed" card (chat_settings.noticed_card, 0367): V is told about it. */
    noticedCard?: boolean;
    /** V comes back is not off (chat_settings.come_back, 0385): V is told about the offer. A global switch, so one cache. */
    comeBack?: boolean;
    /** Step by step on the question card (chat_settings.step_by_step, 0374): V is told about it. */
    stepByStep?: boolean;
    /** V's basics check is on (lib/basics/check basicsCheckOn, 0398): V is told about it and Back to basics. A global switch, so one cache. */
    basicsCheck?: boolean;
    /** The checks switch is on (lib/chat/checkLine checksOn, 0373): rule 7 says how V writes one, for every student, so all share one cache. */
    checksSwitch?: boolean;
    /** This reply may hold a check (checkLine replyChecksOn: signed in, in V's window). Off with the switch on: a line after the cache mark. */
    checks?: boolean;
    /** The signed-in student's week-plan reads and writes (lib/chat/weekPlan.ts); absent when signed out. */
    plan?: Omit<PlanDeps, "signedIn" | "loadChapters" | "loadStrategy"> | null;
    /** The question the student tapped Ask V on, and what they did with it. */
    question?: AskedQuestion | null;
    /** A notes practice question the student tapped Ask V on, as V is told it (lib/chat/notesItem.ts). */
    notesBrief?: string | null;
    /** "Show me where I went wrong" on a follow-up card: the question V explained before (V_LEARNING_LOOP.md step 2). */
    followsUp?: { stem: string | null } | null;
    /** explain_concept's data sources (lib/chat/conceptSearchServer.ts conceptSources); offered with the question tools. */
    concepts?: ConceptSources | null;
    /** chapter_overview's "start from your mistakes" reads (lib/chat/chapterMissesServer.ts); absent when signed out. */
    chapterMisses?: Pick<ChapterOverviewDeps, "loadMisses" | "loadOwnTry" | "loadTryId"> | null;
    /** chapter_overview's lesson, for the window's map card, question to try and buttons (lib/chat/lesson.ts). */
    onLesson?: ((lesson: VLesson) => void) | null;
    /** chapter_overview's Learn lessons where Learn teaches the chapter (lib/chat/learnServer.ts), 2026-11-22. */
    loadLearn?: ChapterOverviewDeps["loadLearn"];
    /** top_questions' read and its card (lib/chat/topQuestionsServer.ts), 2026-12-07. Absent: the tool finds no list. */
    topQuestions?: Pick<TopQuestionsDeps, "loadTop" | "onTop"> | null;
    /** The signed-in student's recent questions and saves (lib/chat/myQuestions.ts); absent when signed out. */
    myQuestions?: Omit<MyQuestionDeps, "signedIn"> | null;
    /** The language the student saved for every reply (student_profiles.v_language, 0232). */
    language?: VLanguage | null;
    /** V knows what is on the screen (0400, lib/chat/onScreen): the switch, for the cached part. */
    knowsScreen?: boolean;
    /** Study with V (0401, lib/study): the switch, for the cached part. */
    studyLesson?: boolean;
    /** The question last on their screen, for a message that names none. */
    screen?: { id: string; chose: string | null } | null;
    /** The notes topic their page shows (notesItemServer loadNotesPageBrief). */
    pageNotes?: string | null;
    /** Saves a language asked for every reply (set_language); absent when signed out. */
    saveLanguage?: ((lang: VLanguage) => Promise<boolean>) | null;
    /** Passes a request or problem to the team (send_feedback, 0314); absent when signed out. */
    sendFeedback?: ((input: { kind: "feature" | "problem"; message: string }) => Promise<boolean>) | null;
    /** Asks the team for a drawing we do not have (show_diagram, 2026-12-28); absent when signed out. */
    requestDiagram?: ((message: string) => Promise<boolean>) | null;
    /** The site V answers on (2026-11-19): www (the default) or intl.pyqvault.com. */
    site?: ChatSite;
    /** The signed-in student's own pass rows (2026-11-27), for THEIR PASS in the tail; absent when signed out. */
    loadOwnPasses?: (() => Promise<Entitlement[]>) | null;
    /** Their discount and what they did on an ended pass (2026-12-29, lib/chat/passTalkServer.ts); null = nothing to add. */
    loadPassExtras?: ((rows: Entitlement[]) => Promise<PassExtras | null>) | null;
    /** The links V gave in the replies it remembers (lib/chat/conversation.ts earlierLinks), 2026-12-10. */
    earlierLinks?: readonly string[];
    /** V's own hourly limits from chat_settings (0226), for its line about them (2026-12-15). */
    hourlyLimits?: { free: number; premium: number } | null;
    /** exam_dates' calendar; defaults to the day-cached read (lib/exam/calendarQuery.ts), 2026-12-21. */
    loadCalendar?: () => Promise<readonly SittingEntry[]>;
  } = {}
): Promise<VContext> {
  const site: ChatSite = opts.site ?? "pyqvault";
  const intl = site === "intl";
  // Each site's own exams only (2026-11-19): a chapter of the other site's exam redirects the student
  // there, signed out (each site keeps its own login).
  const allChapters = opts.loadChapters ?? listChapterSearchRows;
  const loadChapters = async () => forSite(await allChapters(), (r) => r.examName, intl);
  const registry = intl ? LIVE_INTL_EXAMS : PYQVAULT_EXAMS;
  // The bank total comes from the cached catalogue too (2026-11-08): it was its
  // own uncached count of every PUBLIC question on every message.
  const [plans, limitsRow, catalog, own, yearRows] = await Promise.all([
    listActivePlans(anon),
    readFreeLimitsRow(anon),
    (opts.loadExamCatalog ?? (() => getCachedExamCatalog(registry)))().catch((err) => {
      console.error("V: exam catalogue unavailable", err);
      return null;
    }),
    // An unreadable pass is no line at all, never "no pass": V must not tell a payer they hold none.
    opts.loadOwnPasses
      ? opts
          .loadOwnPasses()
          .then(async (rows) => ({
            rows,
            extras: opts.loadPassExtras
              ? await opts.loadPassExtras(rows).catch((err) => {
                  console.error("V: pass extras unavailable", err);
                  return null;
                })
              : null,
          }))
          .catch((err) => {
            console.error("V: own pass unavailable", err);
            return null;
          })
      : Promise.resolve(null),
    // Each exam's years (2026-12-21), from the day-cached rows the homepage cards read; none on a failed read.
    (opts.loadPyqYearRows ?? getPyqYearRows)(),
  ]);
  const limits = freeLimitsFromRow(limitsRow);
  const pyqBySlug = catalog ? new Map(catalog.exams.map((e) => [e.slug, e.counts.pyq] as const)) : null;
  const slugById = new Map((catalog?.exams ?? []).flatMap((e) => (e.examId ? [[e.examId, e.slug] as const] : [])));
  const yearsBySlug = pyqYearsBySlug(yearRows, slugById);

  const exams = buildExamFacts(registry.map((e) => examFactFromEntry(e, pyqBySlug, yearsBySlug)), site);
  // Never an exam with nothing public: its notes would point a student at an exam we do not show.
  const notes = intl
    ? buildIntlNotesFacts(LIVE_INTL_EXAMS)
    : buildNotesFacts(
        getNotesExamGroups().filter((g) => EXAM_REGISTRY.find((e) => e.slug === g.slug)?.noPublicContent !== true)
      );
  // Each site's passes (0203), and a country price (the Gulf's, IMAT's in rupees) only to a buyer there.
  const onSale = plansForBuyer(plans, site, opts.country ?? null);
  // The PYQs tab's switch (0341) rides on the limits row read above, so V's line about it costs no read.
  const tabFact = intl ? null : pyqsTabVFact(parsePyqsTabMode(limitsRow?.pyqsTabMode));
  const nav = intl ? INTL_NAV_FACTS : tabFact ? [...NAV_FACTS, tabFact] : NAV_FACTS;
  const guides = intl ? [] : GUIDE_FACTS;
  // www only (2026-11-23): where a visitor asking about an exam abroad can go.
  const abroad = intl ? [] : buildAbroadFacts(LIVE_INTL_EXAMS);
  // The check rule follows the switch, never this reply (2026-12-26): the cached part is the same for everyone.
  const checkParts = checkPromptParts(Boolean(opts.questionTools) && opts.checksSwitch === true, opts.checks === true);
  const system = buildSystemPrompt({
    site,
    exams,
    plans: buildPlanFacts(onSale),
    // Answer-sheet checking (0317) is www's board papers, sold apart from every pass.
    passRules: intl
      ? []
      : [
          ...buildPassRuleFacts(downloadPassFor(plans, site, opts.country ?? null)),
          answerCheckVFact(answerCheckPriceFromRow(limitsRow)),
          ...(opts.hourlyLimits ? [vHourlyLimitFact(opts.hourlyLimits.free, opts.hourlyLimits.premium)] : []),
        ],
    payBy: payMethods(onSale),
    free: intl ? buildIntlFreeFacts(limits) : buildFreeFacts(limits),
    // On intl, its own exams' total (the catalogue of LIVE_INTL_EXAMS); on www, every PUBLIC question.
    bankTotal: (intl ? catalog?.totalPublicQuestions : catalog?.allPublicQuestions) ?? 0,
    nav,
    guides,
    notes,
    abroad,
    explainEnabled: Boolean(opts.questionTools),
    planEnabled: opts.planEnabled === true,
    photoEnabled: opts.photoEnabled === true,
    noticedCard: opts.noticedCard === true,
    comeBack: opts.comeBack === true,
    stepByStep: opts.stepByStep === true,
    basicsCheck: opts.basicsCheck === true,
    knowsScreen: opts.knowsScreen === true,
    studyLesson: opts.studyLesson === true,
    checks: checkParts.rule,
  });
  // The search list is cached, so reading it for the page costs no database read.
  const pageInfo = opts.page
    ? pageContext(
        opts.page,
        await loadChapters().catch((err) => {
          console.error("V: chapter list unavailable for the page", err);
          return [];
        })
      )
    : null;
  const systemTail = buildSystemTail({
    page: opts.page ?? null,
    signedIn: opts.signedIn ?? true,
    pageInfo,
    profileExams: profileExamNames(opts.profileExamSlugs ?? []),
    question: opts.questionTools ? (opts.question ?? null) : null,
    notesBrief: opts.questionTools ? (opts.notesBrief ?? null) : null,
    followsUp: opts.questionTools ? (opts.followsUp ?? null) : null,
    screen: opts.questionTools ? (opts.screen ?? null) : null,
    pageNotes: opts.pageNotes ?? null,
    language: opts.language ?? null,
    ownPass: own ? ownPassLine(own.rows, plans, onSale, Date.now(), own.extras) : null,
    earlierLinks: opts.earlierLinks ?? [],
    // 2026-12-21: "how many days do i have" got "I can't see today's date".
    today: istTodayLine(new Date()),
    checksOff: checkParts.offNote,
  });

  const allowedPaths = new Set(pathsInReply([...nav, ...guides, ...exams, ...notes, ...abroad].join("\n")));
  if (opts.page) allowedPaths.add(opts.page);
  // Each was a page V had been given when it linked it, earlier in this chat (2026-12-10).
  for (const p of opts.earlierLinks ?? []) allowedPaths.add(p);

  const findChaptersTool: VTool = {
    name: "find_chapters",
    // What the search found is kept with the reply (migration 0167), so a "not found" can be explained.
    logResult: true,
    description:
      "Find chapter pages on PYQ Vault. Give the chapter or subject in full words (query) and, if the student named one, the exam (exam). For a chapter number (\"chapter 4\"), give the subject as the query and the number as chapter_number. Returns up to 20 chapters, each with its question count, its number in the book where known, and page path.",
    input_schema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Chapter or subject name in full words, e.g. 'laws of motion' or 'science 2'." },
        exam: { type: "string", description: "Exam name if the student gave one, e.g. 'CBSE Class 12', 'NEET', 'MHT-CET'." },
        chapter_number: { type: "integer", description: "The chapter's number in the textbook, when the student gave one ('chapter 4' is 4)." },
      },
      required: ["query"],
    },
    run: async (input) => {
      const i = (input ?? {}) as { query?: unknown; exam?: unknown; chapter_number?: unknown };
      const query = typeof i.query === "string" ? i.query : "";
      const exam = typeof i.exam === "string" ? i.exam : undefined;
      const n = typeof i.chapter_number === "number" && Number.isInteger(i.chapter_number) ? i.chapter_number : undefined;
      const { hits, missedExam, closest, byNumber } = findChapters(await loadChapters(), { query, exam, chapterNumber: n });
      for (const h of hits) {
        allowedPaths.add(chapterPath(h));
        const formula = formulaPathFor(h);
        if (formula) allowedPaths.add(formula);
      }
      return formatChapterHits(hits, { missedExam, closest, byNumber });
    },
  };

  // Always offered, signed in or not: the tool list is part of the cached prefix.
  const strategyTool = examStrategyTool({
    loadChapters,
    loadStrategy: opts.loadStrategy ?? loadExamStrategy,
    guidesFor: (slug) => (GUIDE_CATALOG[slug as ExamSlug] ?? []).map((g) => ({ href: g.href, label: g.exam })),
    onPaths: (paths) => paths.forEach((p) => allowedPaths.add(p)),
  });
  const loadStrategy = opts.loadStrategy ?? loadExamStrategy;
  // Signed out the plan tools are still offered (they say "sign in"), so the cached tool list depends on the switch alone.
  const plan = opts.planEnabled ? planTools({ ...(opts.plan ?? SIGNED_OUT_PLAN), signedIn: Boolean(opts.plan), loadChapters, loadStrategy }) : [];
  // Always offered (the tool list is cached); signed out they say "sign in" and touch nothing.
  const mine = myQuestionTools({ ...(opts.myQuestions ?? SIGNED_OUT_QUESTIONS), signedIn: Boolean(opts.myQuestions) });
  // Always offered (the tool list is cached); signed out it saves nothing and says so.
  const language = languageTool({ signedIn: Boolean(opts.saveLanguage), save: opts.saveLanguage ?? (async () => false) });
  // Always offered (the tool list is cached); signed out it sends nothing and says so (2026-12-04).
  const feedback = feedbackTool({ signedIn: Boolean(opts.sendFeedback), send: opts.sendFeedback ?? (async () => false) });
  // Always offered (the tool list is cached): "HSC 2026 maths paper" gets that paper's own page (2026-12-07).
  const paperTool = findPaperTool({
    loadPapers: opts.loadPapers ?? (() => listPaperEntries(intl)),
    pageExam: pageInfo?.examName ?? null,
    onPaths: (paths) => paths.forEach((p) => allowedPaths.add(p)),
  });
  // Always offered (the tool list is cached), 2026-12-21: "when are cbse class 12 boards" got "I don't have the dates".
  const datesTool = examDatesTool({
    loadCalendar: opts.loadCalendar ?? loadExamCalendar,
    loadChapters,
    profileExamSlugs: opts.profileExamSlugs ?? [],
    now: () => new Date(),
  });
  // Always offered on www (the tool list is cached), 2026-12-28: "draw a diagram" got a keyboard sketch. intl's exams have no gallery.
  const diagram = intl
    ? []
    : [
        showDiagramTool({
          ...diagramSources(anon),
          ownExams: [
            ...(pageInfo ? [pageInfo.examName] : []),
            ...(opts.profileExamSlugs ?? []).flatMap((s) => EXAM_REGISTRY.find((x) => x.slug === s)?.examName ?? []),
          ],
          pageSubject: pageInfo?.subjectName ?? null,
          tappedId: opts.question?.id ?? null,
          examNames: async (exam) => examsNamed(await loadChapters(), exam).map((e) => e.name),
          request: opts.requestDiagram ?? null,
          onPaths: (paths) => paths.forEach((p) => allowedPaths.add(p)),
        }),
      ];
  const tools = [findChaptersTool, paperTool, progressTool(opts.loadOwnProgress, opts.loadOwnPractice), strategyTool, datesTool, ...mine, ...plan, language, feedback, ...diagram];
  // V knows the student, step 3 (2026-12-26): one own mock in detail, offered by the switch alone (the tool list is cached).
  if (opts.mockDetail) {
    const md = opts.mockDetail;
    tools.push(
      mockDetailTool(md.state === "signedOut" ? md : { ...md, onPaths: (paths) => paths.forEach((p) => allowedPaths.add(p)) })
    );
  }
  if (opts.questionTools) {
    tools.push(
      ...questionTools({
        ...opts.questionTools,
        pageChapterId: pageInfo?.chapterId ?? null,
        // A Learn lesson named after an explanation (2026-11-22) may be linked in the reply.
        onLearnLink: (l) => allowedPaths.add(l.href),
      })
    );
  }
  // V_SPEC.md step 2: concepts, with the question tools (the same switch), so the cached tool list depends on it alone.
  if (opts.questionTools && opts.concepts) {
    const conceptPage = pageInfo ? { examName: pageInfo.examName, subjectName: pageInfo.subjectName } : null;
    const addPaths = (paths: string[]) => paths.forEach((p) => allowedPaths.add(p));
    tools.push(
      conceptTool({
        searchBank: opts.concepts.searchBank,
        loadNotesIndex: opts.concepts.loadNotesIndex,
        loadNotesConcept: opts.concepts.loadNotesConcept,
        loadChapters,
        page: conceptPage,
        pageNotesKey: notesPageOf(opts.page ?? null)?.key ?? null,
        onPaths: addPaths,
      }),
      // 2026-11-21: "teach me vectors" maps a whole chapter from its notes, under the same switch.
      chapterOverviewTool({
        loadChapters,
        loadNotesChapters: opts.concepts.loadNotesChapters,
        loadNotesChapter: opts.concepts.loadNotesChapter,
        page: conceptPage,
        onPaths: addPaths,
        // Signed in: start from the student's waiting mistakes (the Fix list's), 2026-11-21.
        loadMisses: opts.chapterMisses?.loadMisses ?? null,
        loadOwnTry: opts.chapterMisses?.loadOwnTry ?? null,
        loadTryId: opts.chapterMisses?.loadTryId ?? null,
        onLesson: opts.onLesson ?? null,
        // Learn first wherever it teaches the chapter (owner, 2026-11-22).
        loadLearn: opts.loadLearn ?? null,
      }),
      // 2026-12-07: "imp questions of electrochemistry" shows the chapter's Top 10 as a card, under the same switch.
      topQuestionsTool({
        loadChapters,
        page: pageInfo,
        onPaths: addPaths,
        loadTop: opts.topQuestions?.loadTop ?? (async () => null),
        onTop: opts.topQuestions?.onTop ?? (() => {}),
      })
    );
  }
  return { system, systemTail, tools, allowedPaths };
}
