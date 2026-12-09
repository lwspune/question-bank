import { describe, expect, it } from "vitest";
import { JEE_ADV_LAYOUTS, jeeAdvPaper, jeeAdvSlot, totalMarks, totalQuestions } from "../src/lib/mocks/blueprints";
import { assignSection } from "../src/lib/mocks/reconstruct";
import { CATALOG } from "../scripts/jee-adv/config";
import { jadvSitting, parseAnswerCell, planJadvPaper, solutionKeyIssue, type JadvQuestion } from "../scripts/jee-adv/lib";
import type { UceedKey } from "../scripts/uceed/lib";

describe("JEE Advanced layouts, as each paper's instructions print them", () => {
  it("gives every paper 180 marks in 3 hours", () => {
    for (const paper of Object.keys(JEE_ADV_LAYOUTS)) {
      const bp = jeeAdvPaper(paper);
      expect(totalMarks(bp), paper).toBe(180);
      expect(bp.durationSecs, paper).toBe(180 * 60);
    }
  });

  it("numbers each subject from Q1, section after section (2026 Paper 2: 4 + 5 + 5 + 4)", () => {
    const bp = jeeAdvPaper("2026-p2");
    expect(totalQuestions(bp)).toBe(54);
    const maths = bp.sections.filter((s) => s.subjects[0] === "Maths");
    expect(maths.map((s) => [s.questionNumbers, s.formats, s.marking])).toEqual([
      [{ from: 1, to: 4 }, ["mcq"], { correct: 3, wrong: -1 }],
      [{ from: 5, to: 9 }, ["msq"], { correct: 4, wrong: -1 }],
      [{ from: 10, to: 14 }, ["numeric"], { correct: 4, wrong: 0 }],
      [{ from: 15, to: 18 }, ["numeric"], { correct: 2, wrong: 0 }],
    ]);
    expect(maths[1].msqScheme).toBe("partial");
  });

  it("2023 Paper 1: three MSQ at -2, four MCQs, six integers at +4, four matching lists (17 a subject)", () => {
    const bp = jeeAdvPaper("2023-p1");
    expect(totalQuestions(bp)).toBe(51);
    const phys = bp.sections.filter((s) => s.subjects[0] === "Physics");
    expect(phys.map((s) => [s.questionNumbers, s.formats, s.marking])).toEqual([
      [{ from: 1, to: 3 }, ["msq"], { correct: 4, wrong: -2 }],
      [{ from: 4, to: 7 }, ["mcq"], { correct: 3, wrong: -1 }],
      [{ from: 8, to: 13 }, ["numeric"], { correct: 4, wrong: 0 }],
      [{ from: 14, to: 17 }, ["mcq"], { correct: 3, wrong: -1 }],
    ]);
    expect(jadvSitting("2023-p1")).toMatchObject({ organiser: "IIT Guwahati", pyqNote: "Paper 1 · IIT Guwahati" });
  });

  it("2024 Paper 1: four MCQs, three MSQ at -2, six integers at +4, four matching lists (17 a subject)", () => {
    const bp = jeeAdvPaper("2024-p1");
    expect(totalQuestions(bp)).toBe(51);
    const maths = bp.sections.filter((s) => s.subjects[0] === "Maths");
    expect(maths.map((s) => [s.questionNumbers, s.formats, s.marking])).toEqual([
      [{ from: 1, to: 4 }, ["mcq"], { correct: 3, wrong: -1 }],
      [{ from: 5, to: 7 }, ["msq"], { correct: 4, wrong: -2 }],
      [{ from: 8, to: 13 }, ["numeric"], { correct: 4, wrong: 0 }],
      [{ from: 14, to: 17 }, ["mcq"], { correct: 3, wrong: -1 }],
    ]);
    expect(jadvSitting("2024-p1")).toMatchObject({ organiser: "IIT Madras", pyqNote: "Paper 1 · IIT Madras" });
  });

  it("2024 Paper 2: four MCQs, three MSQ at -2, six integers at +4, four paragraph numericals at +3", () => {
    const bp = jeeAdvPaper("2024-p2");
    expect(totalQuestions(bp)).toBe(51);
    const phys = bp.sections.filter((s) => s.subjects[0] === "Physics");
    expect(phys.map((s) => [s.questionNumbers, s.formats, s.marking])).toEqual([
      [{ from: 1, to: 4 }, ["mcq"], { correct: 3, wrong: -1 }],
      [{ from: 5, to: 7 }, ["msq"], { correct: 4, wrong: -2 }],
      [{ from: 8, to: 13 }, ["numeric"], { correct: 4, wrong: 0 }],
      [{ from: 14, to: 17 }, ["numeric"], { correct: 3, wrong: 0 }],
    ]);
    expect(jadvSitting("2024-p2")).toMatchObject({ organiser: "IIT Madras", pyqNote: "Paper 2 · IIT Madras" });
  });

  it("2023 Paper 2: four MCQs, three MSQ at -2, six integers at +4, four paragraph numericals at +3", () => {
    const bp = jeeAdvPaper("2023-p2");
    expect(totalQuestions(bp)).toBe(51);
    const chem = bp.sections.filter((s) => s.subjects[0] === "Chemistry");
    expect(chem.map((s) => [s.questionNumbers, s.formats, s.marking])).toEqual([
      [{ from: 1, to: 4 }, ["mcq"], { correct: 3, wrong: -1 }],
      [{ from: 5, to: 7 }, ["msq"], { correct: 4, wrong: -2 }],
      [{ from: 8, to: 13 }, ["numeric"], { correct: 4, wrong: 0 }],
      [{ from: 14, to: 17 }, ["numeric"], { correct: 3, wrong: 0 }],
    ]);
    expect(jadvSitting("2023-p2")).toMatchObject({ organiser: "IIT Guwahati", pyqNote: "Paper 2 · IIT Guwahati" });
  });

  it("2022 Paper 2 marks its single-digit integers -1 when wrong, then six MSQ at -2 and four single-correct MCQs", () => {
    const bp = jeeAdvPaper("2022-p2");
    expect(totalQuestions(bp)).toBe(54);
    const chem = bp.sections.filter((s) => s.subjects[0] === "Chemistry");
    expect(chem.map((s) => [s.questionNumbers, s.formats, s.marking])).toEqual([
      [{ from: 1, to: 8 }, ["numeric"], { correct: 3, wrong: -1 }],
      [{ from: 9, to: 14 }, ["msq"], { correct: 4, wrong: -2 }],
      [{ from: 15, to: 18 }, ["mcq"], { correct: 3, wrong: -1 }],
    ]);
    expect(jadvSitting("2022-p2")).toMatchObject({ organiser: "IIT Bombay", pyqNote: "Paper 2 · IIT Bombay" });
  });

  it("2022 Paper 1 opens with eight numerical answers at +3 (no penalty), then six MSQ at -2 and four matching lists", () => {
    const bp = jeeAdvPaper("2022-p1");
    expect(totalQuestions(bp)).toBe(54);
    const maths = bp.sections.filter((s) => s.subjects[0] === "Maths");
    expect(maths.map((s) => [s.questionNumbers, s.formats, s.marking])).toEqual([
      [{ from: 1, to: 8 }, ["numeric"], { correct: 3, wrong: 0 }],
      [{ from: 9, to: 14 }, ["msq"], { correct: 4, wrong: -2 }],
      [{ from: 15, to: 18 }, ["mcq"], { correct: 3, wrong: -1 }],
    ]);
    expect(jadvSitting("2022-p1")).toMatchObject({ organiser: "IIT Bombay", pyqNote: "Paper 1 · IIT Bombay" });
  });

  it("places a row by subject, printed number and format", () => {
    const bp = jeeAdvPaper("2026-p1");
    expect(assignSection(bp, "Physics", null, "msq", 6)).toBe("physics-2");
    expect(assignSection(bp, "Physics", null, "mcq", 14)).toBe("physics-4");
    expect(assignSection(bp, "Physics", null, "mcq", 6)).toBeNull();
  });

  it("names the subject, printed number and slot of a paper-wide number (subjects in printed order)", () => {
    expect(jeeAdvSlot("2026-p1", 12)).toEqual({ subject: "Maths", printed: 12, kind: "numeric", correct: 4, wrong: 0 });
    expect(jeeAdvSlot("2026-p1", 29)).toEqual({ subject: "Physics", printed: 13, kind: "match", correct: 4, wrong: -1 });
    expect(jeeAdvSlot("2026-p1", 48)).toMatchObject({ subject: "Chemistry", printed: 16 });
    expect(jeeAdvSlot("2026-p1", 49)).toBeNull();
  });
});

