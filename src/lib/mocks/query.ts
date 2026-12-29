/**
 * Reads for the mock-test surface. Mock CONTENT is the live PYQ rows referenced
 * by the immutable `mock_tests.questions` snapshot — rendered through the same
 * fields /browse uses (KatexRenderer / BlockText / publicImageUrl), so math,
 * tables, and images just work. The answer key is loaded by a SEPARATE
 * server-only helper and never folded into the client-facing question view.
 */
import type { Marking } from "./marking";
import type { SupabaseClient } from "@supabase/supabase-js";
import { translationsFromRows, type Translation } from "@/lib/i18n/bilingual";
import { answerKeyFromRow, type AnswerKeyRow, type MockAnswerKey, type MsqScheme, type OptionLabel } from "./answers";
import { getExamByName } from "@/lib/exam/examContext";
import { readAllPages } from "@/lib/supabase/readAllPages";
import { usableVisual } from "@/lib/visuals/visual";

export type MockSnapshotQuestion = {
  position: number;
  questionId: string;
  sectionKey: string;
  marks: number;
  negMarks: number;
  /** Grace question — awarded to all at grade time (officially dropped/bonus). */
  grace?: boolean;
  /** Marks per option (MPSC CSAT Decision Making), scored by gradeMock. Never sent to the runner. */
  optionMarks?: Partial<Record<OptionLabel, number>>;
  /** How a multiple-select question is marked (its section's msqScheme). Never sent to the runner. */
  msqScheme?: MsqScheme;
  /** Marks for leaving it blank (ISI UGA +1); absent = 0. */
  blankMarks?: number;
  /** Homework only (0396): answered on paper, so shown and never marked. */
  written?: boolean;
};

export type MockSection = { key: string; label: string; count: number };

/** Where a mock's question set came from (migration 0088). */
export type MockSource = "pyq" | "practice";
/**
 * How much of the exam a mock covers (migration 0088). `custom` is a practice
 * test V built for one student (migration 0156): status 'personal', read only
 * by its owner, never in any list. `homework` is questions a teacher set for a
 * batch (migration 0396): status 'homework', read only by those students and
 * their teachers, never in any list either.
 */
export type MockScope = "full" | "sectional" | "custom" | "homework";

export type MockRow = {
  id: string;
  slug: string;
  paperCode: string;
  /**
   * The sitting's year — NULL for anything that is not a whole past paper.
   * An assembled paper has no sitting, and this field is rendered as a section
   * HEADING in the catalogue, so a stand-in value would print a sitting that
   * never happened. A DB CHECK still requires it on a full past paper.
   */
  pyqYear: number | null;
  pyqMonth: string | null;
  source: MockSource;
  scope: MockScope;
  title: string;
  durationSecs: number;
  marking: Marking;
  sections: MockSection[];
  questions: MockSnapshotQuestion[];
  totalQuestions: number;
  totalMarks: number;
  examName: string;
  /**
   * Its exam frees MARKED papers only (0256, IMAT), and whether this is one.
   * The trigger is the gate; these only decide the badge and the start copy.
   */
  examFreesMarkedOnly?: boolean;
  isFree?: boolean;
};

export type MockListItem = Omit<MockRow, "questions" | "marking"> & {
  marking: Marking;
};

/**
 * Everything a LISTING needs — deliberately WITHOUT `questions`.
 *
 * `questions` is the ordered per-question ref snapshot (0044): ~150 entries of
 * {position, questionId, sectionKey, marks, negMarks} per mock, which across the
 * published corpus is 2,446 kB against the 46 kB a listing actually renders — a
 * 53x overfetch, measured 2026-09-07. The list used to take MOCK_SELECT and
 * destructure `questions` off in JS, i.e. AFTER Postgres had read it, PostgREST
 * had serialised it and it had crossed the network. Three route families now
 * call getPublishedMocks (21 prerendered pages, up from 6), so the waste was
 * about to triple.
 */
