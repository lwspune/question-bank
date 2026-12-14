/**
 * Marks for a question left BLANK (ISI UGA, 2026-12-14: +4 right, 0 wrong, +1 blank).
 *
 * Every other paper scores a blank 0, so a blank mark is optional everywhere: absent means
 * 0, and a paper without one must build, grade and read exactly as before. The mark rides
 * on each snapshot question (`blankMarks`), stamped from the blueprint's `marking.blank`,
 * the way `marks` and `negMarks` already do, so the grader never needs the blueprint.
 */
import { describe, expect, it } from "vitest";
import { gradeMock, questionOutcome, type MockGradeQuestion } from "@/lib/mocks/attempt";
import { buildMockPaper, type PaperQuestionRow } from "@/lib/mocks/reconstruct";
import { markingCopy } from "@/lib/mocks/marking";
import { beforeYouStartLines } from "@/lib/mocks/beforeYouStart";
import { markingLine as pastPapersMarkingLine } from "@/lib/mocks/pastPapersPage";
import { NDA_MATHS_PAPER, type MockPaperBlueprint } from "@/lib/mocks/blueprints";
import { markingLine as examPageMarkingLine } from "@/lib/mocks/paperIndex";
import type { MockListItem } from "@/lib/mocks/query";

const BLANK_PAPER: MockPaperBlueprint = {
  code: "t",
  examName: "Test Exam",
  examSlug: "test-exam",
  paperLabel: "Test",
  durationSecs: 600,
  marking: { correct: 4, wrong: 0, blank: 1 },
  sections: [{ key: "m", label: "Maths", subjects: ["Mathematics"], count: 3 }],
};

const rows = (n: number): PaperQuestionRow[] =>
  Array.from({ length: n }, (_, i) => ({
    id: `q-${i + 1}`,
    sourceRow: i + 1,
    questionNumber: String(i + 1),
    subjectName: "Mathematics",
    answer: { kind: "mcq" as const, label: "A" as const },
  }));

const q = (id: string, extra: Partial<MockGradeQuestion> = {}): MockGradeQuestion => ({
  questionId: id,
  sectionKey: "m",
  marks: 4,
  negMarks: 0,
  blankMarks: 1,
  answer: { kind: "mcq", label: "A" },
  ...extra,
});

describe("buildMockPaper stamps the blank mark", () => {
  it("on every question when the paper gives one", () => {
    const snap = buildMockPaper(BLANK_PAPER, rows(3), { year: 2024, month: null, slug: "t-2024" });
    expect(snap.questions.map((x) => x.blankMarks)).toEqual([1, 1, 1]);
    expect(snap.marking).toEqual({ correct: 4, wrong: 0, blank: 1 });
    // The maximum is still all right answers.
    expect(snap.totalMarks).toBe(12);
  });

  it("not at all on a paper that scores a blank 0", () => {
    const r = Array.from({ length: 120 }, (_, i) => ({ ...rows(1)[0], id: `n-${i + 1}`, sourceRow: i + 1, questionNumber: String(i + 1) }));
    const snap = buildMockPaper(NDA_MATHS_PAPER, r, { year: 2024, month: "Sep" });
    expect(snap.questions.every((x) => !("blankMarks" in x))).toBe(true);
  });
});

describe("grading a blank", () => {
  it("scores the blank mark, a wrong answer its own mark, a right answer full marks", () => {
    const res = gradeMock([q("a"), q("b"), q("c")], {
      a: { selectedLabel: "A", numericResponse: null },
      b: { selectedLabel: "B", numericResponse: null },
    });
    expect(res.score).toBe(4 + 0 + 1);
    expect(res.maxScore).toBe(12);
    expect([res.correct, res.wrong, res.skipped]).toEqual([1, 1, 1]);
    expect(res.sectionScores.m.score).toBe(5);
  });

  it("is still a blank (verdict 0) in the review list, with its mark", () => {
    expect(questionOutcome(q("a"), undefined)).toEqual({ verdict: 0, partial: false, marks: 1 });
  });

  it("a grace question still earns full marks, answered or not", () => {
    expect(questionOutcome(q("a", { grace: true }), undefined).marks).toBe(4);
  });

  it("a question without a blank mark still scores a blank 0", () => {
    expect(questionOutcome(q("a", { blankMarks: undefined }), undefined).marks).toBe(0);
  });
});

describe("marking copy with a blank mark", () => {
  it("states the blank mark instead of 0", () => {
    const c = markingCopy({ correct: 4, wrong: 0, blank: 1 });
    expect(c.unattemptedValue).toBe("+1");
    expect(c.unattemptedAdvice).toBe("mark for a question you leave blank.");
    expect(c.unattemptedAdvice).not.toMatch(/never leave one/);
  });

  it("is unchanged on a paper without one", () => {
    const c = markingCopy({ correct: 2, wrong: 0 });
    expect(c.unattemptedValue).toBe("0");
    expect(c.unattemptedAdvice).toMatch(/never leave one/);
  });

  it("past-papers marking line names the blank mark", () => {
    expect(pastPapersMarkingLine({ correct: 4, wrong: 0, blank: 1 })).toBe(
      "+4 for a right answer, nothing lost for a wrong one, +1 for a blank"
    );
    expect(pastPapersMarkingLine({ correct: 2, wrong: 0 })).toBe("+2 for a right answer, nothing lost for a wrong one");
  });

  it("exam-page marking line names the blank mark", () => {
    const item = { marking: { correct: 4, wrong: 0, blank: 1 }, totalQuestions: 30, durationSecs: 7200 } as unknown as MockListItem;
    expect(examPageMarkingLine(item)).toBe(
      "30 questions in 120 minutes, +4 for a right answer, nothing lost for a wrong one, +1 for a blank"
    );
  });
});

describe("before you start, with a blank mark", () => {
  const paper = (n: number) => Array.from({ length: n }, () => ({ marks: 4, negMarks: 0, blankMarks: 1, numeric: false }));

  it("never says a wrong answer costs nothing: a guess gives up the blank mark", () => {
    const lines = beforeYouStartLines(paper(30), 4);
    expect(lines.some((l) => l.kind === "no_penalty")).toBe(false);
  });

  it("a blind guess (expected +1) gains nothing over a blank (+1); ruling out one option does", () => {
    const lines = beforeYouStartLines(paper(30), 4);
    expect(lines).toEqual([
      {
        kind: "mcq_rule_out",
        ruleOut: 1,
        text: "A blind guess gains nothing on average here. Rule out one option first, and a guess gains marks.",
      },
    ]);
  });
});