describe("parseAnswerCell: the final key as printed", () => {
  it("reads a question the key gives marks to all as cancelled, with the reason", () => {
    const note = "The official final key gives full marks to every candidate for this question.";
    expect(parseAnswerCell("mcq", "MARKS TO ALL")).toEqual({ type: "MCQ", cancelled: note });
    expect(parseAnswerCell("msq", "Marks to all")).toEqual({ type: "MSQ", cancelled: note });
  });
  it("reads single letters, two accepted letters, and option sets", () => {
    expect(parseAnswerCell("mcq", "D")).toEqual({ type: "MCQ", value: "D" });
    expect(parseAnswerCell("mcq", "A or B")).toEqual({ type: "MCQ", value: "A", also: ["B"] });
    expect(parseAnswerCell("msq", "ACD")).toEqual({ type: "MSQ", sets: [["A", "C", "D"]] });
    expect(parseAnswerCell("msq", "A, C")).toEqual({ type: "MSQ", sets: [["A", "C"]] });
    expect(parseAnswerCell("msq", "BD or D")).toEqual({ type: "MSQ", sets: [["B", "D"], ["D"]] });
    expect(parseAnswerCell("msq", "D")).toEqual({ type: "MSQ", sets: [["D"]] });
  });

  it("reads numeric values and ranges, bracketed or not, TO or to", () => {
    expect(parseAnswerCell("numeric", "[2520]")).toEqual({ type: "NAT", value: 2520 });
    expect(parseAnswerCell("numeric", "105")).toEqual({ type: "NAT", value: 105 });
    expect(parseAnswerCell("numeric", "[3.9 TO 4.1]")).toEqual({ type: "NAT", range: [3.9, 4.1] });
    expect(parseAnswerCell("numeric", "[-7.2 to -7]")).toEqual({ type: "NAT", range: [-7.2, -7] });
    expect(parseAnswerCell("numeric", "0.5 OR 0.75")).toEqual({ type: "NAT", value: 0.5, also: [0.75] });
  });

  it("keeps the first of two ranges and the cell as printed, so the row gets a notice", () => {
    expect(parseAnswerCell("numeric", "[75 to 79] OR [94 to 95]")).toEqual({
      type: "NAT",
      range: [75, 79],
      printed: "[75 to 79] OR [94 to 95]",
    });
  });

  it("refuses a cell it cannot read", () => {
    expect(() => parseAnswerCell("mcq", "E")).toThrow();
    expect(() => parseAnswerCell("msq", "AE")).toThrow();
    expect(() => parseAnswerCell("numeric", "about 4")).toThrow();
    expect(() => parseAnswerCell("numeric", "[5 to 3]")).toThrow();
  });
});

