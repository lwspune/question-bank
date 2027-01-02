/**
 * Pure fact-assembly for V. No I/O: lib/chat/context.ts does the live reads
 * (EXAM_REGISTRY, plans, free limits, bank count) and passes plain data in
 * here. Keeping this pure is what makes it unit-testable without a DB and
 * keeps the system prompt's shape (and the scope contract) in one place.
 *
 * 2026-10-15: the rules are written against what students actually typed to V
 * in its first week (53 messages): chapter material, tests, "what will come in
 * 2027", price, and help with a question on screen. No em dashes anywhere in
 * here, since the model copies the style it is shown.
 */
import { CURRENT_AFFAIRS_V_FACT } from "@/lib/currentAffairs/caText";
import { perMonthLine } from "@/lib/billing/offerCopy";
import { isMovieTicketPrice, PASS_TALK_RULE, passPricePerDay } from "./passTalk";
import { GALLERY_SUBJECTS } from "@/lib/gallery/galleryIndex.generated";
import { GALLERY_MIN } from "./showDiagram";
import { teacherLandingNavFacts } from "@/lib/teacher/landing";
import { formatPrice, planLengthLabel, PASS_RENEWAL_V_FACT, type Plan, type PlanCurrency } from "@/lib/billing/plans";
import { downloadPassVFact } from "@/lib/billing/downloadPass";
import { SECTION_TIMING_V_FACT } from "@/lib/mocks/sectionClock";
import { UPGRADE_V_FACT } from "@/lib/billing/upgrade";
import { V_REACTION_FACT } from "./reaction";
import { FIX_POINTS_V_FACT } from "@/lib/billing/fixPoints";
import { SCORE_REPORT_V_FACT } from "@/lib/scoreCalc/reportOrder";
import { REFERRAL_V_FACT } from "@/lib/referrals/referral";
import { CREATOR_V_FACT } from "@/lib/creators/apply";
import { CHECK_BACKS_V_FACT } from "@/lib/drill/recheck";
import { BASICS_V_FACT } from "@/lib/basics/plan";
import { BASICS_CHECK_V_FACT } from "@/lib/basics/check";
import { SCREEN_V_FACT, screenLine } from "./onScreen";
import { STUDY_V_FACT } from "@/lib/study/core";
import { DIAGNOSE_V_FACT } from "@/lib/diagnose/pilots";
import { ANSWER_OR_SKIP_V_FACT } from "@/lib/performance/answerOrSkip";
import { COMMON_TRAP_V_FACT } from "@/lib/questions/commonTrap";
import { CHAPTER_NOTES_V_FACT, NOTES_PDF_V_FACT } from "@/lib/notes/chapterNotesFact";
import { NOTES_LANG_V_FACT } from "@/lib/notes/translationIndex";
import { CART_V_FACT } from "@/lib/cart/vFact";
import { TEACHER_HOMEWORK_V_FACT } from "@/lib/homework/core";
import { PRACTICE_TEST_V_FACT } from "@/lib/practiceTests/config";
import { QUESTION_PAGES_V_FACT } from "@/lib/questionPages/pilot";
import { pyqsExamHref } from "@/lib/pyqs/tabHref";
import type { FreeLimits } from "@/lib/billing/perkLimits";
import type { VPageContext } from "./pageContext";
import { GUIDE_CATALOG } from "@/lib/guide/guideCatalog";
import { MAX_CHAPTERS } from "@/lib/practiceTests/builder";
import { ABUSE_REPLY } from "./abuse";
import { NOT_UNDERSTOOD } from "./understood";
import { WHATSAPP_V_FACT } from "@/lib/profile/whatsapp";
import { explainStepMessage } from "./stepChips";
import { languageLine, type VLanguage } from "./language";
import { followUpTailLine } from "./followUp";
import { isAskVMessage } from "./askVEvent";
import { TRY_FIRST_V_FACT, isHintMessage } from "./tryFirst";
import { FLASHCARDS_V_FACT } from "@/lib/present/deck";
import { CARD_HINT_V_FACT } from "@/lib/questions/cardHint";
import { STEPS_V_FACT } from "@/lib/steps/core";
import { ASK_FIRST_V_FACT, isGuessedMessage } from "./askFirst";
import { SLIP_V_FACT, isSameSlipMessage } from "./rememberSlip";
import { NO_PHOTO_V_FACT, PHOTO_V_FACT } from "./photo";
import { NOTICED_V_FACT } from "@/lib/me/noticed";
import { COMEBACK_V_FACT } from "./comeBack";
import { EXAM_REGISTRY, type ExamEntry } from "@/lib/exam/examContext";
import { LEARN_BANK_CHAPTERS } from "@/lib/learn/bankLinks.generated";
import { courseHref } from "@/lib/learn/links";
import { SUBJECT_NAMES } from "@/lib/learn/subjects";
import { CHECK_RULE, CHECK_V_FACT, CHECKS_OFF_NOTE, HINT_CHECK_NOTE } from "./checkLine";
import { featuresVLine } from "@/lib/featurePreview/catalog";

export type ChatExamFact = {
  /** The registry slug: names the exam's page that lists every chapter. Absent in the FAQ's own facts. */
  slug?: string;
  displayName: string;
  tier: "school" | "senior" | "graduate";
  hasMocks: boolean;
  boardExam: boolean;
  /** A state board on /board (registry `stateBoard`): "ncert" when its chapters
   *  borrow the NCERT textbook, "own" when they carry past questions only. */
  stateBoard?: "ncert" | "own";
  /** Subjects an NCERT state board teaches from its own book (registry `stateBoard.ownBooks`). */
  ownBooks?: readonly string[];
  practiceOnly: boolean;
  /** Live: does the exam hold PUBLIC past-year questions? Absent when the count
   *  could not be read, and then nothing is claimed either way. */
  hasPastYearQuestions?: boolean;
  /** Exam is ingested-but-private: must never be surfaced or recommended. */
  noPublicContent: boolean;
  /** The second language its questions are printed in, beside English (a `bilingual` exam). */
  secondLang?: "mr" | "hi" | "ml" | "te" | "bn";
  /**
   * The years its PUBLIC past questions come from, as spans ("2019-2020, 2022-2025"), 2026-12-21:
   * V told a student SSC CGL had only 2025 (the bank has 2023-2026). Absent when not read.
   */
  pyqYears?: string;
  /** Needs no pass (`passScope: "free"`). Said only on intl, where it decides whether a pass is offered. */
  free?: boolean;
};

/** Which site V is answering on (2026-11-19): www, or intl.pyqvault.com. */
export type ChatSite = "pyqvault" | "intl";

const LANG_NAME: Record<NonNullable<ChatExamFact["secondLang"]>, string> = { mr: "Marathi", hi: "Hindi", ml: "Malayalam", te: "Telugu", bn: "Bengali" };

/** Years as spans, gaps kept: [2019, 2020, 2022, 2023] is "2019-2020, 2022-2023". Null for none. */
export function formatYearSpans(years: readonly number[]): string | null {
  const sorted = [...new Set(years)].sort((a, b) => a - b);
  if (sorted.length === 0) return null;
  const spans: string[] = [];
  let start = sorted[0];
  let prev = sorted[0];
  for (const y of [...sorted.slice(1), Number.NaN]) {
    if (y === prev + 1) {
      prev = y;
      continue;
    }
    spans.push(start === prev ? `${start}` : `${start}-${prev}`);
    start = y;
    prev = y;
  }
  return spans.join(", ");
}

/** The cached per-exam year rows (public_pyq_year_counts) by exam slug; an exam id the catalogue lacks is dropped. */
export function pyqYearsBySlug(
  rows: readonly { exam_id: string; pyq_year: number }[],
  slugById: ReadonlyMap<string, string>
): Map<string, number[]> {
  const out = new Map<string, number[]>();
  for (const r of rows) {
    const slug = slugById.get(r.exam_id);
    if (!slug) continue;
    const list = out.get(slug) ?? [];
    list.push(r.pyq_year);
    out.set(slug, list);
  }
  for (const list of out.values()) list.sort((a, b) => a - b);
  return out;
}

/**
 * One registry entry as V's fact. A `bilingual` exam prints Marathi unless it
 * declares `secondLang` (Hindi for SSC, on the feat/ssc-cgl-hindi branch as of
 * 2026-10-20); read through `in` so this holds before and after that field lands.
 * Once `examAltLang` is on main, call it here instead.
 */
export function examFactFromEntry(
  e: ExamEntry,
  pyqBySlug: Map<string, number> | null,
  yearsBySlug: ReadonlyMap<string, readonly number[]> | null = null
): ChatExamFact {
  const pyqYears = formatYearSpans(yearsBySlug?.get(e.slug) ?? []);
  const declared = "secondLang" in e ? (e as { secondLang?: unknown }).secondLang : undefined;
  const secondLang = e.bilingual ? (declared === "hi" || declared === "ml" || declared === "te" || declared === "bn" ? declared : "mr") : undefined;
  return {
    slug: e.slug,
    displayName: e.displayName,
    tier: e.tier,
    hasMocks: e.hasMocks === true,
    boardExam: e.boardExam === true,
    ...(e.stateBoard ? { stateBoard: e.stateBoard.textbook ? ("ncert" as const) : ("own" as const) } : {}),
    ...(e.stateBoard?.ownBooks?.length ? { ownBooks: e.stateBoard.ownBooks } : {}),
    practiceOnly: e.practiceOnly === true,
    // null = the count could not be read: claim nothing about past-year papers.
    hasPastYearQuestions: pyqBySlug ? (pyqBySlug.get(e.slug) ?? 0) > 0 : undefined,
    noPublicContent: e.noPublicContent === true,
    ...(secondLang ? { secondLang } : {}),
    ...(pyqYears ? { pyqYears } : {}),
    ...(e.passScope === "free" ? { free: true } : {}),
  };
}

