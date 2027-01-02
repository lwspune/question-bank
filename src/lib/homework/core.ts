/**
 * Homework a teacher sets for a batch: the pure core (migration 0396).
 *
 * Homework is a `mock_tests` row of its own unlisted kind, so the runner,
 * grading and review are the mock ones. What differs is decided here: one mark
 * a question and nothing off, written questions with no marks at all, no real
 * time limit, and a class list in NAME order. Students are never ranked.
 *
 * No I/O. Spec: tests/homework-core.test.ts.
 */
import { MAX_NOTE_LEN } from "@/lib/assignments/core";

export const HOMEWORK_PAPER_CODE = "homework";
export const HOMEWORK_SECTION_KEY = "homework";
export const MAX_HOMEWORK_QUESTIONS = 100;
export const MAX_HOMEWORK_TITLE = 120;
/** How long a started homework stays open. The due date is what a student sees. */
export const HOMEWORK_WINDOW_SECS = 30 * 24 * 3600;

/** A homework's address. /mock/<slug> sends one here, so old links keep working. */
const SLUG_PREFIX = "homework-";
export const homeworkSlug = (id: string): string => `${SLUG_PREFIX}${id}`;
export const isHomeworkSlug = (slug: string): boolean => slug.startsWith(SLUG_PREFIX);
export const homeworkHref = (slug: string): string => `/me/homework/${slug}`;

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export const isUuid = (v: unknown): v is string => typeof v === "string" && UUID_RE.test(v);

export type HomeworkState = "draft" | "open" | "closed";

export type HomeworkInput = {
  title: string;
  questionIds: string[];
  batchIds: string[];
  dueAt: string;
  note: string | null;
  state: "draft" | "open";
};

type Parsed<T> = { ok: true; value: T } | { ok: false; error: string };

export function parseDueAt(raw: unknown, now: Date): Parsed<string> {
  const t = Date.parse(String(raw ?? ""));
  if (!Number.isFinite(t)) return { ok: false, error: "Pick a due date." };
  if (t <= now.getTime()) return { ok: false, error: "The due date has to be in the future." };
  return { ok: true, value: new Date(t).toISOString() };
}

export function parseHomeworkInput(body: unknown, now: Date): Parsed<HomeworkInput> {
  const b = (body && typeof body === "object" ? body : {}) as Record<string, unknown>;
  const title = typeof b.title === "string" ? b.title.trim() : "";
  if (!title) return { ok: false, error: "Give the homework a name." };
  if (title.length > MAX_HOMEWORK_TITLE) {
    return { ok: false, error: `Keep the name under ${MAX_HOMEWORK_TITLE} characters.` };
  }
  const list = (v: unknown) => (Array.isArray(v) ? [...new Set(v)] : []);
  const questionIds = list(b.questionIds);
  if (questionIds.length === 0 || !questionIds.every(isUuid)) return { ok: false, error: "Add at least one question." };
  if (questionIds.length > MAX_HOMEWORK_QUESTIONS) {
    return { ok: false, error: `Homework can have up to ${MAX_HOMEWORK_QUESTIONS} questions.` };
  }
  const batchIds = list(b.batchIds);
  if (batchIds.length === 0 || batchIds.length > 50 || !batchIds.every(isUuid)) {
    return { ok: false, error: "Pick at least one batch." };
  }
  const due = parseDueAt(b.dueAt, now);
  if (!due.ok) return due;
  const note = typeof b.note === "string" ? b.note.trim() : "";
  if (note.length > MAX_NOTE_LEN) return { ok: false, error: `Keep the note under ${MAX_NOTE_LEN} characters.` };
  if (b.state !== "draft" && b.state !== "open") return { ok: false, error: "Save it as a draft or set it now." };
  return { ok: true, value: { title, questionIds, batchIds, dueAt: due.value, note: note || null, state: b.state } };
}

export type HomeworkQuestion = { id: string; examId: string; format: string; cancelled: boolean };

/** Written questions are answered on paper: shown, never marked. */
export const isWrittenFormat = (format: string): boolean => format === "subjective";

export function questionMix(formats: readonly string[]): { marked: number; written: number } {
  const written = formats.filter(isWrittenFormat).length;
  return { marked: formats.length - written, written };
}

function commonest(values: readonly string[]): string {
  const n = new Map<string, number>();
  for (const v of values) n.set(v, (n.get(v) ?? 0) + 1);
  return [...n].sort((a, b) => b[1] - a[1])[0][0];
}

export type HomeworkSnapshotQuestion = {
  position: number;
  questionId: string;
  sectionKey: string;
  marks: number;
  negMarks: number;
  written?: true;
  grace?: true;
};

