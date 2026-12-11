import { describe, expect, it } from "vitest";
import { keamSitting, planKeamPaper, sectionsOf, subjectOf, keamPayload, type KeamQuestion } from "../scripts/keam/lib";

const q = (n: number, over: Partial<KeamQuestion> = {}): KeamQuestion => ({
  n,
  type: "MCQ",
  text: `Question ${n}`,
  options: ["A", "B", "C", "D", "E"].map((label) => ({ label, text: `${label}${n}` })),
  figure: false,
  subject: "Mathematics",
  chapter: "Matrices",
  subtopic: "Matrix Algebra",
  difficulty: "Easy",
  solution: "Because.\n\n**Answer: (A)**",
  answer: "A",
  ...over,
});

/** A whole 2025 engineering paper (Mathematics 1-75, Physics 76-120, Chemistry 121-150), every answer A. */
const engg2025 = (over: Record<number, Partial<KeamQuestion>> = {}) =>
  Array.from({ length: 150 }, (_, i) => {
    const n = i + 1;
    const subject = n <= 75 ? "Mathematics" : n <= 120 ? "Physics" : "Chemistry";
    const chapter = subject === "Mathematics" ? "Matrices" : subject === "Physics" ? "Laws of Motion" : "Chemical Kinetics";
    return q(n, { subject, chapter, ...over[n] });
  });
const keyAll = (len: number, over: Record<number, string> = {}) =>
  Object.fromEntries(Array.from({ length: len }, (_, i) => [String(i + 1), over[i + 1] ?? "A"]));

describe("keamSitting", () => {
  it("names an engineering shift by year and shift", () => {
    expect(keamSitting("2025-e1")).toEqual({
      paper: "2025-e1",
      year: 2025,
      stream: "engineering",
      shift: 1,
      examName: "KEAM Engineering",
      total: 150,
      sourceFile: "KEAM 2025 Engineering Shift 1",
      pyqNote: "Shift 1, 23 Apr 2025",
      pyqMonth: "April",
      mockSlug: "keam-engineering-2025-s1",
      mockTitle: "KEAM 2025 Engineering, Shift 1",
    });
  });

  it("names a B.Pharm shift under KEAM Pharmacy, 75 questions", () => {
    const s = keamSitting("2024-p1");
    expect([s.examName, s.total, s.sourceFile, s.pyqNote, s.mockSlug]).toEqual([
      "KEAM Pharmacy",
      75,
      "KEAM 2024 Pharmacy Shift 1",
      "Shift 1, 10 Jun 2024",
      "keam-pharmacy-2024-s1",
    ]);
  });

  it("refuses a paper it does not hold", () => {
    expect(() => keamSitting("2023-e1")).toThrow(/unknown KEAM paper/);
  });
});

describe("sections", () => {
  it("2024 engineering prints Physics, Chemistry, Mathematics; 2025 Mathematics first", () => {
    expect(sectionsOf("2024-e1").map((s) => `${s.subject} ${s.to}`)).toEqual(["Physics 45", "Chemistry 75", "Mathematics 150"]);
    expect(sectionsOf("2025-e3").map((s) => `${s.subject} ${s.to}`)).toEqual(["Mathematics 75", "Physics 120", "Chemistry 150"]);
    expect(subjectOf("2025-e1", 76)).toBe("Physics");
    expect(subjectOf("2025-e1", 121)).toBe("Chemistry");
  });
});