const MOCK_LIST_SELECT =
  "id, slug, paper_code, pyq_year, pyq_month, source, scope, title, duration_secs, marking, sections, total_questions, total_marks, is_free, exam:exams(name, free_mocks_marked)";

/** The listing columns PLUS the snapshot — for the two single-mock reads, which
 *  genuinely need the ordered refs to deliver the test. */
const MOCK_SELECT = `${MOCK_LIST_SELECT}, questions`;

/** Map every field except the snapshot. Shared so the list and the single-mock
 *  reads cannot drift in how they interpret a row. */
function mapMockListItem(r: Record<string, unknown>): MockListItem {
  const exam = (Array.isArray(r.exam) ? r.exam[0] : r.exam) as { name: string; free_mocks_marked?: boolean } | null;
  return {
    id: r.id as string,
    slug: r.slug as string,
    paperCode: r.paper_code as string,
    pyqYear: (r.pyq_year as number | null) ?? null,
    pyqMonth: (r.pyq_month as string | null) ?? null,
    // Defaulted rather than cast: these columns landed in 0088 with defaults
    // matching every pre-existing row, so an older cached shape still reads as
    // the past paper it is instead of arriving undefined.
    source: (r.source as MockSource | null) ?? "pyq",
    scope: (r.scope as MockScope | null) ?? "full",
    title: r.title as string,
    durationSecs: r.duration_secs as number,
    marking: r.marking as Marking,
    sections: (r.sections as MockSection[]) ?? [],
    totalQuestions: r.total_questions as number,
    totalMarks: Number(r.total_marks),
    examName: exam?.name ?? "",
    examFreesMarkedOnly: exam?.free_mocks_marked === true,
    isFree: r.is_free === true,
  };
}

/** A full row, snapshot included. */
function mapMock(r: Record<string, unknown>): MockRow {
  return {
    ...mapMockListItem(r),
    questions: (r.questions as MockSnapshotQuestion[]) ?? [],
  };
}

/**
 * Published mocks for the catalogue, newest sitting first. Paged: the published
 * list passed 1000 (1,027 on 2026-10-23) and an unpaged read silently dropped the
 * last 27, the undated chapter tests and practice papers that sort to the end.
 */
export async function getPublishedMocks(db: SupabaseClient): Promise<MockListItem[]> {
  return readPublishedMocks(db, null, "getPublishedMocks");
}

/**
 * One exam's published mocks, in the same order as getPublishedMocks
 * (2026-12-04). For a page that needs only its own exam's papers: the whole
 * list is ~720 KB, one exam's a few KB.
 */
export async function getPublishedMocksOfExam(db: SupabaseClient, examId: string): Promise<MockListItem[]> {
  return readPublishedMocks(db, examId, "getPublishedMocksOfExam");
}

async function readPublishedMocks(db: SupabaseClient, examId: string | null, name: string): Promise<MockListItem[]> {
  let rows: Record<string, unknown>[];
  try {
    rows = await readAllPages<Record<string, unknown>>((from, to) => {
      let q = db.from("mock_tests").select(MOCK_LIST_SELECT).eq("status", "published");
      if (examId) q = q.eq("exam_id", examId);
      return q
        // nullsFirst: false — Postgres puts NULLs FIRST on a DESC order, so
        // without it every undated row (practice / sectional, migration 0088)
        // would lead the list ahead of the newest real sitting.
        .order("pyq_year", { ascending: false, nullsFirst: false })
        .order("pyq_month", { ascending: true })
        // Unique tie-break: paging over a sort with ties can repeat or skip rows.
        .order("id", { ascending: true })
        .range(from, to);
    });
  } catch (e) {
    throw new Error(`${name}: ${e instanceof Error ? e.message : String(e)}`);
  }
  return rows.map((r) => mapMockListItem(r));
}

/**
 * An exam's published papers marked free (0256), oldest-sitting first then
 * practice, for the pass card on its other papers. Empty on error: the card
 * then just sells the pass.
 */
