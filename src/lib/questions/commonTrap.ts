/**
 * The common trap (2026-12-03, experiment common-trap): after a wrong answer,
 * one quiet line when the option the student picked is the one most OTHER
 * students who miss the question pick. It tells them the slip is a known one,
 * not a random one, so the solution is worth reading for that option.
 *
 * WHY. On 440 questions with 8+ students wrong, 60% picked the same option;
 * in the 28 days to 2026-12-03, 1,237 bank wrong answers by 459 students were
 * that option, on 642 questions.
 *
 * THE RULE is the question pages' (lib/questionPages/extras topWrongPick): 5+
 * students wrong, one option at least half of their picks and 1.5x the next.
 * The student asking is left out of the count (question_wrong_picks
 * p_exclude_user, migration 0309). Shown only AFTER an answer, only when the
 * student picked that option, and never inside a running mock.
 *
 * Pure and safe in a browser bundle (the bank card draws the line). The
 * counting rule and the read live in commonTrapServer.ts.
 * Spec: tests/common-trap.test.ts.
 */
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const LABEL_RE = /^[A-E]$/;

/** What V says about it, in its /browse line (lib/chat/facts.ts). */
export const COMMON_TRAP_V_FACT =
  "After a wrong answer on the bank, in Fix your mistakes or in a mock's review, a line says when the option picked is this question's common trap: the wrong option most other students who miss it pick (counted from 5 or more of them). The mock review can show just those under Traps.";

/** The line under a wrong answer that picked the trap. */
export function commonTrapLine(label: string): string {
  return `Most students who miss this pick ${label} too. It's this question's common trap.`;
}

/** The mock review's line: how many of the wrong answers were the trap. */
export function trapSummary(traps: number, wrong: number): string | null {
  if (traps <= 0) return null;
  if (traps === 1)
    return `1 of your ${wrong} wrong answers was the common trap: the option most students who miss that question pick. Read that solution first.`;
  return `${traps} of your ${wrong} wrong answers were the common trap: the option most students who miss that question pick. Read those solutions first.`;
}

export type TrapHit = { questionId: string; label: string };

/** The bank route's `trap`, or null. */
export function parseTrap(raw: unknown): TrapHit | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  if (typeof r.questionId !== "string" || !UUID_RE.test(r.questionId)) return null;
  if (typeof r.label !== "string" || !LABEL_RE.test(r.label)) return null;
  return { questionId: r.questionId, label: r.label };
}