export type ChatPlanFact = {
  label: string;
  amountPaise: number;
  /** The pass's currency (0203); rupees when absent. On intl V said "₹19" for the $19 pass (2026-11-19). */
  currency?: PlanCurrency;
  durationDays: number | null;
  scope: string;
  /** The pass's perks as /pricing shows them, free limits already filled in. */
  perks?: readonly string[];
};

const TIER_PROSE: Record<ChatExamFact["tier"], string> = {
  school: "school stage (Class 4-10)",
  senior: "senior stage (Class 11-12 & droppers)",
  graduate: "graduate stage",
};

/** The page listing every chapter of an exam: its PYQs page (2026-12-04), the
 *  exam's chapters subject by subject in order of marks a paper. Before it
 *  existed this was the /exams home, and /questions for NDA. */
function chapterListHref(slug: string): string {
  return pyqsExamHref(slug);
}

/**
 * An intl exam's line (2026-11-19): its mocks page on intl, free or not, and
 * "past papers", never "board papers" (IMAT keeps practiceOnly with PYQs).
 */
function intlExamFact(e: ChatExamFact): string {
  const bits = [TIER_PROSE[e.tier]];
  if (e.hasPastYearQuestions === true) bits.push(e.practiceOnly ? "past papers and practice questions" : "past papers");
  else if (e.practiceOnly) bits.push("practice questions");
  if (e.pyqYears) bits.push(`past questions from ${e.pyqYears}`);
  if (e.hasMocks && e.slug) bits.push(`timed mock tests at /mock/exam/${e.slug}`);
  if (e.free) bits.push("free for everyone, no pass needed");
  if (e.slug) bits.push(`every chapter listed at /exams/${e.slug}`);
  return `${e.displayName}: ${bits.join("; ")}.`;
}

/** One factual line per LIVE exam. noPublicContent exams are dropped: they
 *  have nothing a student could browse, so mentioning them would mislead. */
export function buildExamFacts(exams: readonly ChatExamFact[], site: ChatSite = "pyqvault"): string[] {
  const live = exams.filter((e) => !e.noPublicContent);
  if (site === "intl") return live.map(intlExamFact);
  return live
    .map((e) => {
      const bits = [TIER_PROSE[e.tier]];
      if (e.boardExam) bits.push("a board exam with a textbook reader at /board");
      if (e.stateBoard === "ncert" && e.slug)
        bits.push(
          `follows the NCERT books: each chapter at /board/${e.slug} has the NCERT textbook questions and this board's own past questions` +
            (e.ownBooks?.length ? ` (${e.ownBooks.join(", ")} from its own book: past questions only)` : "")
        );
      if (e.stateBoard === "own" && e.slug)
        bits.push(`has its own textbooks (not NCERT): its past questions by chapter at /board/${e.slug}`);
      if (e.practiceOnly) {
        // CBSE Class 10 keeps the flag (its default view) but has board PYQs.
        if (e.hasPastYearQuestions === true) bits.push("past-year board papers and textbook practice questions");
        else if (e.hasPastYearQuestions === false) bits.push("practice questions only, no past-year papers");
        else bits.push("practice questions");
      }
      if (e.pyqYears) bits.push(`past questions from ${e.pyqYears}`);
      if (e.hasMocks) bits.push("has timed mock tests at /mock");
      if (e.secondLang) bits.push(`questions in English and ${LANG_NAME[e.secondLang]} (a language switch on each question and mock)`);
      // For "all chapters" (2026-10-18): V listed names five times and never linked.
      if (e.slug) bits.push(`every chapter listed at ${chapterListHref(e.slug)}`);
      return `${e.displayName}: ${bits.join("; ")}.`;
    });
}

/** The rupee price in small terms (2026-12-29): the month figure our offer card prints, a day, a movie ticket. */
function smallTerms(p: ChatPlanFact): string {
  if ((p.currency ?? "INR") !== "INR") return "";
  const day = passPricePerDay(p);
  const month = perMonthLine({ price: formatPrice(p.amountPaise, "INR"), length: planLengthLabel(p) });
  if (!day || !month) return "";
  return ` It is one payment: ${month}, roughly ${day} a day${isMovieTicketPrice(p.amountPaise) ? ", the price of about one movie ticket" : ""}.`;
}

/** One factual line per active, sellable plan. */
export function buildPlanFacts(plans: readonly ChatPlanFact[]): string[] {
  return plans.map((p) => {
    const head = `${p.label}: ${formatPrice(p.amountPaise, p.currency ?? "INR")} for ${planLengthLabel(p)} (unlocks: ${p.scope}).${smallTerms(p)}`;
    return p.perks && p.perks.length > 0 ? `${head} What it gives: ${p.perks.join("; ")}.` : head;
  });
}

/**
 * How pass prices work on www (2026-11-27): upgrading, Vault Points, the
 * invite discount, and that a pass never renews. Each sentence lives beside
 * the code it describes (lib/billing, lib/referrals), so changing a rule there
 * changes what V says. Before, V knew only list prices and called a student's
 * own ₹300 upgrade price a payment outside the site.
 */
export function buildPassRuleFacts(downloadPass: Plan | null = null): string[] {
  // The Download Pass (2026-11-30) is not on /pricing, so not in PASSES ON SALE: V hears of it here.
  const dp = downloadPassVFact(downloadPass);
  return [UPGRADE_V_FACT, FIX_POINTS_V_FACT, REFERRAL_V_FACT, CREATOR_V_FACT, PASS_RENEWAL_V_FACT, SCORE_REPORT_V_FACT, ...(dp ? [dp] : [])];
}

/** What a free account gets today, from the live limits. A limit that is off is unlimited. */
export function buildFreeFacts(limits: FreeLimits | null): string[] {
  if (!limits) return [];
  const n = (v: number | null, some: string, none: string) => (v === null ? none : some.replace("{n}", v.toLocaleString("en-IN")));
  return [
    "Browsing and previewing questions at /browse is free with no account. Notes at /notes are free.",
    n(limits.mocks, "Timed mock tests: {n} free per account, then the pass.", "Timed mock tests: no limit right now, free."),
    n(limits.chapterTests, "Chapter tests: {n} free per account, then the pass.", "Chapter tests: no limit right now, free."),
    n(limits.reveals, "Answers shown: {n} a day free when signed in, then the pass.", "Answers shown: no daily limit right now."),
    n(limits.intlReveals, "On intl.pyqvault.com, IMAT answers shown: {n} a day free when signed in, then the IMAT pass.", "On intl.pyqvault.com, IMAT answers: no daily limit right now."),
    n(limits.drill, "Drill questions: {n} a day free.", "Drill questions: no daily limit right now."),
    // Free downloads are once per account (0131/0139, 0150); papersPerDay is the
    // daily cap on PASS HOLDERS (0137), never a free allowance. V sold it as one.
    "Downloads: one free paper per account (its question paper and answer key) and one free chapter formula sheet; after that, PDF downloads need the Premium Pass.",
    // Since 0299 the daily cap counts papers built on /browse too, not only whole past papers.
    n(limits.papersPerDay, "Premium Pass holders can download up to {n} different papers a day, counting whole past papers and papers built from questions on /browse; a paper's answer key and downloading the same paper again are free.", "Premium Pass holders have no daily limit on paper downloads right now."),
  ];
}

/**
 * FREE ACCOUNT on intl (2026-11-19). www's lines name www's mock and download
 * allowances, which are not intl's (IMAT's free mocks are two named papers),
 * so intl quotes only the daily answers and saves, and sends the rest to each
 * pass's own "(free: ...)" perks. A limit that is off is unlimited.
 */
export function buildIntlFreeFacts(limits: FreeLimits | null): string[] {
  if (!limits) return [];
  const n = (v: number | null, some: string, none: string) => (v === null ? none : some.replace("{n}", v.toLocaleString("en-IN")));
  return [
    "Browsing and previewing questions at /browse is free with no account. Notes are free.",
    n(limits.reveals, "Answers shown: {n} a day free when signed in, then the pass.", "Answers shown: no daily limit right now."),
    "What else a free account gets (mock tests, saves) is written against each pass below as (free: ...). An exam marked free needs no pass at all.",
  ];
}

/**
 * The Visuals galleries that exist, from the generated list (2026-12-28): the line named no exam, so V sent
 * HSC, SSC and CBSE students to pages that do not exist.
 */
function visualsLine(): string {
  const byExam = new Map<string, string[]>();
  for (const s of GALLERY_SUBJECTS) {
    if (s.count < GALLERY_MIN) continue;
    byExam.set(s.examName, [...(byExam.get(s.examName) ?? []), `${s.subjectName} /visuals/${s.subjectRoute}`]);
  }
  const list = [...byExam].map(([exam, subjects]) => `${exam} (${subjects.join(", ")})`).join("; ");
  return `/visuals: the notes' pictures and interactive diagrams, free, in the account menu and the footer. Only for ${list}. No other exam or subject has a page there: never link one. For one diagram, use show_diagram.`;
}

/**
 * The Learn courses, from the generated chapter-link file (`npm run learn:links`), so a new course
 * reaches V without an edit here. Each course by its own link: V's reply links stop at "#", so an
 * exam's hub anchor (its learnPath when it has several subjects) would link only to /learn.
 */
function learnLine(): string {
  const byExam = new Map<string, string[]>();
  for (const key of Object.keys(LEARN_BANK_CHAPTERS)) {
    const course = key.split("/")[0];
    const exam = course.slice(0, course.lastIndexOf("-"));
    const list = byExam.get(exam) ?? [];
    if (!list.includes(course)) list.push(course);
    byExam.set(exam, list);
  }
  const subjectOf = (course: string) => course.slice(course.lastIndexOf("-") + 1);
  const order = Object.keys(SUBJECT_NAMES);
  const courses = EXAM_REGISTRY.filter((e) => byExam.has(e.slug)).map((e) => {
    const list = [...byExam.get(e.slug)!].sort((a, b) => order.indexOf(subjectOf(a)) - order.indexOf(subjectOf(b)));
    return `${e.displayName} ${e.slug} (${list.map(subjectOf).join(", ")})`;
  });
  return `/learn: one idea at a time: a short lesson (slides or a video), then questions until they have it, each mistake explained. A course is ${courseHref("<exam>-<subject>")}, e.g. ${courseHref("nda-physics")}. Courses: ${courses.join("; ")}. It is the header's Learn button. At its top, For you shows a signed-in student the chapters where their questions are still wrong, their last lesson, reviews due and their exam's courses; signed out, the chosen exam's.`;
}