/** The mock_tests row. A question its exam cancelled is awarded to everyone, as in a mock. */
export function homeworkRow(i: {
  id: string;
  slug: string;
  orgId: string;
  title: string;
  questions: readonly HomeworkQuestion[];
}) {
  const questions: HomeworkSnapshotQuestion[] = i.questions.map((q, n) => {
    const written = isWrittenFormat(q.format);
    return {
      position: n + 1,
      questionId: q.id,
      sectionKey: HOMEWORK_SECTION_KEY,
      marks: written ? 0 : 1,
      negMarks: 0,
      ...(written ? { written: true as const } : q.cancelled ? { grace: true as const } : {}),
    };
  });
  return {
    id: i.id,
    slug: i.slug,
    org_id: i.orgId,
    exam_id: commonest(i.questions.map((q) => q.examId)),
    paper_code: HOMEWORK_PAPER_CODE,
    pyq_year: null,
    source: "practice" as const,
    scope: "homework" as const,
    status: "homework" as const,
    title: i.title,
    duration_secs: HOMEWORK_WINDOW_SECS,
    marking: { correct: 1, wrong: 0 },
    sections: [{ key: HOMEWORK_SECTION_KEY, label: "Homework", count: questions.length }],
    questions,
    total_questions: questions.length,
    total_marks: questions.reduce((s, q) => s + q.marks, 0),
  };
}

/** `count` questions at random from the pool, leaving out the used ones. */
export function pickFromPool(
  pool: readonly string[],
  used: ReadonlySet<string>,
  count: number,
  random: () => number = Math.random
): string[] {
  const left = pool.filter((q) => !used.has(q));
  for (let i = left.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [left[i], left[j]] = [left[j], left[i]];
  }
  return left.slice(0, count);
}

export type HomeworkStage = "todo" | "started" | "done" | "missed";

/** Where one student is with one homework. */
export function homeworkStage(i: { state: HomeworkState; attempt: { submittedAt: string | null } | null }): HomeworkStage {
  if (i.attempt?.submittedAt) return "done";
  if (i.state === "closed") return "missed";
  return i.attempt ? "started" : "todo";
}

const trim = (n: number) => String(Math.round(n * 100) / 100);

/** "7 of 10". Homework of written questions only has no marks. */
export function marksText(score: number, maxScore: number): string {
  return maxScore > 0 ? `${trim(score)} of ${trim(maxScore)}` : "No marks";
}

export type ProgressAttempt = {
  attemptId: string;
  userId: string;
  startedAt: string;
  submittedAt: string | null;
  score: number | null;
  maxScore: number | null;
};

export type StudentProgress = {
  userId: string;
  label: string;
  status: "handed-in" | "started" | "not-started";
  late: boolean;
  attemptId: string | null;
  submittedAt: string | null;
  score: number | null;
  maxScore: number | null;
};

/**
 * One row for each student on the roster, in NAME order: a teacher chases a
 * deadline here, and an order by marks would be a ranking. A mock sat more
 * than once shows its first finished try.
 */
export function classProgress(
  roster: readonly { userId: string; name: string | null; email: string }[],
  attempts: readonly ProgressAttempt[],
  dueAt: string
): StudentProgress[] {
  const due = Date.parse(dueAt);
  return roster
    .map((s): StudentProgress => {
      const own = attempts.filter((a) => a.userId === s.userId);
      const done = own
        .filter((a) => a.submittedAt !== null)
        .sort((a, b) => Date.parse(a.submittedAt!) - Date.parse(b.submittedAt!))[0];
      return {
        userId: s.userId,
        label: s.name ?? s.email,
        status: done ? "handed-in" : own.length > 0 ? "started" : "not-started",
        late: done ? Date.parse(done.submittedAt!) > due : false,
        attemptId: done?.attemptId ?? null,
        submittedAt: done?.submittedAt ?? null,
        score: done?.score ?? null,
        maxScore: done?.maxScore ?? null,
      };
    })
    .sort((a, b) => a.label.localeCompare(b.label, "en", { sensitivity: "base" }));
}

export type MissedQuestion = { questionId: string; position: number; wrong: number; blank: number; of: number };

/** The questions the class got wrong, most first. `verdicts`: one map a student (1 right, -1 wrong, 0 blank). */
export function mostMissed(
  questions: readonly { questionId: string; position: number }[],
  verdicts: readonly Record<string, 1 | -1 | 0>[]
): MissedQuestion[] {
  return questions
    .map((q) => ({
      questionId: q.questionId,
      position: q.position,
      wrong: verdicts.filter((v) => v[q.questionId] === -1).length,
      blank: verdicts.filter((v) => v[q.questionId] === 0).length,
      of: verdicts.length,
    }))
    .filter((q) => q.wrong > 0)
    .sort((a, b) => b.wrong - a.wrong || b.blank - a.blank || a.position - b.position);
}

/** V's line about it (lib/chat/facts.ts NAV_FACTS). */
export const TEACHER_HOMEWORK_V_FACT =
  "/me/homework: From your teacher, the homework and mock tests a student's own teacher has set for their class, with due dates, and their marks once done. Not the same as Most Asked's Daily homework. It is there only for a student in a class: they join with the link their teacher shares, or by typing the class code on /account. An institute's own Android app (PYQ Vault under the institute's name) asks once to join its class when it opens; Not now skips it. Homework has no clock, saves as they go and is handed in once; then the marks and every answer show, and written questions show a model answer with no marks. Work a teacher sets is free and uses none of the student's free limits. The class's teachers see the student's homework, mock results and progress; the student can leave the class on /account. V cannot set, change or extend homework: that is for the teacher.";