describe("jadvSitting", () => {
  it("reads a paper id into its year, paper and credit line", () => {
    expect(jadvSitting("2026-p2")).toMatchObject({
      year: 2026,
      paperNo: 2,
      pyqNote: "Paper 2 · IIT Roorkee",
      sourceFile: "JEE Advanced 2026 Paper 2 (IIT Roorkee)",
      mockSlug: "jee-advanced-2026-paper-2",
      mockTitle: "JEE Advanced 2026 Paper 2",
    });
    expect(() => jadvSitting("2026-p3")).toThrow();
    expect(() => jadvSitting("2019-p1")).toThrow();
  });
});

describe("planJadvPaper", () => {
  const q = (n: number, over: Partial<JadvQuestion> = {}): JadvQuestion => ({
    n,
    type: "MCQ",
    text: `Question ${n}`,
    options: ["A", "B", "C", "D"].map((label) => ({ label, text: `${label}${n}` })),
    figure: false,
    subject: "Maths",
    chapter: CATALOG.Maths[0],
    subtopic: "Something",
    difficulty: "Moderate",
    solution: "Because.",
    ...over,
  });
  const key = (answers: UceedKey["answers"]): UceedKey => ({ year: 2026, answers });

  it("plans a row whose type matches the printed slot", () => {
    const plan = planJadvPaper("2026-p1", { year: 2026, questions: [q(1)] }, key([{ n: 1, type: "MCQ", value: "D" }]), { complete: false });
    expect(plan.issues).toEqual([]);
    expect(plan.rows).toHaveLength(1);
  });

  it("refuses a type the slot does not take, a chapter outside the catalog, and a subject out of order", () => {
    const plan = planJadvPaper(
      "2026-p1",
      {
        year: 2026,
        questions: [
          q(5),
          q(2, { chapter: "Calculus" }),
          q(3, { subject: "Physics", chapter: CATALOG.Physics[0] }),
        ],
      },
      key([
        { n: 5, type: "MCQ", value: "A" },
        { n: 2, type: "MCQ", value: "A" },
        { n: 3, type: "MCQ", value: "A" },
      ]),
      { complete: false },
    );
    expect(plan.issues).toEqual([
      "Q5 (Maths Q5): the paper prints msq there, the transcription says MCQ",
      'Q2 (Maths Q2): chapter "Calculus" is not a JEE Mains Maths chapter',
      "Q3 (Maths Q3): subject is Physics, the paper prints Maths there",
    ]);
    expect(plan.rows).toEqual([]);
  });

  it("asks for every slot of the paper when complete", () => {
    const plan = planJadvPaper("2026-p1", { year: 2026, questions: [q(1)] }, key([{ n: 1, type: "MCQ", value: "D" }]));
    expect(plan.issues).toContain("the paper has 48 questions, the transcription 1");
  });
});

