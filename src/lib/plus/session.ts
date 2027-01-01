/**
 * V+ (0402): one lesson. The row says what was picked; where the student is
 * comes from the stored answers, so a closed tab carries on.
 *
 *   back   up to two ideas from earlier days, on questions never met
 *   find   quick questions on the ideas behind one question, until one is not
 *          right: that idea is the gap
 *   teach  that idea, alone, in a few short steps (lib/plus/teach)
 *   try    new questions, until two in a row are right first time
 *
 * A question gives two tries. After the second wrong one it stops and asks how
 * the student got there: four options tapped in turn teach nothing.
 *
 * Pure. Spec: tests/plus-session.test.ts.
 */
export const REASONS = {
  start: "I did not know how to start",
  formula: "I was not sure of the formula",
  slip: "I made a mistake in the working",
  misread: "I read the question wrongly",
  guessed: "I was guessing",
} as const;
export type Reason = keyof typeof REASONS;
export const isReason = (v: unknown): v is Reason => typeof v === "string" && Object.hasOwn(REASONS, v);
/** These say the idea is missing; the other two, that it is there. */
export const NEEDS_TEACHING: readonly Reason[] = ["start", "formula", "guessed"];

export const TRIES = 2;
export const TRY_QUESTIONS = 3;
export const CHECKS = 3;
const ENOUGH = 2;
/** Days a week they can say they study (0405). */
export const DAYS_MIN = 1;
export const DAYS_MAX = 7;

export type PlusCheck = { checkId: string; /** Where the check is read from: a question using it, and its step. */ questionId: string; step: number; idea: string };
export type PlusLesson = {
  id: string;
  chapterId: string;
  /** The idea V+ set out to fix. */
  idea: string;
  recall: { questionId: string; idea: string }[];
  checks: PlusCheck[];
  /** The gap is settled and the questions are picked. */
  planned: boolean;
  gap: string | null;
  questions: string[];
  taughtAt: string | null;
  startedAt: string;
  finishedAt: string | null;
  /** They asked for it: Teach me this now (0406). */
  asked?: boolean;
};
/** One tap, in the order made. `ref`: the question, the quick check, or for a teaching step the lesson. ask: V+ helped on this question before it was answered (0407). */
export type PlusEvent = { kind: "pick" | "how" | "check" | "teach" | "ask"; ref: string; label: string | null; correct: boolean | null; reason: Reason | null; /** A teaching step's place (0404). */ step?: number | null };

export type QuestionStep =
  | { status: "open"; struck: string[] }
  | { status: "how"; struck: string[] }
  | { status: "closed"; firstTry: boolean; /** Right at once, but V+ had helped: neither right first time nor a miss. */ helped?: true };

export function questionStep(questionId: string, events: readonly PlusEvent[]): QuestionStep {
  const mine = events.filter((e) => e.ref === questionId);
  const picks = mine.filter((e) => e.kind === "pick");
  const right = picks.findIndex((e) => e.correct === true);
  if (right >= 0) {
    const helped = right === 0 && mine.slice(0, mine.indexOf(picks[0])).some((e) => e.kind === "ask");
    return helped ? { status: "closed", firstTry: false, helped } : { status: "closed", firstTry: right === 0 };
  }
  if (mine.some((e) => e.kind === "how")) return { status: "closed", firstTry: false };
  const struck = picks.flatMap((e) => (e.label ? [e.label] : []));
  return { status: picks.length >= TRIES ? "how" : "open", struck };
}

const firstTry = (id: string, events: readonly PlusEvent[]) => {
  const s = questionStep(id, events);
  return s.status === "closed" && s.firstTry;
};
const missed = (id: string, events: readonly PlusEvent[]) => {
  const s = questionStep(id, events);
  return s.status === "closed" && !s.firstTry && !s.helped;
};
const closed = (id: string, events: readonly PlusEvent[]) => questionStep(id, events).status === "closed";

/** The idea to teach: one from an earlier day that did not stay, else the first quick question not right. A skip is "I do not know". */
export function gapOf(l: PlusLesson, events: readonly PlusEvent[]): string | null {
  const slipped = l.recall.find((r) => missed(r.questionId, events));
  if (slipped) return slipped.idea;
  const broke = l.checks.find((c) => events.some((e) => e.kind === "check" && e.ref === c.checkId && e.correct !== true));
  return broke?.idea ?? null;
}

export type Step =
  | { step: "recall"; questionId: string; idea: string }
  | { step: "check"; at: number }
  /** The server settles the gap and picks the questions, then asks again. */
  | { step: "plan" }
  | { step: "teach"; idea: string }
  | { step: "try"; questionId: string; at: number }
  | { step: "end" };

export function nextStep(l: PlusLesson, events: readonly PlusEvent[]): Step {
  if (!l.planned) {
    const back = l.recall.find((r) => !closed(r.questionId, events));
    if (back) return { step: "recall", ...back };
    if (gapOf(l, events) !== null) return { step: "plan" };
    const at = l.checks.findIndex((c) => !events.some((e) => e.kind === "check" && e.ref === c.checkId));
    return at >= 0 ? { step: "check", at } : { step: "plan" };
  }
  if (l.gap && !l.taughtAt) return { step: "teach", idea: l.gap };
  const at = l.questions.findIndex((id) => !closed(id, events));
  const done = at < 0 ? l.questions : l.questions.slice(0, at);
  const enough = done.length >= ENOUGH && done.slice(-ENOUGH).every((id) => firstTry(id, events));
  return at < 0 || enough ? { step: "end" } : { step: "try", questionId: l.questions[at], at };
}

export type LessonEnd = { right: number; total: number; stayed: string[]; slipped: string[]; gap: string | null };

export function lessonEnd(l: PlusLesson, events: readonly PlusEvent[]): LessonEnd {
  const done = l.questions.filter((id) => closed(id, events));
  const back = l.recall.filter((r) => closed(r.questionId, events));
  return {
    right: done.filter((id) => firstTry(id, events)).length,
    total: done.length,
    stayed: back.filter((r) => firstTry(r.questionId, events)).map((r) => r.idea),
    slipped: back.filter((r) => missed(r.questionId, events)).map((r) => r.idea),
    gap: l.gap,
  };
}
