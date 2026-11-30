/**
 * "33% students got this right" under an answered circle question
 * (owner, 2026-11-30). From every answer to the question, wherever it was
 * given: circles, mocks, the bank, /board, drill, V, the daily quiz, classroom
 * tests (question_answer_tally, 0304). It names no option and no count: a
 * student reads it as how hard the question is. Shown only after the student
 * answered, so their own answer is in it and it cannot steer the pick.
 * Pure. Spec: tests/rooms-three-a-day.test.ts.
 */

/** Below this many answers the card says nothing (owner: 5, 2026-11-30). */
export const ROOM_PCT_MIN = 5;

export type AnswerTally = { answered: number; correct: number };
export type RoomPct = { n: number; pct: number };

export function roomPct(t: AnswerTally): RoomPct | null {
  if (t.answered < ROOM_PCT_MIN) return null;
  return { n: t.answered, pct: Math.round((t.correct / t.answered) * 100) };
}

/** The share only: the count is not needed (owner, 2026-11-30). */
export function roomPctLine(p: RoomPct): string {
  return `${p.pct}% students got this right`;
}