export async function getFreePapers(
  db: SupabaseClient,
  examName: string
): Promise<{ slug: string; title: string }[]> {
  const { data, error } = await db
    .from("mock_tests")
    .select("slug, title, exam:exams!inner(name)")
    .eq("status", "published")
    .eq("is_free", true)
    .eq("exam.name", examName)
    .order("pyq_year", { ascending: true, nullsFirst: false })
    .order("slug", { ascending: true });
  if (error) {
    console.error("getFreePapers:", error.message);
    return [];
  }
  return (data ?? []).map((r) => ({ slug: r.slug as string, title: r.title as string }));
}

/** One published mock by slug (includes the ordered snapshot). Null when absent. */
export async function getMockBySlug(db: SupabaseClient, slug: string): Promise<MockRow | null> {
  const { data, error } = await db
    .from("mock_tests")
    .select(MOCK_SELECT)
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();
  if (error) throw new Error(`getMockBySlug: ${error.message}`);
  return data ? mapMock(data as Record<string, unknown>) : null;
}

/**
 * One published mock by slug WITHOUT the ordered snapshot. For callers that
 * render facts about a mock rather than deliver it — the link-preview card.
 *
 * Deliberately not getMockBySlug: that one carries `questions`, and pulling the
 * snapshot to print a title and three counts is the same 53x overfetch the
 * listing query was fixed for on 2026-09-07 (see MOCK_LIST_SELECT above).
 */
export async function getMockCardBySlug(db: SupabaseClient, slug: string): Promise<MockListItem | null> {
  const { data, error } = await db
    .from("mock_tests")
    .select(MOCK_LIST_SELECT)
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();
  if (error) throw new Error(`getMockCardBySlug: ${error.message}`);
  return data ? mapMockListItem(data as Record<string, unknown>) : null;
}

/**
 * The statuses a student can SIT: every published test, plus their own
 * practice tests (status 'personal', migration 0156) and the homework set for
 * their batches (status 'homework', migration 0396).
 *
 * Only safe with a client that carries the student's JWT, or the service role
 * on a path that already checked ownership (an attempt row's own mock). RLS
 * shows a 'personal' row to its owner alone, which is what keeps one student's
 * test from another; these loaders do not filter by owner themselves. Every
 * catalogue, listing and public page keeps the published-only loaders above.
 */
const TAKEABLE_STATUSES = ["published", "personal", "homework"];

/** A test a student can sit, by slug. See TAKEABLE_STATUSES for the client rule. */
export async function getTakeableMockBySlug(db: SupabaseClient, slug: string): Promise<MockRow | null> {
  const { data, error } = await db
    .from("mock_tests")
    .select(MOCK_SELECT)
    .eq("slug", slug)
    .in("status", TAKEABLE_STATUSES)
    .maybeSingle();
  if (error) throw new Error(`getTakeableMockBySlug: ${error.message}`);
  return data ? mapMock(data as Record<string, unknown>) : null;
}

/** A test a student can sit, by id. See TAKEABLE_STATUSES for the client rule. */
export async function getTakeableMockById(db: SupabaseClient, id: string): Promise<MockRow | null> {
  const { data, error } = await db
    .from("mock_tests")
    .select(MOCK_SELECT)
    .eq("id", id)
    .in("status", TAKEABLE_STATUSES)
    .maybeSingle();
  if (error) throw new Error(`getTakeableMockById: ${error.message}`);
  return data ? mapMock(data as Record<string, unknown>) : null;
}

/** One published mock by id (for mid-attempt loads). Null when absent. */
export async function getMockById(db: SupabaseClient, id: string): Promise<MockRow | null> {
  const { data, error } = await db
    .from("mock_tests")
    .select(MOCK_SELECT)
    .eq("id", id)
    .eq("status", "published")
    .maybeSingle();
  if (error) throw new Error(`getMockById: ${error.message}`);
  return data ? mapMock(data as Record<string, unknown>) : null;
}

export type MockOptionView = {
  label: OptionLabel;
  text: string;
  imageUrl: string | null;
};