describe("solutionKeyIssue: the solution's stated answer against the key", () => {
  // The key cells are read in text-stream order, which can swap two answers on a page (2025 P2
  // Chemistry Q13/Q14 came out swapped). A solution derived blind catches it, if compared.
  const sol = (a: string) => `Working.\n\n**Answer: ${a}**`;
  it("accepts a matching MCQ, MSQ set and a numerical value inside the range", () => {
    expect(solutionKeyIssue(sol("(C)"), { n: 1, type: "MCQ", value: "C" })).toBeNull();
    expect(solutionKeyIssue(sol("(A), (C)"), { n: 2, type: "MSQ", sets: [["A", "C"]] })).toBeNull();
    expect(solutionKeyIssue(sol("2.49"), { n: 3, type: "NAT", range: [2.4, 2.55] })).toBeNull();
    expect(solutionKeyIssue(sol("-2"), { n: 4, type: "NAT", value: -2 })).toBeNull();
  });
  it("names a disagreement", () => {
    expect(solutionKeyIssue(sol("2.49"), { n: 45, type: "NAT", range: [105.4, 105.6] })).toMatch(/2\.49/);
    expect(solutionKeyIssue(sol("(A), (B)"), { n: 5, type: "MSQ", sets: [["A", "B", "C"]] })).not.toBeNull();
    expect(solutionKeyIssue(sol("(B)"), { n: 1, type: "MCQ", value: "C" })).not.toBeNull();
  });
  it("needs an Answer line unless the question is cancelled", () => {
    expect(solutionKeyIssue("No answer here.", { n: 1, type: "MCQ", value: "C" })).toMatch(/no/i);
    expect(solutionKeyIssue("No option is right.", { n: 1, type: "MCQ", cancelled: "x" })).toBeNull();
  });
  it("accepts any answer the key also accepts", () => {
    expect(solutionKeyIssue(sol("0.75"), { n: 1, type: "NAT", range: [0.5, 0.5], also: [0.75] })).toBeNull();
    expect(solutionKeyIssue(sol("(D)"), { n: 1, type: "MCQ", value: "B", also: ["D"] })).toBeNull();
  });
});
