/**
 * Which questions get a page of their own (QUESTION_PAGES_SPEC.md sections 6
 * and 9). Pure. Spec: tests/question-pages.test.ts.
 *
 * Started as a pilot (owner 2026-12-01: JEE Mains, the Maharashtra HSC Class 12
 * board papers and SSC CGL 2025) and rolls out in waves (owner 2026-12-15):
 * pages take weeks to be picked up, so each wave goes live about a month
 * before its exams. Every registry exam has a wave or a reason to stay out;
 * tests/question-pages.test.ts fails for a new exam until it gets one.
 *
 * The rule inside an exam: past-year questions only, never a cancelled one,
 * and only with a worked solution: a page that is a stem and a letter is the
 * thin page the November core update punished (the Learn lessons, ~40 words).
 * The same rule runs in SQL for the lists (question_page_pool, migration 0305,
 * given MIN_SOLUTION_CHARS and each entry's year), so a page and the links to
 * it cannot disagree.
 *
 * The names keep "pilot" (QUESTION_PAGE_PILOT, isPilotQuestion) because a
 * dozen files read them; they now mean "the exams live today".
 */
import { EXAM_REGISTRY, getExamBySlug, type ExamEntry } from "@/lib/exam/examContext";

export type PilotEntry = {
  examSlug: string;
  /** The `exams` row's name. */
  examName: string;
  /** One year only, or null for every year. */
  year: number | null;
};

type WaveEntry = {
  examSlug: string;
  /** 0 = the pilot (live 2026-12-02); 1-3 = the rollout. */
  wave: number;
  /** One year only, until `allYearsFromWave` (SSC CGL). */
  year?: number;
  allYearsFromWave?: number;
};

/**
 * Wave 1: the boards (exams from 8 Feb 2027). Wave 2: the entrance exams
 * (mostly April-May). Wave 3: the government-job exams (no single peak), and
 * SSC CGL's other years. Release a wave by raising QUESTION_PAGES_LIVE_WAVE.
 */
export const QUESTION_PAGE_WAVES: readonly WaveEntry[] = [
  // Wave 0: the pilot.
  { examSlug: "jee-mains", wave: 0 },
  { examSlug: "mh-hsc-12", wave: 0 },
  { examSlug: "ssc-cgl", wave: 0, year: 2025, allYearsFromWave: 3 },
  // Wave 1: the boards.
  ...[
    "cbse-12", "cbse-10", "mh-ssc-10", "up-board-12", "up-board-10",
    "bihar-12", "bihar-10", "mp-12", "mp-10", "rajasthan-12", "rajasthan-10",
    "tamil-nadu-12", "karnataka-12", "karnataka-10", "telangana-12", "kerala-12",
    "mh-scholarship-4", "mh-scholarship-5", "mh-scholarship-7", "mh-scholarship-8",
  ].map((examSlug) => ({ examSlug, wave: 1 })),
  // Wave 2: the entrance exams.
  ...[
    "mht-cet", "nda", "cds", "neet", "jee-advanced", "spi",
    "ipmat-indore", "ipmat-rohtak", "jipmat", "kcet",
    "ap-eapcet-engineering", "ap-eapcet-agriculture", "ts-eapcet-engineering", "ts-eapcet-agriculture",
    "keam-engineering", "keam-pharmacy", "wbjee", "cuet-ug", "nest", "iiser-iat",
    "isi-bstat-bmath", "cmi-entrance", "cusat-cat", "bitsat", "uceed", "ailet", "clat", "gate-cs",
    "homi-bhabha-6", "homi-bhabha-9", "rimc", "rms-cet-6", "rms-cet-9", "aissee-6", "aissee-9",
  ].map((examSlug) => ({ examSlug, wave: 2 })),
  // Wave 3: the government-job exams.
  ...[
    "ssc-cgl-tier-2", "ssc-cpo", "ssc-chsl", "rrb-ntpc", "rrb-ntpc-undergraduate",
    "upsc-cse", "capf-ac", "rpsc-ras", "bpsc-aedo", "ugc-net", "ctet-paper-1", "ctet-paper-2", "afcat",
    "mpsc-group-b-c", "mpsc-state-services-prelims", "mpsc-forest-service-prelims",
    "mpsc-agriculture-service-prelims", "mpsc-state-services-mains", "mpsc-group-b-combined-mains", "mpsc-group-c-combined-mains",
    "mpsc-sti-mains", "mpsc-aso-mains", "mpsc-psi-mains",
  ].map((examSlug) => ({ examSlug, wave: 3 })),
];

/** Exams with no question pages, and why (owner, 2026-12-15). */
export const QUESTION_PAGES_EXCLUDED: readonly { examSlug: string; reason: string; noPyqs?: true }[] = [
  { examSlug: "icse-10", reason: "copyright hold on CISCE papers (2026-10-30), until the owner decides" },
  { examSlug: "isc-12", reason: "copyright hold on CISCE papers (2026-10-30), until the owner decides" },
  { examSlug: "imat", reason: "lives on intl.pyqvault.com, which has no question-page sitemap" },
  { examSlug: "enem", reason: "lives on intl.pyqvault.com, which has no question-page sitemap" },
  { examSlug: "foundation-course", reason: "practice worksheets only, no past-year questions", noPyqs: true },
  { examSlug: "cbse-6", reason: "textbook exercises only, no past-year questions", noPyqs: true },
  { examSlug: "cbse-7", reason: "textbook exercises only, no past-year questions", noPyqs: true },
  { examSlug: "cbse-8", reason: "textbook exercises only, no past-year questions", noPyqs: true },
  { examSlug: "cbse-9", reason: "textbook exercises only, no past-year questions", noPyqs: true },
  { examSlug: "cbse-11", reason: "textbook exercises only, no past-year questions", noPyqs: true },
  { examSlug: "mh-sb-9", reason: "textbook exercises only, no past-year questions", noPyqs: true },
  { examSlug: "mh-sb-11", reason: "textbook exercises only, no past-year questions", noPyqs: true },
  { examSlug: "worksheets-11-12", reason: "practice worksheets only, no past-year questions", noPyqs: true },
];