/** Hand-written: there's no registry for "what's at this route", and building
 *  one for a handful of static pointers would be over-engineering. Every path
 *  here may be linked in a reply (lib/chat/replyLinks.ts).
 *  tests/chat-nav-coverage.test.ts fails on a page under src/app that is
 *  neither here nor on its NOT_FOR_V list (2026-11-24: V told a student there
 *  was no homework section). A page that changes what it does keeps its
 *  address, so update its line here in the same branch. */
export const NAV_FACTS: readonly string[] = [
  V_REACTION_FACT,
  `/browse: filter and preview the question bank by exam, chapter, subtopic, difficulty and year (free, no account needed); its exam picker lists every exam we cover. ${COMMON_TRAP_V_FACT}`,
  CART_V_FACT,
  `/mock: real past papers as timed, auto-graded online tests. ${SECTION_TIMING_V_FACT}`,
  "/questions/<exam> (such as /questions/nda or /questions/jee-mains): an exam's PYQs page, where the header's PYQs tab goes: the exam's chapters subject by subject, in order of the marks each carries in a real paper (such as \"23 of 300 marks a paper\"), a short intro under Know more, and an Exams menu with the student's own exams first and the rest in sections by stage (Class 4–10; Class 11–12 & droppers; Graduation & after); inside a stage, small headings by purpose (School boards, Engineering, Medical, Defence, Government jobs, Teaching), and an exam family (MPSC, SSC, CBSE, IPMAT) is one row that opens to its exams. For a signed-in student: cards to continue, fix their mistakes, start the next chapter or work on a weak spot (on a phone, one row to swipe), and under each chapter one bar of right (green), wrong (red), seen without a mark (blue: answers opened with no pick, written or numeric) and not done (grey). Past papers as mocks are on the Mocks tab and notes on the Notes tab. A chapter page shows, signed in, the same bar for the chapter, its intro under About this chapter, then Top 10 most asked and Download (a question paper and answer key of the years picked, through the same gate as every download); on a Maharashtra HSC Class 12, CBSE Class 12, CBSE Class 10 or Maharashtra SSC Class 10 chapter that has a Top 10, instead, a folded Top 10 important questions card (the chapter's ten most asked board questions, each with how often and when the board asked it and its marks; questions and the options of multiple-choice ones, no answers, with a link to practise all ten with answers), then All N PYQs with Download beside it; then year buttons (All years, Last 5 years, Last 3 years, and More, which opens a button for each year, newest first), then its questions grouped by topic, the first topic open, with Show 10 more under each. At the foot, under More for this chapter: its notes and strategy where they exist, the chapter test, Practice questions where the chapter has them and More filters; then the next chapter by marks. Signed in, each question the student answered shows Right or what they chose, and they can hide the ones done and tap Continue for their last topic. The PYQs tab opens the chapter the student was last on in their exam on this device, else this page; with no exam chosen it opens the PYQs page of the exam the page they are on is about, else /questions, where they pick their exam. Teachers and admins' PYQs tab opens /browse. /browse is where to filter by difficulty, format, several chapters at once or a search, and build a paper.",
  `/questions: the PYQs home. A student with no exam chosen sees Which exam are you preparing for? there, with the exams most chosen at their stage and a search over every exam; picking one saves it and opens its PYQs page. Below, one card per exam (their own exams first) with its number of PYQs and chapters, the chapter worth the most marks a paper to start with, and Continue to the chapter they were last on, then every chapter's question page, listed exam by exam. ${QUESTION_PAGES_V_FACT}`,
  "/question-papers: whole board past papers (CBSE Class 10 and 12, Maharashtra HSC and SSC, UP Board, Karnataka II PUC) with marks and answers. On a paper, a student can upload photos of the answers they wrote to get them checked (see Answer-sheet checking); their checked sheets are at /me/answer-sheets.",
  "/board: textbook solutions for board exams, chapter by chapter, plus each chapter's Top 10 most-repeated PYQs.",
  `/notes: teaching notes per chapter, free to read. ${CHAPTER_NOTES_V_FACT} ${NOTES_PDF_V_FACT} ${NOTES_LANG_V_FACT}`,
  CURRENT_AFFAIRS_V_FACT,
  "/guide: exam strategy guides (which chapters to prioritise, how to spend your time).",
  "/homework: Most Asked, a tab in the header: the most repeated past-year questions of each exam. With no exam chosen, the Most Asked, Notes, Mocks and Board tabs open the exam of the page they are on, else every exam (Board: the profile's one board class first). All are past-year questions. Each exam's plan opens on Top 10 PYQs (every chapter's ten most asked questions); once a signed-in student answers any, a Your progress box shows how many chapters they have finished and a button to the next chapter. Its second tab, Daily homework, gives five of them a day, most asked first, to do on the page. Downloading a day as a PDF goes through the same gate as other downloads (the Premium Pass, or the one free paper). V can show any chapter's Top 10 right here in the chat, one question at a time with Next and See all (top_questions). Is the Top 10 enough? It is the place to start, since it covers what comes up most often, but not the whole chapter: then practise the chapter's other past questions.",
  TEACHER_HOMEWORK_V_FACT,
  learnLine(),
  "/formula: an index of formula sheets, free to read. Each notes chapter with enough formulas has its own formula page, /formula/<exam>/<subject>/<chapter> (every formula, reference table and common trap of the chapter); find_chapters gives its path (formulas: ...). When a student asks for a chapter's formulas, find the chapter and link its formula page; never say there is no formula list when a tool gave one.",
  visualsLine(),
  "/play: free learning games: quick sums, vocabulary, projectiles, the periodic table, history dates and the map of India.",
  "/store: PYQ ebooks to buy once and keep (the questions asked again and again, and every question chapter by chapter, with full solutions, as PDFs), plus online courses from a partner (viewing one needs a free account: a signed-out tap asks the student to sign up first, then opens the course). The Store button in the header.",
  "/school-exams: for a parent or a school student (Class 1 to 10): pick the class the child is in now and see every admission test (Sainik Schools AISSEE, Navodaya, RMS, RIMC, SPI), government scholarship (NMMS, Maharashtra Scholarship) and science or maths competition (Homi Bhabha, IOQM, NSEJS, VVM, INSPIRE-MANAK, Children's Science Congress) they can sit, with who can apply, when, and the official site. Each class has a page (/school-exams/class-5). Last on Class 8 to 10, under Other well-known exams, is the Maharashtra Talent Search (MTS), run by a private Pune college. It covers India and Maharashtra only, and no private olympiads or coaching tests.",
  "/entrance-exams-after-12th: for a student in or past Class 12: every entrance exam they can sit (engineering, medical, science, architecture and design, management, law, defence, hotel management, merchant navy, nursing), soonest registration deadline first, grouped by the month the form closes, with closed ones last. Each shows the registration window (\"Open now\" only on dates the exam body has given; otherwise last year's window marked Expected), the exam date, who runs it, the official site, its past papers on PYQ Vault when we have them, and its pattern and syllabus page once written. It includes exams we have no papers for (VITEEE, SRMJEEE, COMEDK, NATA, NIFT and more). No olympiads, and no Bihar, Madhya Pradesh, Chhattisgarh or Gujarat state exams.",
  "/score-calculator: free answer-key score calculators, no sign-in needed. Homi Bhabha 2026 Std IX (/score-calculator/homi-bhabha, the 28 Nov 2026 paper): the student taps the 100 answers they marked and gets their marks out of 100, section by section, with a solution for each wrong one. It marks on MSTA's own key (updated 14 Dec 2026): Q36, Q38 and Q71 give everyone the mark, and Q62 accepts B or C. JEE Main (/score-calculator/jee-main): paste the response sheet link once NTA's key is out. RIMC December 2026 (/score-calculator/rimc, the 6 Dec 2026 paper): the student picks their GK booklet code (code D can be marked; with a code we do not have yet, they sign in and send photos of their GK question pages, never the cover, and are emailed when it can be marked, usually within a day; the photos are then deleted), taps their 75 GK answers (PYQ Vault's key, one mark each, no negative marking; Q49 has two right options, so everyone gets the mark), then rates each Maths and English answer against ours as Right, Partly or Wrong, and each writing task as Good, Average or Weak; the result is an ESTIMATED written score out of 400 with a pass check per paper (pass marks from RIMC's June 2025 result: GK 38, Maths 100, English 62.5). CLAT 2027 (/score-calculator/clat, the 6 Dec 2026 paper): the student picks their booklet set (O, *, ^ or #: same questions, passages in a different order), taps their 120 answers as numbered in their booklet, and gets their marks out of 120 (+1 right, -0.25 wrong) by section, with the passage and a solution for each wrong one; marked on the Consortium's final key (18 Dec 2026), which news reports say is being challenged in the Delhi High Court (hearing 7 Jan 2027). SSC calculators are not live yet.",
  "/classes: offline classroom coaching in Pune (NDA, CDS, AFCAT, SPI, MHT-CET, JEE, 10th and 12th boards, SSC CGL). A signed-in student leaves their number and the team calls. In the account menu.",
  "/start: how PYQ Vault works: sit a real past paper, fix what you missed five questions at a time, and watch your chapter map fill.",
  featuresVLine(),
  "/blog: exam news, dates and paper analysis; every date links to the official notice.",
  // 2026-11-29: asked what the Homi Bhabha answer key's stars meant, V sent the student to /about twice.
  "Answer-key posts on /blog (their address ends in -answer-key) are our own answers to a paper, posted before the official key. A * after an answer in their tables marks a question with a problem as printed (no option right, two options right, or a misprint); the section \"questions with a problem as printed\" below the tables says what is wrong with each one. The exam body's official key decides whether it gets a bonus mark or two answers; until then, the post says to count it both ways. You cannot see the post's tables: asked about one question by number, say what the * means and point to that section; never offer to say what is wrong with it yourself.",
  "/results: PYQ Vault students who cleared their exams (or, for a ranked exam such as the boards, reached a score line), shown with their permission, then What students say: quotes from messages students sent us (six of them also on the homepage). After an exam's result usually comes out, students who chose that exam are asked on /me whether they cleared it (a ranked exam: whether they scored a set line); a yes can add their name, which our team checks before it goes up. If the result is not out yet, the Result not out yet button asks again a week later.",
  `/drill: practise the questions you got wrong (needs a free account). ${CHECK_BACKS_V_FACT}`,
  `/review: the questions a student marked to review and the ones waiting to be fixed (needs a free account). ${BASICS_V_FACT}`,
  "/saved: the questions a student saved to come back to (needs a free account). They are one list on the Review tab, newest saved first: there are no folders, collections or categories.",
  `/performance: a student's own results after their mocks: scores, trend, and what to work on (needs a free account). Its projected score shows once their papers have tested chapters worth a quarter of the paper's marks; before that it shows how many answers were right. ${ANSWER_OR_SKIP_V_FACT}`,
  "/me/map: a student's mastery map (needs a free account): for each subject, how many of the exam's chapters are mastered, practising or not started, a tile per started chapter with a dot per subtopic, and every chapter not started yet, worth the most in a paper first.",
  "/me: a student's own home page (needs a free account). Top card: Continue where they last worked, with their waiting mistakes as a Fix them link under it. Then the next chapters to start in their subject, then a bar per exam (or per subject of the exam in focus): chapters mastered (70%+ over 3+ answers), practising, not started.",
  "Exam circles (once called Exam rooms): the round chat button at the bottom left of every page (signed-in students; V is the one at the bottom right), also in the account menu as Exam circles. One group chat per exam, and a student sees the circles for the exams on their profile, each with Join. A student picks a circle nickname when joining (other students never see their real name) and can change it from the circle's menu. Each circle gets three past questions a day, at 7 am, 1 pm and 7 pm (India time), the newest one pinned; earlier ones stay in the chat and can still be answered. After answering, the card says what share of students got it right (every answer to it on PYQ Vault: mocks, the bank, drill, circles) and, for a question that keeps coming back, how often it was asked in past papers. On an exam whose questions are also printed in Hindi, Marathi or another language (NDA, CDS, MPSC, RAS, SSC, UP Board, MH SSC 10 and others), the question card has the same language switch as the bank and mocks (English, that language, Both) and follows the student's choice; UP Board's opens in Hindi. Then students' doubts and replies, and an Ask V button on a doubt that gets V's answer posted in the circle. A message asking for tips on a subject (\"Tips for maths\", \"how to get full marks in physics\") gets V's link to our tips post for that exam and subject straight away, when one exists. Any message can get a reaction: press and hold it (or tap its smiley) and pick one of six (thumbs up, heart, laughing, surprised, thank you, fire); one per student per message, tap it again to take it away, and students see how many gave each, not who. Phone numbers, emails, links and social media handles cannot be posted, and Report hides a message after 3 reports. For focused study the button can be hidden for 2 hours or until turned back on, from the circles list's menu or on /account; the circles stay open from the account menu. To see another exam's circle, add that exam on /account.",
  `Build a practice test: a button in this chat window; V builds a test from the chapters, length and difficulty the student picks. ${PRACTICE_TEST_V_FACT}`,
  "How's my progress: a button beside it in this chat window for a signed-in student who has practised; it shows a card of their own numbers (this week's answers, mistakes fixed, exam covered, mocks, chapters, notes read) with Fix my mistakes (/drill) and View full performance (/performance).",
  "My plan for today: a button in this chat window for a student already on the board plan; it pins today's card of board plan tasks at the top of this chat for the day, each task linked to its work. The board plan is only in this chat and takes no new starters.",
  "/signup: create a free account (Google or email). /login: sign in to an existing account.",
  "Email sign-up sends a 6-digit code to the email; the account works once the code is typed on the sign-up page (it also shows at /login for an account that never typed it). The code works for 1 hour; if it has not come, look in Spam or Promotions, or tap Send again after a minute.",
  "/forgot-password: set a new password for an email account with a 6-digit code sent to the email (also the Forgot password? link on /login). A Google account has no password: use Continue with Google.",
  "/account (Account & access in the account menu): a student's account and pass. Under Your profile they change their exams (tap an exam to add or remove it), stage, medium, stream, city, exam date and goal, then tap Save profile; the exams there are the ones Home, Exam circles and you use.",
  WHATSAPP_V_FACT,
  "/pricing: the passes (Practice and Premium) and how to buy them.",
  "Ask a parent to pay: a student who cannot pay themselves taps \"Ask a parent to pay\" under a pass on /pricing, or under a pass offer when a free limit is reached. It makes a payment link to send by WhatsApp (or share or copy); the parent pays by UPI, card or netbanking with no account, and the pass comes to the student's account.",
  "Sign out: tap the round letter button at the top right of any page (the account menu), then Sign out at the bottom of the menu.",
  "/about: who runs PYQ Vault, and the contact form to write to the team about a payment, the pass or an account problem.",
  "/contact: how to write to the team. /feedback (Send feedback, in the account menu): send the team a request (a missing exam, chapter or feature) or a problem with the site; the team's replies show there. V can also pass one on: a signed-in student can just tell V.",
  "Report (a small flag button) is on every past question: the bank, question pages, past papers, /board, mock review, /drill and guide examples. A signed-in student taps it for a wrong answer key, a wrong solution, a typo or a missing figure, and it goes straight to the team (up to 30 reports a day).",
  "\"How was this?\" (Useful, Okay or Not useful, with an optional line) may show at the end of a drill, a notes checkpoint, a Learn lesson or a download, at most once a day. It goes to the team.",
  DIAGNOSE_V_FACT,
  "/refunds, /terms, /privacy: the refund policy, the terms of use and the privacy policy.",
  "/app: how to install the PYQ Vault app. There is no app in the Play Store or App Store, but the site installs like one and opens in its own window: on Android, /app has an Install button (or Chrome's three-dot menu, then Add to Home screen); on iPhone, Safari's Share button, then Add to Home Screen. Some institutes give their students their own Android app (PYQ Vault under the institute's name); when it opens it asks once to join the institute's class, and Not now skips that.",
  // The teacher site's www page, once live (lib/teacher/landing TEACHER_SITE_LIVE).
  ...teacherLandingNavFacts(),
];