describe("planKeamPaper", () => {
  it("plans a clean paper with no issues", () => {
    const plan = planKeamPaper("2025-e1", engg2025(), keyAll(150));
    expect(plan.issues).toEqual([]);
    expect(plan.rows).toHaveLength(150);
    expect(plan.graced).toEqual([]);
  });

  it("refuses a question in the wrong section, a chapter outside the catalog, four options or a missing question", () => {
    const qs = engg2025({ 3: { subject: "Physics" }, 4: { chapter: "Astrology" } }).filter((x) => x.n !== 150);
    qs[4] = { ...qs[4], options: qs[4].options.slice(0, 4) };
    const plan = planKeamPaper("2025-e1", qs, keyAll(150));
    expect(plan.issues).toEqual(
      expect.arrayContaining([
        expect.stringMatching(/^Q3: subject is Physics, the section is Mathematics/),
        expect.stringMatching(/^Q4: chapter "Astrology"/),
        expect.stringMatching(/^Q5: options must be A, B, C, D, E/),
        expect.stringMatching(/the paper has 150 questions, the transcription 149/),
      ]),
    );
  });

  it("refuses a solution that disagrees with CEE's key without an override", () => {
    const plan = planKeamPaper("2025-e1", engg2025(), keyAll(150, { 7: "C" }));
    expect(plan.issues).toEqual([expect.stringMatching(/^Q7: the solution says A, CEE Kerala's key says C/)]);
  });

  it("an override with a notice replaces the key and is grace", () => {
    const plan = planKeamPaper("2025-e1", engg2025({ 7: { keyOverride: "A", defect: "CEE Kerala's key marks (C); the working gives (A)." } }), keyAll(150, { 7: "C" }));
    expect(plan.issues).toEqual([]);
    const row = plan.rows.find((r) => r.n === 7)!;
    expect(row.answer).toBe("A");
    expect(row.solution.startsWith("**Note:** CEE Kerala's key marks (C)")).toBe(true);
    expect(plan.graced).toEqual([{ n: 7, reason: "CEE Kerala's key marks (C); the working gives (A)." }]);
  });

  it("an override without a notice is refused", () => {
    const plan = planKeamPaper("2025-e1", engg2025({ 7: { keyOverride: "A" } }), keyAll(150, { 7: "C" }));
    expect(plan.issues).toEqual([expect.stringMatching(/^Q7: keyOverride without a defect notice/)]);
  });

  it("a cancelled question is stored keyless with its notice and is grace", () => {
    const plan = planKeamPaper("2025-e1", engg2025(), keyAll(150, { 31: "X" }));
    const row = plan.rows.find((r) => r.n === 31)!;
    expect(row.answer).toBe("CANCELLED");
    expect(row.cancelledNote).toMatch(/CEE Kerala cancelled this question/);
    expect(plan.graced.map((g) => g.n)).toEqual([31]);
  });

  it("a defect notice on a keyed question opens the solution and is grace", () => {
    const plan = planKeamPaper("2025-e1", engg2025({ 9: { defect: "Option (A) misprints the sign." } }), keyAll(150));
    expect(plan.rows.find((r) => r.n === 9)!.solution).toBe("**Note:** Option (A) misprints the sign.\n\nBecause.\n\n**Answer: (A)**");
    expect(plan.graced).toEqual([{ n: 9, reason: "Option (A) misprints the sign." }]);
  });

  it("refuses a dash in a solution", () => {
    const plan = planKeamPaper("2025-e1", engg2025({ 2: { solution: "So — yes.\n\n**Answer: (A)**" } }), keyAll(150));
    expect(plan.issues).toEqual([expect.stringMatching(/^Q2: .*dash/)]);
  });
});

describe("keamPayload", () => {
  it("five options, one correct, figure options stored empty and the figure folded into the hash", () => {
    const plan = planKeamPaper("2025-e1", engg2025({ 1: { figure: true, options: ["A", "B", "C", "D", "E"].map((label) => ({ label, text: "[figure]" })) } }), keyAll(150));
    const row = plan.rows.find((r) => r.n === 1)!;
    const a = keamPayload(row, Buffer.from("one"));
    const b = keamPayload(row, Buffer.from("two"));
    expect(a.options.map((o) => [o.label, o.text, o.isCorrect])).toEqual([
      ["A", "", true],
      ["B", "", false],
      ["C", "", false],
      ["D", "", false],
      ["E", "", false],
    ]);
    expect(a.contentHash).not.toBe(b.contentHash);
    expect([a.subjectName, a.chapterName, a.difficulty, a.questionNumber]).toEqual(["Mathematics", "Matrices", "EASY", "1"]);
  });

  it("a cancelled row has no correct option and carries its note", () => {
    const plan = planKeamPaper("2025-e1", engg2025(), keyAll(150, { 31: "X" }));
    const p = keamPayload(plan.rows.find((r) => r.n === 31)!, null);
    expect(p.options.every((o) => !o.isCorrect)).toBe(true);
    expect(p.cancelledNote).toMatch(/cancelled/);
  });
});

describe("keamPaper section order", () => {
  it("prints Physics, Chemistry, Mathematics in 2024 and Mathematics first from 2025", async () => {
    const { keamPaper } = await import("../src/lib/mocks/blueprints");
    const keys = (y: number) => keamPaper("engineering", y).sections.map((s) => s.key);
    expect(keys(2024)).toEqual(["physics", "chemistry", "mathematics"]);
    expect(keamPaper("engineering", 2024).code).toBe("keam-engineering-2024");
    expect(keys(2025)).toEqual(["mathematics", "physics", "chemistry"]);
    expect(keamPaper("engineering", 2025).code).toBe("keam-engineering");
  });
});