/** The wave live today. Raise it by one to release the next wave. */
export const QUESTION_PAGES_LIVE_WAVE = 1;

function toEntry(w: WaveEntry, wave: number): PilotEntry {
  const exam = getExamBySlug(w.examSlug);
  if (!exam) throw new Error(`question pages: unknown exam ${w.examSlug}`);
  const allYears = w.year === undefined || (w.allYearsFromWave !== undefined && wave >= w.allYearsFromWave);
  return { examSlug: w.examSlug, examName: exam.examName, year: allYears ? null : w.year! };
}

/** Every exam live once `wave` is out. */
export function entriesForWave(wave: number): PilotEntry[] {
  return QUESTION_PAGE_WAVES.filter((w) => w.wave <= wave).map((w) => toEntry(w, wave));
}

/** The exams live today. */
export const QUESTION_PAGE_PILOT: readonly PilotEntry[] = entriesForWave(QUESTION_PAGES_LIVE_WAVE);

export type QuestionPageStatus =
  | { kind: "live" | "waiting"; wave: number }
  | { kind: "excluded"; reason: string }
  | { kind: "unclassified" };

/** Where an exam stands, for the ingest touchpoints report. */
export function questionPageStatus(examSlug: string): QuestionPageStatus {
  const w = QUESTION_PAGE_WAVES.find((x) => x.examSlug === examSlug);
  if (w) return { kind: w.wave <= QUESTION_PAGES_LIVE_WAVE ? "live" : "waiting", wave: w.wave };
  const x = QUESTION_PAGES_EXCLUDED.find((e) => e.examSlug === examSlug);
  return x ? { kind: "excluded", reason: x.reason } : { kind: "unclassified" };
}

/**
 * V's sentence on which exams have question pages, built from the live list so
 * it can never trail a wave. Lists the live exams while they are the shorter
 * list, else "every exam except ...". Exams with no past-year questions are
 * never named: they have nothing to give a page.
 */
export function questionPagesFact(live: readonly PilotEntry[], registry: readonly ExamEntry[]): string {
  const name = (p: PilotEntry) => (p.year === null ? p.examName : `${p.examName} (${p.year} papers only)`);
  const noPyqs = new Set(QUESTION_PAGES_EXCLUDED.filter((x) => x.noPyqs).map((x) => x.examSlug));
  const liveSlugs = new Set(live.map((p) => p.examSlug));
  const notLive = registry.filter((e) => !liveSlugs.has(e.slug) && !noPyqs.has(e.slug)).map((e) => e.examName);
  const oneYear = live.filter((p) => p.year !== null).map(name);
  const tail =
    " also has a page of its own, reached from Question page on its card (on a phone, the page icon at the end of the row under the options). There the student tries it first: they tap an option (or Show solution, or Show answer / Show model answer on a numeric or written question) and then see whether they were right and the full solution, with Step by step where the bank has it. " +
    "The first question page they arrive on from outside (ChatGPT, a search) always shows its answer free; question pages they go on to use the free answers like the bank (5 a day signed out). " +
    "Next question under the answer goes to the next question of the same topic, then the rest of the chapter.";
  if (live.length <= notLive.length) {
    return `For ${live.map(name).join(", ")}, each past-year question with a worked solution${tail}`;
  }
  const limits = oneYear.length ? ` For ${oneYear.join(", ")}.` : "";
  return `For every exam except ${notLive.join(", ")}, each past-year question with a worked solution${tail}${limits}`;
}

/** V's line, in NAV_FACTS' /questions entry (lib/chat/facts.ts). */
export const QUESTION_PAGES_V_FACT = questionPagesFact(QUESTION_PAGE_PILOT, EXAM_REGISTRY);

/** A worked solution, roughly: the spec's measure of the pool (2026-12-01). */
export const MIN_SOLUTION_CHARS = 150;

/**
 * Bing first (owner, 2026-12-01): every engine but Google may index the pages,
 * Google is kept out with a googlebot-only noindex until the pages look
 * healthy. Flip to true to let Google in.
 */
export const GOOGLE_INDEXES_QUESTION_PAGES = false;

export function pilotEntryForExam(examName: string | null | undefined): PilotEntry | null {
  return QUESTION_PAGE_PILOT.find((p) => p.examName === examName) ?? null;
}

export type PilotInput = {
  examName: string;
  questionKind?: "pyq" | "practice";
  pyqYear: number | null;
  solution: string | null;
  cancelledNote?: string | null;
};

export function isPilotQuestion(q: PilotInput): boolean {
  const pilot = pilotEntryForExam(q.examName);
  if (!pilot) return false;
  if ((q.questionKind ?? "pyq") !== "pyq") return false;
  if (q.cancelledNote) return false;
  if (pilot.year !== null && q.pyqYear !== pilot.year) return false;
  return (q.solution ?? "").length >= MIN_SOLUTION_CHARS;
}