export type MockQuestionView = {
  position: number;
  questionId: string;
  sectionKey: string;
  marks: number;
  negMarks: number;
  text: string;
  context: string | null;
  imageUrl: string | null;
  options: MockOptionView[];
  /** The question as printed in Marathi (MPSC papers, migration 0118); absent otherwise. */
  translations?: { mr?: Translation };
  /**
   * How the student answers this one. "numeric" is JEE Section-B (NAT): the
   * question carries ZERO option rows and the answer is a typed value.
   *
   * Carried EXPLICITLY rather than inferred from `options.length === 0`, because
   * those two are not the same thing - an options-less row is also what a failed
   * content load looks like, and rendering a numeric keypad for a question whose
   * options merely failed to arrive would hide the defect behind a plausible UI.
   * "msq" (UCEED, 0214): tick every correct option.
   * "written" (homework, 0396): done on paper, nothing to enter here.
   */
  format: "mcq" | "numeric" | "msq" | "written";
  /** Marks for leaving it blank (ISI UGA +1), so the runner can say so. Absent = 0. */
  blankMarks?: number;
  /** How a multiple-select question is marked, so the runner can say so. Absent otherwise. */
  msqScheme?: MsqScheme;
};

/**
 * Load ordered, key-STRIPPED question views for a snapshot. Fetches PUBLIC
 * question content by id, then re-orders to the snapshot's positions (a single
 * `.in()` returns rows in arbitrary order). `is_correct` is dropped here.
 */
export async function loadMockQuestionViews(
  db: SupabaseClient,
  snapshot: MockSnapshotQuestion[]
): Promise<MockQuestionView[]> {
  const ids = snapshot.map((s) => s.questionId);
  const byId = new Map<
    string,
    {
      text: string;
      context: string | null;
      imageUrl: string | null;
      options: MockOptionView[];
      format: "mcq" | "numeric" | "msq";
      translations?: { mr?: Translation };
    }
  >();
  const PAGE = 300;
  for (let i = 0; i < ids.length; i += PAGE) {
    const chunk = ids.slice(i, i + PAGE);
    const { data, error } = await db
      .from("questions")
      .select("id, text, context, image_url, question_format, options(label, text, image_url, option_translations(lang, text)), question_translations(lang, text, context)")
      .in("id", chunk);
    if (error) throw new Error(`loadMockQuestionViews: ${error.message}`);
    for (const row of (data ?? []) as Record<string, unknown>[]) {
      const opts = ((row.options as Record<string, unknown>[]) ?? [])
        .map((o) => ({
          label: o.label as OptionLabel,
          text: (o.text as string) ?? "",
          imageUrl: (o.image_url as string | null) ?? null,
        }))
        .sort((a, b) => a.label.localeCompare(b.label));
      byId.set(row.id as string, {
        text: (row.text as string) ?? "",
        context: (row.context as string | null) ?? null,
        imageUrl: (row.image_url as string | null) ?? null,
        options: opts,
        format: row.question_format === "numeric" || row.question_format === "msq" ? row.question_format : "mcq",
        translations: translationsFromRows(
          row.question_translations as Parameters<typeof translationsFromRows>[0],
          row.options as Parameters<typeof translationsFromRows>[1]
        ),
      });
    }
  }
  return snapshot
    .slice()
    .sort((a, b) => a.position - b.position)
    .map((s) => {
      const content = byId.get(s.questionId);
      return {
        position: s.position,
        questionId: s.questionId,
        sectionKey: s.sectionKey,
        marks: s.marks,
        negMarks: s.negMarks,
        text: content?.text ?? "",
        context: content?.context ?? null,
        imageUrl: content?.imageUrl ?? null,
        options: content?.options ?? [],
        format: s.written ? "written" : content?.format ?? "mcq",
        ...(s.msqScheme && content?.format === "msq" ? { msqScheme: s.msqScheme } : {}),
        ...(s.blankMarks ? { blankMarks: s.blankMarks } : {}),
        ...(content?.translations ? { translations: content.translations } : {}),
      };
    });
}

