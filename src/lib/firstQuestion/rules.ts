import type { Filters } from "@/lib/questions/filters";
import type { QuestionRow } from "@/lib/questions/query";

/**
 * One question on day one (owner, 2026-12-09; experiment "first-question").
 *
 * WHY. Of 2,108 students who signed up 10-30 Nov, the ones who answered a
 * question on their first day came back within 7 days far more often than the
 * ones who did not (88% of the students who came back had answered on day
 * one). The welcome screen already leads 78% of its students to an answer;
 * the downloaders, who never see it, answer on day one 23% of the time and
 * are the largest group who do nothing. So half of new accounts get one real
 * question right after their first download (that paper's first question) and
 * right after the welcome screen's exam step (the exam's question of the day).
 *
 * The card is the bank's own QuestionCard with the bank surface, so the answer
 * limit, Fix your mistakes, fix points and milestones treat it as the bank.
 * The route records each card it serves (surface_viewed, surface
 * "first_question", with the question id), which is how the readout tells the
 * card's answers from the rest. Pure. Spec: tests/first-question.test.ts.
 */

export type FirstQuestionArm = "card" | "none";

/**
 * The THIRD-TO-LAST character of the account id: odd gets the card. The PYQs
 * tab split reads the last character and the PDF link the second-to-last, so
 * the three never line up. The readout recomputes it in SQL from user_id.
 */
export function firstQuestionArm(userId: string): FirstQuestionArm {
  const digit = parseInt(userId.charAt(userId.length - 3), 16);
  return !Number.isNaN(digit) && digit % 2 === 1 ? "card" : "none";
}

const DAY_MS = 24 * 60 * 60 * 1000;

/** Within 24 hours of the account being made. */
export function isFirstDay(createdAt: string | null | undefined, nowMs: number): boolean {
  if (!createdAt) return false;
  const made = Date.parse(createdAt);
  if (Number.isNaN(made)) return false;
  return nowMs - made < DAY_MS;
}

export function firstQuestionEligible(input: {
  userId: string;
  createdAt: string | null | undefined;
  isStaff: boolean;
  /** Omit to read the clock here: a page must not call Date.now while rendering. */
  now?: number;
}): boolean {
  const now = input.now ?? Date.now();
  return !input.isStaff && isFirstDay(input.createdAt, now) && firstQuestionArm(input.userId) === "card";
}

export type FirstQuestionRequest =
  | { place: "welcome"; exam: string }
  | { place: "download"; mockSlug: string }
  | { place: "download"; board: { exam: string; slug: string } }
  | { place: "download"; questionIds: string[] }
  | { place: "download"; filters: Partial<Filters> };

const SLUG_RE = /^[a-z0-9][a-z0-9-]{0,79}$/;
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

function isObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

const slug = (v: unknown): string | null => (typeof v === "string" && SLUG_RE.test(v) ? v : null);

/** An untrusted request body, or null. A selection keeps only its first 20 well-formed ids. */
export function parseFirstQuestionRequest(raw: unknown): FirstQuestionRequest | null {
  if (!isObject(raw)) return null;
  if (raw.place === "welcome") {
    const exam = slug(raw.exam);
    return exam ? { place: "welcome", exam } : null;
  }
  if (raw.place !== "download") return null;
  if (raw.mockSlug !== undefined) {
    const s = slug(raw.mockSlug);
    return s ? { place: "download", mockSlug: s } : null;
  }
  if (raw.board !== undefined) {
    if (!isObject(raw.board)) return null;
    const exam = slug(raw.board.exam);
    const s = slug(raw.board.slug);
    return exam && s ? { place: "download", board: { exam, slug: s } } : null;
  }
  if (raw.questionIds !== undefined) {
    if (!Array.isArray(raw.questionIds)) return null;
    const ids = raw.questionIds.filter((v): v is string => typeof v === "string" && UUID_RE.test(v)).slice(0, 20);
    return ids.length > 0 ? { place: "download", questionIds: ids } : null;
  }
  if (raw.filters !== undefined) {
    return isObject(raw.filters) ? { place: "download", filters: raw.filters as Partial<Filters> } : null;
  }
  return null;
}

/**
 * The first question, in the order given, that a single tap can answer: an MCQ
 * (a missing format is one), not cancelled, with exactly one keyed option.
 */
export function pickFirstMcq(rows: readonly QuestionRow[]): QuestionRow | null {
  for (const q of rows) {
    if ((q.questionFormat ?? "mcq") !== "mcq") continue;
    if (q.cancelledNote) continue;
    if (q.options.filter((o) => o.isCorrect).length !== 1) continue;
    return q;
  }
  return null;
}

export const FIRST_QUESTION_COPY = {
  downloadTitle: "Try question 1 now",
  downloadLead: "While your file saves, answer the first question of this paper. You'll see at once if you got it right.",
  setTitle: "Try one now",
  setLead: "While your file saves, answer the first question. You'll see at once if you got it right.",
  welcomeStep: "One question to start",
  welcomeLead: "A real past-year question from your exam. Tap an answer to see if you got it right.",
  next: "Next question",
  continue: "Continue",
} as const;
