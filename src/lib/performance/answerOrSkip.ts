/**
 * Answer or skip (2026-12-03): where answering earns a student marks and where
 * it costs them, from their own first sittings. Penalty papers only: where a
 * wrong answer costs nothing (MHT-CET), skipping never pays and there is
 * nothing to say.
 *
 * WHY. Measured on 2026-12-03 over first sittings: students give back 29% of
 * the marks they earn to wrong answers. 217 of 301 are clearly above
 * break-even in some chapter and still leave questions blank there; 40 have a
 * chapter whose answers have lost marks so far. Nobody can see either from a
 * score.
 *
 * THREE FINDINGS PER CHAPTER, each only past MIN_ANSWERS answers:
 *   - try more: SURELY above break-even (the 90% Wilson bound over 1.6x it),
 *     with MIN_BLANK_TO_TRY or more left blank after reading them;
 *   - quick guesses: under QUICK_RIGHT_BELOW right AND a median answer under a
 *     third of the time a question is allowed. Speed is not the problem, the
 *     chapter is, so this is said instead of "costing";
 *   - costing so far: net marks below zero. A past fact, never a forecast.
 *
 * The same intake as every other mock reader (countedFacts): first sitting of
 * each paper, the engagement floor, multiple-select left out. Grace questions
 * and questions with no key are left out here too: neither is a choice.
 * Per-option-marked questions (MPSC Decision Making) carry no penalty, so the
 * penalty filter leaves them out.
 *
 * Pure. Spec: tests/answer-or-skip.test.ts.
 */
import { countedFacts, isHomeworkAttempt, verdictOfFact } from "./compute";
import type { PerfAttempt, PerfFact, StudentPerformancePayload } from "./types";

export const MIN_ANSWERS = 8;
export const TRY_MORE_FACTOR = 1.6;
export const MIN_BLANK_TO_TRY = 3;
export const QUICK_RIGHT_BELOW = 0.45;
export const QUICK_TIME_SHARE = 1 / 3;
/** Flagged-answer line on a result: at least this many flagged and answered. */
export const MIN_FLAGGED = 5;
/** At most this many chapters per finding. */
const LIST_MAX = 3;
/** What V says about it, in its /performance line (lib/chat/facts.ts). */
export const ANSWER_OR_SKIP_V_FACT =
  "On papers with negative marking it has an Answer or skip card for the subject on screen: marks earned against marks given back to wrong answers, chapters where they are right often enough to answer more, chapters whose answers have lost marks so far, and quick guesses (fast answers that are mostly wrong); each chapter needs 8 answers first. A mock result shows the same as Marks you gave back, including how the answers they flagged not sure did.";

/** One-sided 90%. */
const Z90 = 1.2816;

/** The lower end of the 90% Wilson interval for `right` of `n`. */
export function wilsonLower(right: number, n: number): number {
  if (n <= 0) return 0;
  const p = right / n;
  const z2 = Z90 * Z90;
  const centre = p + z2 / (2 * n);
  const spread = Z90 * Math.sqrt((p * (1 - p)) / n + z2 / (4 * n * n));
  return (centre - spread) / (1 + z2 / n);
}

/** The share of answers that must be right for answering to break even. */
function breakEven(m: number, nm: number): number {
  return -nm / (m - nm);
}

/** "a third of a right one": what a wrong answer costs. */
export function penaltyText(m: number, nm: number): string {
  const share = -nm / m;
  const k = Math.round(1 / share);
  if (Math.abs(1 / share - k) < 0.1) {
    if (k === 2) return "half of a right one";
    if (k === 3) return "a third of a right one";
    if (k === 4) return "a quarter of a right one";
  }
  return `${Math.round(share * 100)}% of a right one`;
}

/** "1 time in 4": how often an answer must be right to earn marks. */
export function breakEvenText(m: number, nm: number): string {
  return `1 time in ${Math.round(1 / breakEven(m, nm))}`;
}

function median(values: number[]): number | null {
  if (values.length === 0) return null;
  const s = [...values].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
}

