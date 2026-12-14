/**
 * Marking-scheme copy for the mock instructions + runner screens.
 *
 * WHY THIS IS A MODULE AND NOT INLINE JSX: the instructions page hard-coded a
 * marking scheme that happened to be true for the only three exams it had ever
 * served (NDA, NEET, CDS — all with a penalty). MHT-CET is the first exam in the
 * bank with NO negative marking, and the old copy rendered, for it:
 *
 *     "0 marks for every wrong answer (negative marking)."
 *     "0 marks for un-attempted questions - skip if unsure."
 *
 * The first asserts a rule the exam does not have. The second is STRICTLY
 * HARMFUL: with no penalty a guess is never worse than a blank, so "skip if
 * unsure" costs marks. It would also have contradicted our own MHT-CET guide,
 * which sets targetAttempts to the full paper for exactly this reason — on the
 * page a student reads immediately before starting.
 *
 * A default that is defensible for the cases its author had silently becomes a
 * false assertion for the first case they did not. Pure, so the zero-penalty
 * branch is provable without rendering the page.
 */

import type { MsqScheme } from "./answers";

/**
 * A paper's marking. `blank` is the mark for a question left blank, absent (0) on every
 * paper but ISI UGA (+1, 2026-12-14).
 */
export type Marking = { correct: number; wrong: number; blank?: number };

export type MarkingCopy = {
  /** False when the exam deducts nothing for a wrong answer. */
  hasPenalty: boolean;
  /** Signed, display-rounded marks for a correct answer, e.g. "+2.5". */
  correctValue: string;
  /** Marks for a wrong answer: "-0.83", or a bare "0" when there is no penalty. */
  wrongValue: string;
  /** Trailing clause for the wrong-answer line. */
  wrongNote: string;
  /** Marks for a blank: "0", or the paper's own blank mark ("+1", ISI UGA). */
  unattemptedValue: string;
  /** What to do when unsure — the half that used to be actively wrong. */
  unattemptedAdvice: string;
};

/**
 * Round to 2dp for display and drop trailing zeros, so an integer scheme reads
 * "+2" rather than "+2.00" and CDS's -0.2778 reads "-0.28".
 */
function fmt(v: number, signed: boolean): string {
  const rounded = Math.round(v * 100) / 100;
  const body = String(rounded);
  return signed && rounded > 0 ? `+${body}` : body;
}

export function markingCopy(marking: Marking): MarkingCopy {
  const hasPenalty = marking.wrong !== 0;
  const blank = marking.blank ?? 0;
  return {
    hasPenalty,
    correctValue: fmt(marking.correct, true),
    // A zero penalty prints as a bare "0" — "+0" or "-0" both read as a scheme.
    wrongValue: hasPenalty ? fmt(marking.wrong, false) : "0",
    wrongNote: hasPenalty
      ? "marks for every wrong answer (negative marking)."
      : "marks for a wrong answer — this exam has no negative marking.",
    // No guessing advice on a penalty paper: what a guess is worth depends on the
    // ratio and the option count, so lib/mocks/beforeYouStart.ts computes it.
    // "Skip if unsure" stood here and was wrong wherever a blind guess gains.
    unattemptedValue: blank === 0 ? "0" : fmt(blank, true),
    // A blank that scores is worth more than a wrong answer, so "never leave one" would be
    // false; what a guess is worth there is beforeYouStart.ts's line.
    unattemptedAdvice: blank !== 0
      ? `${blank === 1 ? "mark" : "marks"} for a question you leave blank.`
      : hasPenalty
      ? "marks for a question you leave blank."
      : "marks for a question you leave blank. A blank scores the same as a wrong answer, so never leave one.",
  };
}

export type SectionMarkingLine = { label: string; count: number; text: string };

type MarkedQuestion = { sectionKey: string; marks: number; negMarks: number; msqScheme?: MsqScheme };

/**
 * The marking per section, read from the questions as stamped (buildMockPaper), for a
 * paper whose sections are marked DIFFERENTLY: UCEED (NAT, MSQ, MCQ each its own), IPMAT
 * Indore (Short Answer has no penalty). The paper-level `marking` is one section's scheme
 * there, so the one-line copy would be false for the others.
 *
 * Null when one line is true for the whole paper, and also when any section is mixed
 * within itself (MPSC CSAT's unpenalised questions): no section line would be true then,
 * so the page keeps the copy it had.
 */
export function sectionMarkingLines(
  sections: readonly { key: string; label: string; count: number }[],
  questions: readonly MarkedQuestion[]
): SectionMarkingLine[] | null {
  const sig = (q: MarkedQuestion) => `${q.marks}|${q.negMarks}|${q.msqScheme ?? ""}`;
  if (new Set(questions.map(sig)).size <= 1) return null;
  const lines: SectionMarkingLine[] = [];
  for (const s of sections) {
    const qs = questions.filter((q) => q.sectionKey === s.key);
    if (qs.length === 0) continue;
    if (new Set(qs.map(sig)).size > 1) return null;
    lines.push({ label: s.label, count: s.count, text: sectionText(qs[0]) });
  }
  return lines;
}

function sectionText(q: MarkedQuestion): string {
  const plus = fmt(q.marks, true);
  const minus = fmt(q.negMarks, false);
  if (q.msqScheme === "partial") {
    return `${plus} when you tick every correct option and no wrong one; +1 for each correct option ticked when some are missing and none is wrong; ${minus} otherwise.`;
  }
  if (q.msqScheme === "proportional") {
    const wrong = q.negMarks === 0 ? "0 if you tick a wrong one, no negative marking." : `${minus} if you tick a wrong one.`;
    return `${plus} when you tick every correct option and no wrong one; when some are missing and none is wrong, ${plus} shared out by the correct options you ticked; ${wrong}`;
  }
  if (q.msqScheme === "exact") {
    return `${plus} when you tick every correct option and no wrong one; ${minus} otherwise. No partial marks.`;
  }
  return q.negMarks === 0
    ? `${plus} for a correct answer, no negative marking.`
    : `${plus} for a correct answer, ${minus} for a wrong one.`;
}