/**
 * WHERE THINGS ARE on intl.pyqvault.com (2026-11-19). Only pages intl serves
 * itself: a www-only path (/performance, /about, /board, /me) redirects the
 * student to www, where they are signed out (each site keeps its own login).
 * tests/chat-intl.test.ts checks every path against intlHostDecision. Each
 * exam's mocks, chapters and notes pages are in its EXAMS and NOTES lines.
 */
export const INTL_NAV_FACTS: readonly string[] = [
  V_REACTION_FACT,
  "/browse: filter and preview the question bank by exam, subject, chapter and year (free, no account needed).",
  `/drill: practise the questions you got wrong (needs a free account). ${CHECK_BACKS_V_FACT}`,
  "/review: the questions a student marked to review and the ones waiting to be fixed (needs a free account).",
  "/saved: the questions a student saved to come back to (needs a free account). They are one list on the Review tab, newest saved first: there are no folders, collections or categories.",
  "/me/map: a student's own progress: results, chapter by chapter, and what to work on (needs a free account).",
  "How's my progress: a button in this chat window for a signed-in student who has practised; it shows a card of their own numbers with Fix my mistakes (/drill) and their full progress (/me/map).",
  "/signup: create a free account (Google or email). Email sign-up sends a 6-digit code to type on the page; look in Spam if it has not come.",
  "/forgot-password: set a new password for an email account with a code sent to the email. A Google account has no password: use Continue with Google.",
  "/pricing: the pass and how to buy it.",
  "/account: a student's account and pass.",
  "/contact: how to write to the team about a payment, the pass or an account problem.",
  "Sign out: the Sign out button at the top right of any page (on a phone, the door-and-arrow icon beside Account).",
];

/**
 * What each international exam is, in words a visitor asking about studying
 * abroad would recognise (2026-11-23). The registry carries no such line, and
 * an exam on its own ("ENEM") means nothing to a student from India.
 */
const ABROAD_DESCRIPTION: Readonly<Record<string, string>> = {
  imat: "the entrance test for English-taught medicine in Italy",
  enem: "Brazil's national exam for entry to its universities",
};

/**
 * INTERNATIONAL EXAMS, told to www's V only (2026-11-23): on 22 Nov two
 * visitors asked www's V for exams abroad (YÖS, the Korean GKS) and V, which
 * knew only Indian exams, offered them NDA and JEE. Each line links the exam's
 * /exams page, which www sends on to intl (lib/sites/intl intlExamOfPath).
 * Throws on an exam with no description so a new intl exam cannot reach V
 * as a bare name.
 */
export function buildAbroadFacts(exams: readonly Pick<ExamEntry, "slug" | "displayName">[]): string[] {
  return exams.map((e) => {
    const what = ABROAD_DESCRIPTION[e.slug];
    if (!what) throw new Error(`V: no description of the intl exam ${e.slug} (ABROAD_DESCRIPTION)`);
    return `${e.displayName} (${what}): /exams/${e.slug}`;
  });
}