export type UserAttempt = {
  attemptId: string;
  mockSlug: string;
  mockTitle: string;
  pyqYear: number | null;
  /** Past paper or practice — the attempt history is the one surface where
   *  every type mixes, so the row has to say which this was. */
  source: MockSource;
  scope: MockScope;
  /** The mock's exam and paper: together they are its SUBJECT on the history
   *  views (lib/mocks/attemptHistory). The slug is resolved from the exam name
   *  through EXAM_REGISTRY, since public.exams carries no slug. */
  examSlug: string;
  examName: string;
  paperCode: string;
  /** The paper's time, for "1 h 52 m of 2 h 30 m". */
  durationSecs: number | null;
  status: "in_progress" | "submitted" | "expired";
  score: number | null;
  maxScore: number | null;
  correct: number | null;
  wrong: number | null;
  skipped: number | null;
  startedAt: string;
  submittedAt: string | null;
};

/** A signed-in student's own attempts (RLS own-row), newest first. Optionally
 *  scoped to one mock (for the "Your attempts" section on a mock page). */
export async function getUserAttempts(
  db: SupabaseClient,
  userId: string,
  mockId?: string
): Promise<UserAttempt[]> {
  let q = db
    .from("mock_attempts")
    .select(
      "id, mock_id, status, score, max_score, correct_count, wrong_count, skipped_count, started_at, submitted_at, mock:mock_tests(slug, title, pyq_year, source, scope, paper_code, duration_secs, exam:exams(name))"
    )
    .eq("user_id", userId)
    .order("started_at", { ascending: false });
  if (mockId) q = q.eq("mock_id", mockId);
  const { data, error } = await q;
  if (error) throw new Error(`getUserAttempts: ${error.message}`);
  return (data ?? []).map((r) => {
    const row = r as Record<string, unknown>;
    const mock = (Array.isArray(row.mock) ? row.mock[0] : row.mock) as
      | {
          slug: string;
          title: string;
          pyq_year: number | null;
          source: MockSource | null;
          scope: MockScope | null;
          paper_code: string | null;
          duration_secs: number | null;
          exam: { name: string } | { name: string }[] | null;
        }
      | null;
    const exam = Array.isArray(mock?.exam) ? mock?.exam[0] : mock?.exam;
    const examName = exam?.name ?? "";
    return {
      attemptId: row.id as string,
      mockSlug: mock?.slug ?? "",
      mockTitle: mock?.title ?? "",
      pyqYear: mock?.pyq_year ?? null,
      source: mock?.source ?? "pyq",
      scope: mock?.scope ?? "full",
      examSlug: getExamByName(examName)?.slug ?? examName,
      examName,
      paperCode: mock?.paper_code ?? "",
      durationSecs: mock?.duration_secs ?? null,
      status: row.status as UserAttempt["status"],
      score: row.score == null ? null : Number(row.score),
      maxScore: row.max_score == null ? null : Number(row.max_score),
      correct: (row.correct_count as number | null) ?? null,
      wrong: (row.wrong_count as number | null) ?? null,
      skipped: (row.skipped_count as number | null) ?? null,
      startedAt: row.started_at as string,
      submittedAt: (row.submitted_at as string | null) ?? null,
    };
  });
}

export type ReviewOption = MockOptionView & { isCorrect: boolean };

export type ReviewQuestionContent = {
  text: string;
  context: string | null;
  imageUrl: string | null;
  solution: string | null;
  solutionImageUrl: string | null;
  /** Animated solution (0184), already through usableVisual(); null when there is none that checks. */
  solutionVisual?: unknown | null;
  options: ReviewOption[];
  format: "mcq" | "numeric" | "msq";
  /** The correct value for a numeric (JEE Section-B) question; null otherwise. */
  numericAnswer: number | null;
  /** The key as the grader reads it (answerKeyFromRow): the review judges with the same one. */
  key: MockAnswerKey | null;
  /** Marathi presentation, when the paper printed one (migration 0118). */
  translations?: { mr?: Translation };
  /** Officially cancelled by the exam body — the notice (migration 0119). */
  cancelledNote?: string | null;
};

