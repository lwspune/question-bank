/**
 * When the card's Hint button shows, and what to record after it (migration
 * 0370, owner 2026-12-23, mockup https://claude.ai/artifact/LK52raw3U4bKYnZwG3wKHe).
 *
 * - Only where the question has a stored hint, and only BEFORE an answer: a
 *   hint after the answer has nothing left to help with. Answering (or opening
 *   the answer) closes an open hint and the button goes.
 * - Only on the bank lists (/browse, the chapter pages) and notes practice.
 *   Not the question of the day, a mock, a board reader or the drill, and never
 *   for staff building a paper (the paper editor, the teacher site).
 * - Free and signed out: opening a hint spends no free answer.
 *
 * Pure. Spec: tests/card-hint.test.ts.
 */
import type { CardHintAction } from "@/lib/activity/clientEvents";

/** The places a Hint button may show. */
const HINT_SURFACES: ReadonlySet<string> = new Set(["bank", "notes"]);

export function showHintButton(input: {
  hint: string | null | undefined;
  /** An option picked, or the answer or model answer opened. */
  answered: boolean;
  cancelled: boolean;
  /** The paper editor or the teacher site: staff picking questions, not a student studying. */
  staffOnly: boolean;
  surface: string;
}): boolean {
  if (!input.hint?.trim()) return false;
  if (input.answered || input.cancelled || input.staffOnly) return false;
  return HINT_SURFACES.has(input.surface);
}

/** What came after a hint, for the record: a right or wrong pick, else the answer opened. Null = nothing gradable. */
export function hintOutcome(input: { picked: boolean; correct: boolean | null }): Exclude<CardHintAction, "open"> | null {
  if (!input.picked) return "solution";
  if (input.correct === null) return null;
  return input.correct ? "right" : "wrong";
}

/** What V is told about the Hint button (the rule that V knows every button a student sees; lib/chat/facts). */
export const CARD_HINT_V_FACT =
  "Many questions on the question lists (Browse, the PYQs chapter pages) and in notes practice have a Hint button, first in the card's row of buttons. " +
  "It opens a short nudge to take the first step, never the answer, and uses none of the free answers, signed in or out. " +
  "It goes once the question is answered, and a right answer after it is marked with a hint. A question's own page has the same Hint button above the options. " +
  "Hints are on JEE Mains, MHT-CET, CBSE Class 12, Maharashtra HSC Class 12 and Maharashtra State Board Class 10 questions, " +
  "and on NDA (Maths, English, Physics, Chemistry), SSC CGL (Quant, Reasoning, English) and MPSC Group B & C Prelims (Reasoning, English, Marathi, Accountancy). " +
  "General knowledge and vocabulary questions (synonyms, idioms) have none, since a hint there would give the answer away; a question without one has no button. " +
  "Where a question is also printed in Hindi or Marathi, the hint follows the language picked for the question (both languages under Both).";
