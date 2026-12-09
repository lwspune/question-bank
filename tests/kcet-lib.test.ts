import { describe, expect, it } from "vitest";
import { kcetPaper, totalMarks } from "@/lib/mocks/blueprints";
import { keaCell, kcetSitting, planKcetPaper } from "../scripts/kcet/lib";
import { deriveKcetSittings } from "../scripts/mocks/kcetSittings";
import type { UceedKey, UceedPaper, UceedQuestion } from "../scripts/uceed/lib";

const q = (n: number, over: Partial<UceedQuestion> = {}): UceedQuestion => ({
  n,
  type: "MCQ",
  text: `Question ${n}`,
  options: ["A", "B", "C", "D"].map((label) => ({ label, text: `${label}${n}` })),
  figure: false,
  subject: "Mathematics",
  chapter: "Matrices",
  subtopic: "Matrix Algebra",
  difficulty: "Easy",
  solution: "Because.\n\n**Answer: (A)**",
  ...over,
});
const paper = (qs: UceedQuestion[]): UceedPaper => ({ year: 2022, questions: qs });
const key = (n: number): UceedKey => ({ year: 2022, answers: Array.from({ length: n }, (_, i) => ({ n: i + 1, type: "MCQ" as const, value: "A" })) });

describe("kcetSitting", () => {
  it("names a subject paper by year, subject and KEA's version", () => {
    expect(kcetSitting("2022-mathematics")).toEqual({
      paper: "2022-mathematics",
      year: 2022,
      subject: "Mathematics",
      version: "A3",
      pyqNote: "Version A3",
      sourceFile: "KCET 2022 Mathematics (version A3)",
      mockSlug: "kcet-2022-mathematics",
      mockTitle: "KCET 2022 Mathematics",
    });
  });

  it("a paper that follows no KEA version carries no version", () => {
    const s = kcetSitting("2026-physics");
    expect([s.version, s.pyqNote, s.sourceFile, s.mockSlug]).toEqual([null, null, "KCET 2026 Physics", "kcet-2026-physics"]);
  });

  it("refuses an unknown subject or a year without a version", () => {
    expect(() => kcetSitting("2022-biology")).toThrow(/unknown KCET paper/);
    expect(() => kcetSitting("1999-physics")).toThrow(/unknown KCET paper/);
  });
});

describe("keaCell", () => {
  it("reads KEA's option numbers 1-4 as A-D", () => {
    expect(keaCell("3")).toEqual({ type: "MCQ", value: "C" });
    expect(keaCell(" 1 ")).toEqual({ type: "MCQ", value: "A" });
  });

  it("keeps the first of two accepted options, the rest as also", () => {
    expect(keaCell("23")).toEqual({ type: "MCQ", value: "B", also: ["C"], printed: "23" });
    expect(keaCell("2 or 3")).toEqual({ type: "MCQ", value: "B", also: ["C"], printed: "2 or 3" });
  });

  it("marks grace (G, GRACE, 1234) and a question left out of the marks (EX, 7) as such", () => {
    expect(keaCell("G")).toEqual({ grace: "all" });
    expect(keaCell("GRACE")).toEqual({ grace: "all" });
    expect(keaCell("1234")).toEqual({ grace: "all" });
    expect(keaCell("EX")).toEqual({ grace: "excluded" });
    expect(keaCell("7")).toEqual({ grace: "excluded" });
  });

  it("refuses anything else", () => {
    expect(() => keaCell("5")).toThrow();
    expect(() => keaCell("")).toThrow();
    expect(() => keaCell("AB")).toThrow();
  });
});

describe("planKcetPaper", () => {
  const sixty = Array.from({ length: 60 }, (_, i) => q(i + 1));

  it("plans a whole 60-question paper", () => {
    const plan = planKcetPaper("2022-mathematics", paper(sixty), key(60));
    expect(plan.issues).toEqual([]);
    expect(plan.rows).toHaveLength(60);
    expect(plan.rows[0].subject).toBe("Mathematics");
  });

  it("refuses a chapter outside JEE Mains' list for the subject", () => {
    const qs = sixty.map((x) => (x.n === 5 ? { ...x, chapter: "Electrostatics" } : x));
    const plan = planKcetPaper("2022-mathematics", paper(qs), key(60));
    expect(plan.issues.join("\n")).toMatch(/Q5: chapter "Electrostatics" is not a KCET Mathematics chapter/);
    expect(plan.rows.find((r) => r.n === 5)).toBeUndefined();
  });

  it("a question KEA graced or left out keeps the worked answer and opens with a notice", () => {
    const k = key(60);
    k.answers[2] = { n: 3, type: "MCQ", value: "A", printed: "G" };
    k.answers[3] = { n: 4, type: "MCQ", value: "A", printed: "EX" };
    const plan = planKcetPaper("2022-mathematics", paper(sixty), k);
    expect(plan.issues).toEqual([]);
    expect(plan.rows.find((r) => r.n === 3)?.notice).toBe("KEA's final key gives every candidate the mark for this question.");
    expect(plan.rows.find((r) => r.n === 4)?.notice).toBe("KEA left this question out of the marks, as outside the syllabus.");
    expect(plan.rows.find((r) => r.n === 5)?.notice).toBeUndefined();
  });

  it("refuses the wrong subject, a number past 60 and a short paper", () => {
    const wrong = sixty.map((x) => (x.n === 7 ? { ...x, subject: "Physics" } : x));
    expect(planKcetPaper("2022-mathematics", paper(wrong), key(60)).issues.join("\n")).toMatch(/Q7: subject is Physics/);
    const extra = [...sixty, q(61)];
    expect(planKcetPaper("2022-mathematics", paper(extra), key(61)).issues.join("\n")).toMatch(/Q61: the paper has no question 61/);
    expect(planKcetPaper("2022-mathematics", paper(sixty.slice(0, 59)), key(59)).issues.join("\n")).toMatch(/60 questions, the transcription 59/);
  });
});

describe("KCET mocks", () => {
  it("one mock per subject paper, newest first, Physics then Chemistry then Mathematics", () => {
    expect(deriveKcetSittings(["2022-mathematics", "2022-physics", "2023-chemistry"])).toEqual([
      { key: "2023-chemistry", subject: "chemistry", year: 2023, sourceFile: "KCET 2023 Chemistry (version B2)", slug: "kcet-2023-chemistry", title: "KCET 2023 Chemistry" },
      { key: "2022-physics", subject: "physics", year: 2022, sourceFile: "KCET 2022 Physics (version D2)", slug: "kcet-2022-physics", title: "KCET 2022 Physics" },
      { key: "2022-mathematics", subject: "mathematics", year: 2022, sourceFile: "KCET 2022 Mathematics (version A3)", slug: "kcet-2022-mathematics", title: "KCET 2022 Mathematics" },
    ]);
  });

  it("each subject paper is 60 marks in 80 minutes, no penalty", () => {
    for (const s of ["physics", "chemistry", "mathematics"] as const) {
      const bp = kcetPaper(s);
      expect(totalMarks(bp), s).toBe(60);
      expect(bp.durationSecs).toBe(80 * 60);
      expect(bp.marking).toEqual({ correct: 1, wrong: 0 });
      expect(bp.examName).toBe("KCET");
    }
  });
});