/** The most common value: a paper's own marks, never an average of two schemes. */
function modal(values: number[]): number {
  const counts = new Map<number, number>();
  for (const v of values) counts.set(v, (counts.get(v) ?? 0) + 1);
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0] - b[0])[0]?.[0] ?? 0;
}

const answered = (f: PerfFact) => f.r !== null || f.rn !== null;

/** A question where answering was a real choice: a penalty, no grace, a key. */
function isChoice(f: PerfFact): boolean {
  if (f.g || f.nm >= 0 || f.m <= 0) return false;
  if (f.f === "numeric") return f.kn !== null;
  if (f.f !== "mcq") return false;
  return f.k !== null;
}

export type AosChapter = {
  chapter: string;
  right: number;
  wrong: number;
  /** Read and left blank (reached). Never-reached is the clock, not a choice. */
  blank: number;
  net: number;
  /** Median seconds on an answered question, or null with too few timings. */
  medianSecs: number | null;
};

export type AnswerOrSkip = {
  mocks: number;
  /** The lane's usual marks for a right and (signed) wrong answer. */
  m: number;
  nm: number;
  earned: number;
  givenBack: number;
  blank: number;
  total: number;
  tryMore: AosChapter[];
  costing: AosChapter[];
  quick: AosChapter[];
  /** Chapters with 1 to MIN_ANSWERS-1 answers: counted, not judged. */
  thin: number;
};

type Acc = AosChapter & { secs: number[]; allow: number[]; be: number[] };

const round2 = (n: number) => Math.round(n * 100) / 100;

/** The Answer or skip card for one lane (exam + subject), or null. */
export function answerOrSkip(input: StudentPerformancePayload, exam: string, subject: string): AnswerOrSkip | null {
  const { payload, keptById, facts } = countedFacts(input);
  const mine: { f: PerfFact; a: PerfAttempt }[] = [];
  for (const f of facts) {
    const a = keptById.get(f.a)!;
    if (isHomeworkAttempt(a)) continue;
    if (a.examName !== exam || (payload.dims.subjects[f.s] ?? "") !== subject) continue;
    if (isChoice(f)) mine.push({ f, a });
  }
  const answers = mine.filter(({ f }) => answered(f));
  if (answers.length < MIN_ANSWERS) return null;

  let earned = 0;
  let givenBack = 0;
  let blank = 0;
  const byChapter = new Map<number, Acc>();
  for (const { f, a } of mine) {
    const acc =
      byChapter.get(f.c) ??
      ({ chapter: payload.dims.chapters[f.c] ?? "", right: 0, wrong: 0, blank: 0, net: 0, medianSecs: null, secs: [], allow: [], be: [] } as Acc);
    byChapter.set(f.c, acc);
    if (!answered(f)) {
      if (f.rc) {
        acc.blank++;
        blank++;
      }
      continue;
    }
    const v = verdictOfFact(f);
    if (v === 1) {
      acc.right++;
      acc.net += f.m;
      earned += f.m;
    } else if (v === -1) {
      acc.wrong++;
      acc.net += f.nm;
      givenBack -= f.nm;
    }
    acc.be.push(breakEven(f.m, f.nm));
    if (f.rc && f.ts > 0) acc.secs.push(f.ts);
    if (a.totalQuestions > 0 && a.durationSecs > 0) acc.allow.push(a.durationSecs / a.totalQuestions);
  }

  const tryMore: AosChapter[] = [];
  const costing: AosChapter[] = [];
  const quick: AosChapter[] = [];
  let thin = 0;
  for (const acc of byChapter.values()) {
    const n = acc.right + acc.wrong;
    if (n === 0) continue;
    if (n < MIN_ANSWERS) {
      thin++;
      continue;
    }
    const secs = acc.secs.length >= 5 ? median(acc.secs) : null;
    const row: AosChapter = { chapter: acc.chapter, right: acc.right, wrong: acc.wrong, blank: acc.blank, net: round2(acc.net), medianSecs: secs };
    const allow = median(acc.allow);
    const rate = acc.right / n;
    const isQuick = rate < QUICK_RIGHT_BELOW && secs !== null && allow !== null && secs < allow * QUICK_TIME_SHARE;
    if (isQuick) quick.push(row);
    else if (acc.net < 0) costing.push(row);
    else if (acc.blank >= MIN_BLANK_TO_TRY && wilsonLower(acc.right, n) > TRY_MORE_FACTOR * modal(acc.be)) tryMore.push(row);
  }

  tryMore.sort((x, y) => y.blank - x.blank || x.chapter.localeCompare(y.chapter));
  costing.sort((x, y) => x.net - y.net || x.chapter.localeCompare(y.chapter));
  quick.sort((x, y) => x.right / (x.right + x.wrong) - y.right / (y.right + y.wrong) || x.chapter.localeCompare(y.chapter));

  return {
    mocks: new Set(mine.map(({ a }) => a.attemptId)).size,
    m: modal(mine.map(({ f }) => f.m)),
    nm: modal(mine.map(({ f }) => f.nm)),
    earned: round2(earned),
    givenBack: round2(givenBack),
    blank,
    total: mine.length,
    tryMore: tryMore.slice(0, LIST_MAX),
    costing: costing.slice(0, LIST_MAX),
    quick: quick.slice(0, LIST_MAX),
    thin,
  };
}