/** Post-submit review content: full question + the CORRECT option + solution.
 *  Keyed by question id (order is applied by the caller from the snapshot). */
export async function loadReviewQuestions(
  db: SupabaseClient,
  snapshot: MockSnapshotQuestion[]
): Promise<Map<string, ReviewQuestionContent>> {
  const ids = snapshot.map((s) => s.questionId);
  const byId = new Map<string, ReviewQuestionContent>();
  const PAGE = 300;
  for (let i = 0; i < ids.length; i += PAGE) {
    const chunk = ids.slice(i, i + PAGE);
    const { data, error } = await db
      .from("questions")
      .select("id, text, context, image_url, solution, solution_image_url, solution_visual, question_format, numeric_answer, numeric_answer_max, cancelled_note, options(label, text, image_url, is_correct, option_translations(lang, text)), question_translations(lang, text, context, solution)")
      .in("id", chunk);
    if (error) throw new Error(`loadReviewQuestions: ${error.message}`);
    for (const row of (data ?? []) as Record<string, unknown>[]) {
      const opts = ((row.options as Record<string, unknown>[]) ?? [])
        .map((o) => ({
          label: o.label as OptionLabel,
          text: (o.text as string) ?? "",
          imageUrl: (o.image_url as string | null) ?? null,
          isCorrect: Boolean(o.is_correct),
        }))
        .sort((a, b) => a.label.localeCompare(b.label));
      byId.set(row.id as string, {
        text: (row.text as string) ?? "",
        context: (row.context as string | null) ?? null,
        imageUrl: (row.image_url as string | null) ?? null,
        solution: (row.solution as string | null) ?? null,
        solutionImageUrl: (row.solution_image_url as string | null) ?? null,
        solutionVisual: usableVisual(row.solution_visual),
        options: opts,
        format: row.question_format === "numeric" || row.question_format === "msq" ? row.question_format : "mcq",
        numericAnswer:
          row.numeric_answer === null || row.numeric_answer === undefined
            ? null
            : Number(row.numeric_answer),
        key: answerKeyFromRow(row as AnswerKeyRow),
        cancelledNote: (row.cancelled_note as string | null) ?? null,
        translations: translationsFromRows(
          row.question_translations as Parameters<typeof translationsFromRows>[0],
          row.options as Parameters<typeof translationsFromRows>[1]
        ),
      });
    }
  }
  return byId;
}

/**
 * Server-only: the answer key per question id, for grading.
 *
 * TWO SHAPES, and which one a question uses is decided by its OWN
 * `question_format`, never by whether options happen to exist. A numeric
 * (JEE Section-B) question carries zero option rows and its key lives in
 * `questions.numeric_answer`; inferring "no options therefore numeric" would
 * turn a failed options read into a silently numeric question that no MCQ
 * response could ever match.
 *
 * A question missing its key is simply ABSENT from the map. gradeMock scores an
 * absent key as skipped rather than wrong (see verdictFor) - it cannot happen,
 * because validatePaperRows refuses to build such a paper, but if it did the
 * student must not be penalised for our defect.
 */
export async function loadAnswerKey(
  db: SupabaseClient,
  questionIds: string[]
): Promise<Record<string, MockAnswerKey>> {
  const key: Record<string, MockAnswerKey> = {};
  const PAGE = 300;
  for (let i = 0; i < questionIds.length; i += PAGE) {
    const chunk = questionIds.slice(i, i + PAGE);
    const { data, error } = await db
      .from("questions")
      .select("id, question_format, numeric_answer, numeric_answer_max, options(label, is_correct)")
      .in("id", chunk);
    if (error) throw new Error(`loadAnswerKey: ${error.message}`);
    for (const row of (data ?? []) as (AnswerKeyRow & { id: string })[]) {
      const k = answerKeyFromRow(row);
      if (k) key[row.id] = k;
    }
  }
  return key;
}