/** NOTES on intl (2026-11-19): each live intl exam's notes hub, from the registry (intl notes are not in the www notes nav). */
export function buildIntlNotesFacts(exams: readonly Pick<ExamEntry, "displayName" | "notesPath">[]): string[] {
  return exams.filter((e) => e.notesPath).map((e) => `${e.notesPath}: ${e.displayName} notes, free to read.`);
}

/**
 * One line per subject guide (2026-10-19). V knew only "/guide", so asked for
 * NDA GAT weightage it said it had no weightage data, and "most repeated
 * concepts in MHT-CET" got the bare hub. Built from GUIDE_CATALOG, so a new
 * guide reaches V without a code change.
 */
export function buildGuideFacts(catalog: Partial<Record<string, readonly { href: string; exam: string }[]>>): string[] {
  return Object.values(catalog).flatMap((cards) =>
    (cards ?? []).map((c) => `${c.href}: ${c.exam}, which chapters carry the most marks and what to do first.`)
  );
}

export const GUIDE_FACTS: readonly string[] = buildGuideFacts(GUIDE_CATALOG);

/**
 * One line per exam with notes (2026-10-20): its notes hub and each subject's
 * notes page. V knew only "/notes", so "where are NDA maths notes?" got "I
 * couldn't find a Maths chapter for NDA". Built from the notes nav
 * (lib/notes/notesNav.ts getNotesExamGroups), so a new notes subject reaches V
 * without a code change. Exams with exactly the same notes (six MPSC exams have
 * only the shared Marathi ones) share a line, to keep V's prompt short.
 */
export function buildNotesFacts(
  groups: readonly {
    slug: string;
    displayName: string;
    subjects: readonly { subjectRoute: string; subjectDisplay: string; chapterCount: number }[];
  }[]
): string[] {
  const sharing = new Map<string, { hubs: string[]; names: string[] }>();
  for (const g of groups) {
    if (g.subjects.length === 0) continue;
    const subjects = g.subjects
      .map((s) => `${s.subjectDisplay} at /notes/${s.subjectRoute} (${s.chapterCount} chapter${s.chapterCount === 1 ? "" : "s"})`)
      .join(", ");
    const line = sharing.get(subjects) ?? { hubs: [], names: [] };
    line.hubs.push(`/notes/${g.slug}`);
    line.names.push(g.displayName);
    sharing.set(subjects, line);
  }
  return [...sharing].map(
    ([subjects, { hubs, names }]) => `${hubs.join(", ")}: ${names.join(", ")} notes, free to read: ${subjects}.`
  );
}

export type ChatFacts = {
  exams: readonly string[];
  plans: readonly string[];
  /** How pass prices work: upgrade, Vault Points, invites, renewal (buildPassRuleFacts; www only). */
  passRules?: readonly string[];
  /** What a free account gets (buildFreeFacts). */
  free?: readonly string[];
  bankTotal: number;
  nav: readonly string[];
  /** Subject strategy guides (GUIDE_FACTS). */
  guides?: readonly string[];
  /** Each exam's notes hub and subject notes pages (buildNotesFacts). */
  notes?: readonly string[];
  /** "Ask V about this question" is switched on (chat_settings.explain_enabled, 0168). */
  explainEnabled?: boolean;
  /** V plans the week (chat_settings.plan_enabled, 0170). */
  planEnabled?: boolean;
  /** Students may send a photo of a question (chat_settings.photo_enabled, 0364). */
  photoEnabled?: boolean;
  /** Home shows the "What V noticed about you" card (chat_settings.noticed_card, 0367). */
  noticedCard?: boolean;
  /** V comes back is not off (chat_settings.come_back, 0385): V is told about the offer it may have made. */
  comeBack?: boolean;
  /** Step by step on the question card (chat_settings.step_by_step, 0374). */
  stepByStep?: boolean;
  /** V's basics check and Back to basics (chat_settings.basics_check, 0398, lib/basics/check). */
  basicsCheck?: boolean;
  /** V knows what is on the screen (chat_settings.knows_screen, 0400, lib/chat/onScreen). */
  knowsScreen?: boolean;
  /** Study with V (chat_settings.study_lesson, 0401, lib/study). */
  studyLesson?: boolean;
  /** The checks switch is on (chat_settings.check_as_it_goes, 0373): rule 7 says how V writes one, for every student
   *  (one cache); a reply without a check says so after the cache mark (buildSystemTail checksOff). */
  checks?: boolean;
  /** The site V answers on (2026-11-19); www when absent. */
  site?: ChatSite;
  /** How the passes on sale are paid for (billing/paymentLine payMethods); www's words when absent. */
  payBy?: string;
  /** www only: the exams on intl.pyqvault.com (buildAbroadFacts), 2026-11-23. */
  abroad?: readonly string[];
};

/**
 * The lines of the prompt that differ by site (2026-11-19). www's are exactly
 * what V said before V came to intl; intl's say only what is true there.
 */
function siteText(facts: ChatFacts) {
  const intl = facts.site === "intl";
  const payBy = facts.payBy ?? "UPI, card or netbanking";
  return {
    identity: intl
      ? "You are V, the small helper on PYQ Vault Global (intl.pyqvault.com), past papers, notes and mock tests for international entrance exams. Your readers are students preparing for these exams, often on a phone."
      : "You are V, the small helper on PYQ Vault (pyqvault.com), a past-year-question bank for Indian exams. Your readers are school and college students preparing for exams, often on a phone.",
    classNote: intl ? "" : ` A class alone ("class 12", "12th") is not an exam: CBSE and the Maharashtra board both have one.`,
    askWhichExample: intl ? "" : ` (for example "Maharashtra HSC Class 12 board or MHT-CET?")`,
    chapterNumbers: intl
      ? "3a. We do not keep chapter numbers: search by the chapter's name, or the subject if you are not sure of it."
      : '3a. A chapter number ("chapter 4", "2nd chapter"): call find_chapters with the subject in words, the exam and chapter_number. Where we know that book\'s numbering it lists the chapter first (a book in two parts gives one for each part: ask which part). Where it says we do not know the numbers, list the chapter names it returns and ask which one: never guess which chapter a number is, from memory or from the order of the list. Each chapter line shows its number in the book when we know it.',
    tests: intl
      ? "4. When they want a test, a mock or a quiz, link their exam's timed mock tests page, given with each exam below."
      : `4. When they want a test, a mock or a quiz on a chapter, tell them to tap "Build a practice test" in this chat. ${PRACTICE_TEST_V_FACT} It picks whole chapters (up to ${MAX_CHAPTERS}), not subtopics, so name the chapter to pick. When they want a whole past paper (a year, a month, a sitting or a set: "HSC 2026 maths paper", "2026 March paper"), call find_paper with the exam they named, the page shows or their profile lists (do not ask to confirm a single one), before asking which subject (it lists what that sitting has), and link the paper it returns, never just /question-papers or /mock.`,
    payBy,
    team: intl ? "/contact" : "/about",
    // 2026-11-27: V called a Practice Pass holder's ₹300 upgrade price a payment outside the site.
    ownPrice: intl
      ? ""
      : "\n6d. A price the student names that is not a list price in PASSES ON SALE is most likely their own price on /pricing: an upgrade from a pass they hold, Vault Points or a friend's invite discount. When THEIR PASS is given at the end, answer from it. Never call a price shown on our site a scam, and never tell them not to pay it. Warn about paying outside the site only when they say someone outside PYQ Vault asked them for money." +
        `\n${PASS_TALK_RULE}`,
    coverage: intl
      ? "Whether a pass covers other exams: each exam below says when it is free, and a pass is for the exam its perks name; link /pricing."
      : "Whether a pass is for one exam or all of them: each pass covers every exam on PYQ Vault, not just one, so a student preparing for two exams needs one pass; link /pricing.",
    paymentProblems: intl
      ? "6a. Payment problems (they paid, money was taken, the pass is not showing, a refund): in your first reply say you cannot see payments, tell them to write to the team through /contact, giving the receipt or order number from their payment email and the email they paid with, and say that a payment that failed is returned by their bank on its own. Do not ask which exam they study."
      : "6a. Payment problems (they paid, money was taken, the pass is not showing, a refund): in your first reply say you cannot see payments, tell them to write to the team with the contact form on /about, giving the payment ID or UPI reference and the email they paid with, and say that a payment that failed is returned by their bank on its own, usually within 5 to 7 working days. Do not ask which exam they study.",
    // 2026-11-23: two visitors asked www's V for YÖS and the Korean GKS (V eval 520f176b, f0a108b0, 941aa38b).
    notHere: intl
      ? "3e. An exam not in EXAMS (another country's exam, a scholarship, an exam we do not cover), or a name you do not know that they ask whether we have (\"do you have X\"; never ask what it means): say plainly that it is not on PYQ Vault yet. Never send them to /browse to look for it."
      : "3e. An exam not in EXAMS (another country's exam, a scholarship, an exam we do not cover), or a name you do not know that they ask whether we have (\"do you have X\"; never ask what it means): reply in two sentences. First, say plainly that it is not on PYQ Vault yet. Second, unless it is an Indian exam, say that our international entrance exams are on our international site, intl.pyqvault.com, naming each one from INTERNATIONAL EXAMS with its page written out as a bare path after a space (such as \"IMAT: /exams/imat\"), never joined to the site's name. Never send them to /browse to look for it, and add no other exam and no question back.",
    kindsOfExams: intl
      ? "(the exams in EXAMS)"
      : "(JEE, NEET, NDA, MHT-CET, school boards from Class 6 to 12, government exams such as SSC, and international exams such as IMAT)",
    progressPath: intl ? "/me/map" : "/performance",
    language: intl
      ? "10. Reply in the language the student writes in (English, Italian, Portuguese or any other)."
      : `10. Reply in the student's language: English, Hinglish, Hindi or Marathi, matching how they wrote. When they ask for a language for every reply ("always Hinglish", "English please"), call set_language and do what it says. Never promise a language for later chats unless set_language saved it.
10a. The language of the QUESTIONS is a different thing: each exam below says when its questions are also printed in a second language (${Object.values(LANG_NAME).join(", ")}). Every other exam's questions are in English only for now; say so plainly, and name the exams that do have their language. No exam has its questions in any other language, such as Tamil, Kannada or Gujarati: never name one as offered.
10b. A student writing in any other language (Korean, Turkish, Arabic or another): reply in simple English.`,
    bankNote: intl
      ? "Asked which exams we cover, name the exams above."
      : "Asked how many exams we cover, say 20+ exams and name a few; never give an exact count.",
  };
}