export type GivenBack = {
  earned: number;
  givenBack: number;
  /** Flagged ("not sure") answers on this sitting, from MIN_FLAGGED up. */
  flagged: { answered: number; right: number; net: number } | null;
};

/**
 * One mock's "Marks you gave back": what its wrong answers cost against what
 * its right ones earned, and how the answers the student flagged did. Null
 * when nothing was given back or the paper has no penalty. Read on THIS
 * attempt alone, retake or not: it is that sitting's result.
 */
export function marksGivenBack(payload: StudentPerformancePayload, attemptId: string, flaggedIds: readonly string[]): GivenBack | null {
  const flagged = new Set(flaggedIds);
  let earned = 0;
  let givenBack = 0;
  let fAnswered = 0;
  let fRight = 0;
  let fNet = 0;
  for (const f of payload.facts) {
    if (f.a !== attemptId || !isChoice(f) || !answered(f)) continue;
    const v = verdictOfFact(f);
    const marks = v === 1 ? f.m : v === -1 ? f.nm : 0;
    if (v === 1) earned += f.m;
    if (v === -1) givenBack -= f.nm;
    if (flagged.has(f.q) && v !== 0) {
      fAnswered++;
      if (v === 1) fRight++;
      fNet += marks;
    }
  }
  if (givenBack <= 0) return null;
  return {
    earned: round2(earned),
    givenBack: round2(givenBack),
    flagged: fAnswered >= MIN_FLAGGED ? { answered: fAnswered, right: fRight, net: round2(fNet) } : null,
  };
}

export type ResultGivenBack = GivenBack & {
  /** The chapter to try more in, pooled over first sittings, from this paper's subjects. */
  tryMore: (AosChapter & { exam: string; subject: string }) | null;
};

/** The result page's "Marks you gave back" card: this sitting, plus one pooled chapter. */
export function resultGivenBack(
  payload: StudentPerformancePayload,
  attemptId: string,
  flaggedIds: readonly string[]
): ResultGivenBack | null {
  const back = marksGivenBack(payload, attemptId, flaggedIds);
  if (!back) return null;
  const attempt = payload.attempts.find((a) => a.attemptId === attemptId);
  if (!attempt) return null;
  const subjects = [...new Set(payload.facts.filter((f) => f.a === attemptId).map((f) => payload.dims.subjects[f.s] ?? ""))];
  let tryMore: ResultGivenBack["tryMore"] = null;
  for (const subject of subjects.sort()) {
    const top = answerOrSkip(payload, attempt.examName, subject)?.tryMore[0];
    if (top && (!tryMore || top.blank > tryMore.blank)) tryMore = { ...top, exam: attempt.examName, subject };
  }
  return { ...back, tryMore };
}
