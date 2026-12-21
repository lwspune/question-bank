/**
 * `--accept=<questionId>:<label>,...` for regrade-attempt.ts: an old answer that
 * still counts as correct for a past attempt that picked it.
 *
 * For a question whose STEM was corrected along with its key, students answered
 * the wording they were shown, and under that wording the old key was right
 * (NDA 2025-I Maths Q25 lost its determinant bars; Q47 said "sqrt 3 times" where
 * the print says "3 times"). A regrade on the live key alone would mark that
 * correct work wrong. With an accept rule, an attempt that picked the old label
 * is graded against it; every other attempt is graded against the live key.
 *
 * Pure. Unit-tested in tests/regrade-accept.test.ts.
 */
import type { MockGradeQuestion } from "../../src/lib/mocks/attempt";
import { MOCK_OPTION_LABELS, type OptionLabel, type SavedResponse } from "../../src/lib/mocks/answers";

export type AcceptRule = { questionId: string; label: OptionLabel };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function parseAccept(arg: string | undefined): AcceptRule[] {
  if (!arg) return [];
  return arg.split(",").map((pair) => {
    const [questionId, label, extra] = pair.trim().split(":");
    if (!questionId || !label || extra !== undefined || !UUID.test(questionId)) {
      throw new Error(`--accept: "${pair}" is not <questionId>:<label>`);
    }
    if (!(MOCK_OPTION_LABELS as readonly string[]).includes(label)) {
      throw new Error(`--accept: "${label}" is not an option label`);
    }
    return { questionId, label: label as OptionLabel };
  });
}

/** The questions to grade ONE attempt against: the live key, except where an accept rule matches its pick. */
export function keysForAttempt(
  base: MockGradeQuestion[],
  accept: AcceptRule[],
  answers: Record<string, SavedResponse>
): MockGradeQuestion[] {
  for (const rule of accept) {
    if (!base.some((q) => q.questionId === rule.questionId)) {
      throw new Error(`--accept: ${rule.questionId} is not in this mock`);
    }
  }
  return base.map((q) => {
    const rule = accept.find((r) => r.questionId === q.questionId);
    if (!rule || answers[q.questionId]?.selectedLabel !== rule.label) return q;
    return { ...q, answer: { kind: "mcq", label: rule.label } };
  });
}