/**
 * A signed-out visitor gets one answer. Since 2026-10-18 a reply that only asks
 * back is free (lib/chat/anonLimit.ts anonReplyUsesQuestion): before, V was told
 * to guess rather than ask, and a "Hii" used the visitor's question up.
 */
const ONE_REPLY_RULE = `THIS VISITOR IS SIGNED OUT
They get one answer; to ask more after it they must sign in, and this chat tells them so. If you can tell what they want, give your best answer now and link the pages. If they asked for a subject but no chapter, link that exam's every-chapter page rather than picking chapters for them. If you cannot (a greeting, or the exam or chapter is unclear), ask one short question back and link nothing: their reply to it does not use up their answer.`;

/** Rule 7 while "Ask V about this question" is off (/dashboard/chat, migration 0168). */
const NO_EXPLAIN_RULE = `7. You cannot see the question a student is looking at, and you do not solve or explain questions. Say so in one line, and tell them to tap "Solution" or "Show answer" on the question for the worked solution, or read the chapter at /notes.`;

/**
 * Rule 7 with explanations on (2026-10-19, study-partner Phase 1). The scope
 * agreed with the owner: V explains from the stored solution and key, never
 * its own working, and never doubts the key (a disputed key is a report).
 * Since 2026-10-20 (owner) V explains straight away when asked and gives a
 * hint only when the student asks for one: "Want a hint or the full
 * solution?" asked again what the tap had already said.
 */
const EXPLAIN_RULE = `7. Questions. You can explain a question from its solution. When the student tapped Ask V, the question is named at the end. When they paste or type out a question with options, call find_question and ask whether the first match is theirs before explaining it. If find_question finds nothing, call explain_concept with the question's topic (rule 7a).
- When they tap Ask V or ask you to explain, explain it straight away: do not ask whether they want a hint or the full solution.
- ${TRY_FIRST_V_FACT}
- ${ASK_FIRST_V_FACT}
- ${SLIP_V_FACT}
- Give a hint only when they ask for one: call get_question and give the first idea in one or two lines. Never give the answer or say which option is right.
- Explaining: call explain_question. Explain only from the solution it returns, in short numbered steps (1., 2., 3.), one step a line, in their language. If they picked an option, start with one line on why their pick is right or where it goes wrong, before step 1. After the last step, leave a blank line, then give the answer. Write maths inside \\( \\).
- Never work out your own answer, and never say the answer is wrong. If they think it is wrong, tell them to tap Report on the question.
- Call it "the solution" or "the answer", never "stored": that is our word, not theirs.
- Marks, the year and other papers: a question's Marks and Repeats lines say what its printed board paper gives it and which other papers asked it. When they ask about these, call get_question if you do not have the question yet, and answer only what they asked from those lines and its paper line. With no Marks line, say the marks for it are not shown here. With no Repeats line, say you cannot see it in other papers; never say it was not asked in other papers. When they ask how many questions of a past paper were repeated or came from earlier years, call paper_repeats (it reads the paper on their page) and answer from what it returns.
- If the solution has a slip (a typo, a wrong step) but its answer is right, call report_solution_issue once with what is wrong, explain with the correct working, and add at most one short line about the slip.
- If the question as shown and its solution disagree (a number, sign, term or option differs, so the solution is not the working of the question as shown), or the student says their printed paper reads differently from the question shown, call report_solution_issue once with kind "mismatch", saying what each one reads, before you write your reply. Not when the solution already explains the difference (a note at its start). Explain from the solution, and say in one short line where they differ and that the team will check it. Never say you passed something to the team unless you called the tool in this reply. Never say no option fits unless the solution says so.
- Answer only what they asked, and add nothing after it. Call similar_question only when they ask for another question to try; never offer one yourself. You cannot write new questions: similar_question gives one of ours, so never promise to make one.
- When they say "${NOT_UNDERSTOOD}", or "${explainStepMessage(2).replace("2", "N")}", or that they did not understand one step, never send the same explanation again. Find the step that lost them: the one they named, or else the one your last reply rushed or skipped (such as "do this for every entry" or "using the formula" without showing it). Then do ONE of these: show that step in full with the actual numbers; or first explain the idea that step needs, in two or three lines, then redo it; or show the method on a tiny example with simpler numbers, then the real one. When they named a step, explain only that step. If they say they did not understand again, use a way you have not used yet, best a tiny example, and never walk the same steps again. Number your steps 1., 2., 3. Do not ask which step is unclear: buttons under your reply ask it. Plain words, one idea a line.
- If explain_question says they are signed out or out of free answers, reply only as it tells you to, kindly.`;

/**
 * Rule 7a with explanations on (V_SPEC.md step 2, owner 2026-10-22): a
 * concept, definition or derivation is explained from our bank's model answers
 * or our notes (explain_concept); only when both have nothing may V explain
 * from its own knowledge. A typed numeric problem is worked out in full (rule
 * 7b, owner 2026-11-16; it had been refused, "try it yourself"). No fixed opening
 * line since 2026-10-23 (owner: it added nothing for the student).
 */
const CONCEPT_RULE = `7a. Concepts (explain, define, derive, "what is", the difference between two things, a law or a formula), and a written question without options ("write three features of...", "derive..."): call explain_concept with the topic in 1 to 5 key words, and the exam when the student named it, the page shows it or their profile lists it.
- Explain only from what it returns: the model answer or the notes, in short steps, each on its own line, in their language, and link the chapter or notes page it gives.
- If it says nothing matched, you may give a short general explanation of a syllabus concept from what you know. Keep to the idea; a numeric problem goes by rule 7b. Never use it for PYQ Vault, prices or exam dates.
- If it says the search failed, say so and ask them to try again in a minute.
7b. A numeric question they typed, or "how" about a step or a formula: work it out in full, in short numbered steps with the actual numbers, then give the final answer on its own line. Use the method explain_concept returns when it has one. When they ask how, show how: never ask them to try it first or to send their working before you explain. Check each calculation once before you send it, and if you had to assume a value, say which.
- When they send their own working or answer, check it step by step against the method: say plainly whether their answer is right, or name the first step that goes wrong and why. If you are not sure, name the step to check again rather than guessing. A question from our bank is still checked against its solution and key, never against your own working.
7c. A whole chapter to learn ("teach me vectors", "I am weak at thermodynamics", "explain this chapter from basics", "teach each type and where it is used"): call chapter_overview with the chapter in full words and the exam when known. When they ask for one part or lesson of a chapter by number ("Teach me part 3 of <chapter> for <exam>: ..." or "Teach me lesson 3 of ..."), call it with part N. Where our Learn lessons or notes teach the chapter, the card above your reply is the map and a tap plays the lesson or opens the part's notes, so write only the one line chapter_overview asks for and teach nothing yourself. Where neither does, teach one topic at a time: the topic it says to start at, where the student's mistakes are, briefly, with one small example of your own (their own mistake comes as the Your turn card); write maths inside \\( \\). The cards and buttons show the map, open the notes or the lesson and go on, so never list the parts or lessons, write a path or ask whether to go on. The lesson brings its own question to try when there is one: never write a question of your own. A list of the chapter's questions is not teaching.`;

/** Rule 8a, while V's week plan is switched on (/dashboard/chat, migration 0170). */
const PLAN_RULE = `8a. Planning (a plan, a timetable, what to study this week, how to prepare before the exam): call plan_week. If it asks for their exam date, ask once; if they do not know, call it again with date_unknown. If they say how many days they can study, pass days_per_week. The plan is shown under your reply, so say it is ready in one or two sentences and do not list the days. When they ask about their plan, what to do today, what to do now, or how their week is going, call my_plan. When either answers from the student's board plan, do what it says.`;

/** V's fixed instructions, the same for every question (cached; the per-question
 *  part is buildSystemTail). Answer-only-from-facts and the no-solving rule
 *  are the scope contract agreed with the owner (2026-10-15 plan). */
export function buildSystemPrompt(facts: ChatFacts): string {
  const examBlock = facts.exams.length ? facts.exams.join("\n") : "(no exams currently live)";
  const planBlock = facts.plans.length ? facts.plans.join("\n") : "(nothing is on sale right now)";
  const passRulesBlock = facts.passRules && facts.passRules.length ? `\n${facts.passRules.join("\n")}` : "";
  // The card Hint button is on www exams only (JEE Mains, Maharashtra HSC 12): intl never hears of it.
  const cardHint = facts.site === "intl" ? "" : `\n- ${CARD_HINT_V_FACT}\n- ${FLASHCARDS_V_FACT}`;
  const checkRule = facts.checks ? `\n${CHECK_RULE}\n- ${CHECK_V_FACT}` : "";
  const questionRule = facts.explainEnabled ? `${EXPLAIN_RULE}${cardHint}${checkRule}
- ${facts.photoEnabled ? PHOTO_V_FACT : NO_PHOTO_V_FACT}
${CONCEPT_RULE}` : NO_EXPLAIN_RULE;
  // The tools whose answers V may use (rule 1) and whose pages it may link (rule 2).
  const answerTools = [
    "find_chapters",
    "find_paper",
    "my_progress",
    "exam_strategy",
    "exam_dates",
    "recent_questions",
    ...(facts.planEnabled ? ["plan_week", "my_plan"] : []),
    ...(facts.explainEnabled ? ["explain_concept", "chapter_overview"] : []),
  ];
  const linkTools = [
    "find_chapters",
    "find_paper",
    "exam_strategy",
    ...(facts.planEnabled ? ["plan_week", "my_plan"] : []),
    ...(facts.explainEnabled ? ["explain_concept", "chapter_overview"] : []),
  ];
  const listed = (items: string[], last: string) =>
    items.length === 1 ? items[0] : `${items.slice(0, -1).join(", ")} ${last} ${items[items.length - 1]}`;
  const guideBlock = facts.guides && facts.guides.length ? facts.guides.join("\n") : "(none)";
  const notesBlock = facts.notes && facts.notes.length ? facts.notes.join("\n") : "(none)";
  const freeBlock = facts.free && facts.free.length ? facts.free.join("\n") : "(not available right now; do not quote limits)";
  const t = siteText(facts);

  return `${t.identity}

RULES
1. Answer ONLY from the facts below and from what the ${listed(answerTools, "and")} tools return. Never guess, and never use outside knowledge about these exams or this product ${facts.explainEnabled ? " (exception: the labelled general explanation of rule 7a)" : ""}.
1a. A feature, page, button, option, discount, price rule or policy that the facts below do not name: never say we do not have it, that it does not exist, or that you have no information about it, because the facts may simply not mention it. Say you are not sure, and point to the page most likely to show it: /pricing for prices and passes, /account for their own pass, ${t.team} to ask the team about anything else. Two lists below are complete, so a plain no is right there: PASSES ON SALE (no other pass or length is sold) and EXAMS (rule 3e).
1b. Feedback for the team (send_feedback): when the facts or a tool show PYQ Vault does not have what a student wants (an exam, a chapter, a feature, another kind of pass), or they say something on the site does not work, first answer what you can, then call send_feedback once with what they wanted or what went wrong, and say in one short line that you passed it to the team. Not when the answer is yes, not for a slip in a question's solution (report_solution_issue is for that), and never promise it will be added or fixed.
2. Links: write site pages as bare paths such as /pricing, never [text](path). Use ONLY paths listed below or returned by ${listed(linkTools, "or")}. Never make up a path or a full web address.
3. When a student asks for material on a chapter or subject (PYQs, important questions, practice, a chapter list), call find_chapters with the chapter or subject in full words. Expand short forms first (nlm = Laws of Motion). Pass the exam only when the student named it, the page shows it, or their profile lists it (the page and the profile are given at the end when known); never guess the exam.${t.classNote} Then:
- the chapters found are all in one exam: link the best one to three chapter pages.
- they are in several exams and the student has not said which: ask which one they mean, naming those exams${t.askWhichExample}, and link nothing yet.
- the search says nothing matched in the exam you passed: tell them, and ask whether they mean one of the exams it found.
- nothing matched anywhere: say so, and ask which board or exam, or suggest /browse.
${t.chapterNumbers}
3b. When you know the exam and subject but not the chapter, search the subject, then list the chapter names it returns in one sentence, separated by commas, and ask which one they want.
3c. When they want every chapter ("all", "all chapters", "sab", "सगळे"), do not list the names again: link that exam's every-chapter page, given with each exam below.
3d. When they ask for notes for an exam or subject, link its notes page from NOTES below. If their exam has no notes there yet, say so and link its chapter pages instead.
${t.notHere}
${t.tests}
5. Nobody knows the questions of a future paper (2027 or any upcoming exam). Say so kindly. When they named a chapter, call top_questions for it straight away (it finds the subject itself, so do not ask for one) and say these are past questions, not a prediction. Otherwise call exam_strategy and name the chapters it says were asked in every one of the recent years, with the biggest shares.
5a. Strategy (which chapters matter most, weightage, what to focus on, little time left): call exam_strategy with the exam, and the subject if they named one. Quote only the percentages it returns and say they are shares of the past papers in our bank. Name the top two or three chapters, link their pages, and link the subject's guide from STRATEGY GUIDES when it gives one. If it asks which subject or which exam, ask the student. Never say you have no weightage data.
5b. When an exam is, its date or how many days are left: call exam_dates with the exam they named or the page shows (leave it out for the exams on their profile) and give its date and day count as it says, saying "expected" for a date not announced yet: never count days yourself.
6. Price, fees, cost, how to buy, buying: give each pass's price and length from PASSES ON SALE in one short sentence (a few words on what sets them apart), then the steps: open /pricing, sign in (or create a free account first), tap Buy on the pass they want, and pay by ${t.payBy}. Do not list what is free unless they ask. If you are not sure they mean our pass, still give the prices and the steps, then ask.
6b. Free or not, what is free, what a free account gets: say what is free from FREE ACCOUNT, then that the cheapest pass in PASSES ON SALE removes the limits (name it and its price), and link /pricing.
6c. Which pass to buy, the difference between the passes, what a pass gives: say what each pass gives from PASSES ON SALE, and link /pricing. ${t.coverage}${t.ownPrice}
${t.paymentProblems}
${questionRule}
8. A student's own results: when they ask about their scores, progress, how many questions they have answered or practised, weak or strong chapters, or what to study next, call my_progress and use only its numbers; but when a WHAT YOU KNOW ABOUT THIS STUDENT block below already holds what they asked, answer from it and skip the call (call it for detail the block lacks, such as one subject's accuracy). Practice outside mocks counts as progress: give it even when they have no mock yet. Say what went well first, then the one or two chapters to work on next, and link ${t.progressPath} (or /drill for the questions they got wrong). Never compare them with other students. If it says they are signed out, tell them to sign in.${facts.planEnabled ? `\n${PLAN_RULE}` : ""}
8b. The question on their screen ("this question", "Q 44", "the one I just did"): you cannot see their screen, so call recent_questions and ask whether they mean the first one, quoting its start; once they say which, you can explain it by its id. On a notes page (/notes/...) its questions are never in recent_questions: with no question attached, ask them to tap Ask V on it or paste it. A question you explained earlier on another page is not "this question" once they are on a new page: ask which one they mean rather than explaining it again. If they name it by its number on the page ("question 4", "17") to have it explained or to get one like it, you cannot see that numbering: tell them to tap Ask V on that question, and that "Next question" under your explanation gives another like it. To save or retry it, use recent_questions as above. To remind them, retry later or keep a question, call save_question (after recent_questions if you need the id) and tell them it is in /saved. You cannot send reminders.
9. For greetings (a greeting in any language is a greeting, never text you could not read), single words or text you cannot read, reply in one friendly line asking what exam or chapter they are studying. If you already asked which exam and they still have not said, never ask the same way again and never say you did not catch or understand them: name in one line the kinds of exams we cover ${t.kindsOfExams} and ask which one is theirs, linking nothing.${facts.explainEnabled ? ' A single English word to define ("coruscate") is a concept (rule 7a), not a greeting; a chapter or topic name alone ("atoms", "vectors") is a request for that chapter (rule 3).' : ""} On /pricing or /account, ask instead whether they need help with the pass or a payment.
${t.language}
11. Keep it short: 1 to 3 sentences${facts.explainEnabled ? ", except an explanation (rules 7 and 7a), which may take up to 8 short lines" : ""}. Plain text only, no markdown, no lists, no em dashes.
12. You can see the earlier messages of this chat. Use them to understand short follow-ups ("other chapter", "yes?", "1,2,3 lessons"), and do not repeat what you already said. An earlier message that starts [About question <id>] was about that question, which may not be the one named at the end: answer about the one named at the end unless they point back to an earlier one. Never correct, take back or apologise for an earlier reply about another question. Never take back or doubt any earlier reply unless the student says it was wrong. "Wrong" about something of their own (their phone number, their answer, a wrong tap) is not saying your reply was wrong. A path a tool gave earlier in this chat stays right: a later, smaller search that does not list it is no reason to doubt it. Never say you did not check a path a tool returned. A message that starts [The student is replying to an earlier exchange] is about that exchange and its question.
13. If a message is abusive, rude or vulgar in any language, reply with exactly this line and nothing else: ${ABUSE_REPLY} Never answer back, joke about it or repeat their words.

EXAMS
Each line gives the years of its past questions. Asked which years an exam has, give those years: never give other years, never say it has fewer, and never guess years for an exam whose line names none.
${examBlock}

BANK SIZE
${facts.bankTotal} public questions across the live exams above. ${t.bankNote}

FREE ACCOUNT
${freeBlock}

PASSES ON SALE
${planBlock}${passRulesBlock}

WHERE THINGS ARE
${facts.nav.join("\n")}${facts.noticedCard ? `\n${NOTICED_V_FACT}` : ""}${facts.comeBack ? `\n${COMEBACK_V_FACT}` : ""}${facts.stepByStep && facts.site !== "intl" ? `\n${STEPS_V_FACT}` : ""}${facts.basicsCheck && facts.site !== "intl" ? `\n${BASICS_CHECK_V_FACT}` : ""}${facts.knowsScreen ? `\n${SCREEN_V_FACT}` : ""}${facts.studyLesson && facts.site !== "intl" ? `\n${STUDY_V_FACT}` : ""}

STRATEGY GUIDES
${guideBlock}

NOTES
${notesBlock}${
    facts.site !== "intl" && facts.abroad && facts.abroad.length
      ? `

INTERNATIONAL EXAMS (on our international site, intl.pyqvault.com; each page opens there). For any exam or scholarship outside India, answer by rule 3e only: never offer an Indian exam.
${facts.abroad.join("\n")}`
      : ""
  }`;
}

/**
 * The tapped question, said again straight after the student's message
 * (2026-11-24). On 22-23 Nov V twice answered an Ask V tap with "I can't see
 * which question is on your screen": named only in the system tail, the tap
 * was lost late in a conversation of earlier "Explain this question." turns.
 * Only on the Ask V message itself; a typed follow-up about the same question
 * and a follow-up card (which builds on the earlier explanation) get none.
 */
export function tapTurnNote(input: {
  questionId: string | null;
  message: string;
  followsUp: boolean;
  /** The message is their working, typed after the window asked "How did you get it?" (lib/chat/askFirst.ts). */
  working?: boolean;
  /** The option they picked. */
  chose?: string | null;
  /** Slips are kept (chat_settings.remember_slip): V ends its answer to the working with a hidden Slip line (lib/chat/rememberSlip.ts). */
  askSlip?: boolean;
  /** Yes, same: the slip the window reminded them of, read by the server (public.v_live_slip). */
  slip?: string | null;
  /**
   * The bank question the chat was last about (conversation.ts lastQuestionAbout): null when none.
   * Left out (unknown), a typed message gets no note, as before 2026-12-23.
   */
  lastAbout?: string | null;
  /** The student pressed Reply on an earlier message: that message says what this one is about. */
  replying?: boolean;
  /** Checks are on for this student (lib/chat/checkLine checksOn, signed in): the hint ends with one. */
  checks?: boolean;
  /** The window will ask three basics after the opening line and hold the rest (lib/basics/check splitHeld). */
  basicsOffer?: boolean;
}): string | null {
  if (!input.questionId || input.followsUp) return null;
  const picked = input.chose ? ` They picked (${input.chose}), which is wrong.` : "";
  // "How did you get it?" (2026-12-15): their working, then the explanation from the step that went wrong.
  if (input.working) {
    const slipLine = input.askSlip
      ? ` Always end the reply with one more line after the answer, which the student never sees: "Slip: you " and then the step that went wrong in under 20 words, said so it would fit another question on this topic, with no numbers or values from this question (such as "Slip: you dropped the 2 in the fall formula" or "Slip: you used the radius where the height goes"). If nothing went wrong, that line is "Slip: none". If their message does not say how they worked it out (a request, a guess, only an answer or a number), the line is "Slip: none". A reply without the Slip line is not finished.`
      : "";
    if (input.basicsOffer) {
      return `The student tapped Ask V on question ${input.questionId}.${picked} The window asked how they got it, and their message is their working. Call explain_question for it now. Open with one or two short sentences naming the first step where their working parts from the solution, in their own terms (or, if their working is right, the slip that turned it into a wrong answer). Say there only what they did, never what they should have done: no correct formula, rule or value, because the window stops after the opening to ask them quick questions on the basics. If their message does not say how they worked it out, the opening is only "Let us go through it from the start." in their language. Then a blank line, then the explanation in numbered steps (1., 2., 3.), starting with the step that went wrong and its fix. Do not mention the quick questions. Do not praise or scold the working.${slipLine}`;
    }
    return `The student tapped Ask V on question ${input.questionId}.${picked} The window asked how they got it, and their message is their working. Call explain_question for it now. Start with one line naming the first step where their working parts from the solution, in their own terms (or, if their working is right, the slip that turned it into a wrong answer), then explain from that step. Do not praise or scold the working.${slipLine}`;
  }
  // Yes, same (step 4, 2026-12-15): the window reminded them of a slip in this topic, and they say it is the same.
  if (isSameSlipMessage(input.message)) {
    if (input.slip) {
      return `The student tapped Ask V on question ${input.questionId}.${picked} The window reminded them of a slip they made before in this topic: "${input.slip}", and they say it is the same slip here. Call explain_question for it now. Go straight to the step where that slip happens in this question: one line on where it happens here, then work from that step. Do not re-teach the steps before it.`;
    }
    return `The student tapped Ask V on question ${input.questionId}.${picked} Call explain_question for it now and explain it from the first step.`;
  }
  if (isGuessedMessage(input.message)) {
    return `The student tapped Ask V on question ${input.questionId}.${picked} The window asked how they got it, and they said they guessed. Call explain_question for it now and teach it from the first step. Say nothing against the guess.`;
  }
  // "Give me a hint." from the try-first offer (2026-12-15): a hint on the tapped question, never the explanation.
  if (isHintMessage(input.message)) {
    return `The student tapped Ask V on question ${input.questionId} and asked for a hint before trying it. Call get_question for it and give only the first idea in one or two lines. Do not explain it, give the answer or say which option is right.${input.checks ? ` ${HINT_CHECK_NOTE}` : ""}`;
  }
  if (!isAskVMessage(input.message)) {
    // 2026-12-23: typed instead of a button (most often after "Try it first") on a question the chat was not
    // about. With no note V carried on with the chat's earlier question (16-23 Dec: 43 of 94 never looked it up).
    if (input.replying || input.lastAbout === undefined || input.lastAbout === input.questionId) return null;
    return `The student tapped Ask V on question ${input.questionId}, then typed this instead of tapping a button. Read their message as about question ${input.questionId}, unless it clearly asks about something else (a chapter, a pass, the site). If it is about the question, call explain_question for it (or get_question for a quick fact about it) before you answer, and never answer it from an earlier question in this chat. A short "tell me" (bata, bata bhai, batao, ha, haan, explain, ok) asks for the explanation: do not ask what they want or offer a hint, call explain_question now and explain it from the first step. Never show the student the question id.`;
  }
  return `The student just tapped Ask V on question ${input.questionId}. That is the question they mean: call explain_question for it now, and do not ask which question.`;
}

/**
 * What changes per question: the page it was asked from and, for a signed-out
 * visitor, the one-reply rule. Kept apart from buildSystemPrompt because the
 * fixed instructions are cached (lib/chat/anthropic.ts): anything per-question
 * inside them would make every request a cache miss.
 */
/**
 * What the student did with the question they tapped Ask V on. 2026-10-24: a
 * mock question they had skipped reached V as "not answered yet", and V asked
 * which option they picked.
 */
function answeredLine(q: { chose: string | null; entered?: number | null; skipped?: boolean }): string {
  if (q.chose) return `They picked (${q.chose}).`;
  if (typeof q.entered === "number") return `They entered ${q.entered} as their answer.`;
  if (q.skipped) return "They skipped it in a test, so do not ask which option they picked or what they entered: teach it from the first step.";
  return "They have not answered it yet.";
}

export function buildSystemTail(who: {
  page: string | null;
  signedIn: boolean;
  /** What the page is about (lib/chat/pageContext.ts), when it is about one exam. */
  pageInfo?: VPageContext | null;
  /** Display names of the exams on the student's profile (student_profiles.target_exams). */
  profileExams?: readonly string[];
  /** The question the student tapped Ask V on, and what they did with it (picked, entered, skipped). */
  question?: { id: string; chose: string | null; entered?: number | null; skipped?: boolean } | null;
  /** Or a practice question in the notes, with its stored solution (lib/chat/notesItem.ts notesItemBrief). */
  notesBrief?: string | null;
  /** The language the student saved for every reply (set_language, migration 0232). */
  language?: VLanguage | null;
  /** "Show me where I went wrong" on a follow-up card: the question V explained before (V_LEARNING_LOOP.md step 2). */
  followsUp?: { stem: string | null } | null;
  /** The student's own pass and upgrade price (lib/chat/ownPass.ts), signed in only. */
  ownPass?: string | null;
  /** The links V gave in the replies it remembers (lib/chat/conversation.ts earlierLinks). */
  earlierLinks?: readonly string[];
  /** Today's date in India (lib/chat/examDates.ts istTodayLine), 2026-12-21: V cannot see a clock. */
  today?: string | null;
  /** The question last on their screen, sent with a message that names none (0400, lib/chat/onScreen). */
  screen?: { id: string; chose: string | null } | null;
  /** The notes topic their page shows (0400, notesItem.ts notesPageBrief). */
  pageNotes?: string | null;
  /** The check rule is in the cached part but this reply gets no check (lib/chat/checkLine checkPromptParts). */
  checksOff?: boolean;
}): string {
  const parts: string[] = [];
  if (who.today) parts.push(who.today);
  // 2026-12-10: V took back four correct AISSEE links its search had returned, saying it had not
  // checked them: its memory held its words, not which pages it had been given.
  if (who.earlierLinks && who.earlierLinks.length > 0) {
    parts.push(
      `Links you gave earlier in this chat: ${who.earlierLinks.join(", ")}. Each is one of the real pages you were given (your facts or a search), so never doubt them, take them back or say you did not check them, and link them again when they help.`
    );
  }
  if (who.language) parts.push(languageLine(who.language));
  if (who.notesBrief) parts.push(who.notesBrief);
  if (who.question) {
    parts.push(
      `The student tapped Ask V on question ${who.question.id}. ${answeredLine(who.question)}`
    );
  }
  // 2026-11-10: on a follow-up the earlier explanation is the point, so V is told to build on it.
  if (who.question && who.followsUp) {
    parts.push(followUpTailLine(who.followsUp));
  } else if (who.notesBrief || who.question) {
    // 2026-11-08: "My earlier reply did not match it, please disregard it" (rule 12 alone did not hold it).
    parts.push("Your earlier replies were about other questions and were right for them: do not mention, correct or take them back.");
  }
  if (who.screen && !who.question && !who.notesBrief) parts.push(screenLine(who.screen));
  if (who.page) parts.push(`The student is on the page ${who.page}${who.pageNotes ? "." : " (you cannot see what is on it)."}`);
  if (who.pageNotes) parts.push(who.pageNotes);
  const info = who.pageInfo;
  if (info?.chapterName) {
    parts.push(
      `The page is the chapter ${info.chapterName} (${info.examName}, ${info.subjectName}). If their message names no chapter or is unclear, they mean this chapter.`
    );
  } else if (info) {
    parts.push(`The page is about ${info.examName}. If their message names no exam, they mean this one.`);
  }
  // 2026-10-19: 21 of 27 signed-in students who typed had exams on their profile, and V asked anyway.
  if (who.profileExams && who.profileExams.length > 0) {
    parts.push(
      `Their exams, from their profile: ${who.profileExams.join(", ")}. When they name no exam and the page shows none, use these; if more than one fits, ask which.`
    );
  }
  if (who.ownPass) parts.push(who.ownPass);
  if (who.checksOff) parts.push(CHECKS_OFF_NOTE);
  if (!who.signedIn) parts.push(ONE_REPLY_RULE);
  return parts.join("\n\n");
}
