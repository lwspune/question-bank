import { describe, it, expect } from "vitest";
import {
  sourceFileFor,
  pyqNoteFor,
  paperIssues,
  buildRows,
  tickDisputes,
  rbseManifest,
  type RbsePaper,
  type RbseQuestion,
} from "../scripts/rbse-10/lib";
import { PAPERS, PAPER_RULES, expectMcqFor } from "../scripts/rbse-10/config";

const catalog = new Map<string, string[]>([
  ["Electricity", ["Ohm's Law", "Resistors in Series and Parallel"]],
  ["Light — Reflection and Refraction", ["Reflection of Light"]],
]);

const mcq = (over: Partial<RbseQuestion> = {}): RbseQuestion => ({
  ref: "Q1i",
  questionNumber: "1(i)",
  section: "A",
  marks: 1,
  format: "mcq",
  chapter: "Electricity",
  subtopic: "Ohm's Law",
  difficulty: "EASY",
  stem: "Which device measures the current in a circuit?",
  options: [
    { label: "A", text: "Voltmeter" },
    { label: "B", text: "Key" },
    { label: "C", text: "Ammeter" },
    { label: "D", text: "Cell" },
  ],
  answer: "C",
  solution: "An ammeter, connected in series, measures the current.",
  ...over,
});

const written = (over: Partial<RbseQuestion> = {}): RbseQuestion => ({
  ref: "Q14",
  questionNumber: "14",
  section: "C",
  marks: 3,
  format: "subjective",
  chapter: "Light — Reflection and Refraction",
  subtopic: "Reflection of Light",
  difficulty: "EASY",
  stem: "State the laws of reflection of light.",
  solution: "The angle of incidence equals the angle of reflection, and the incident ray, the normal and the reflected ray lie in one plane.",
  ...over,
});

const paper = (questions: RbseQuestion[], over: Partial<RbsePaper> = {}): RbsePaper => ({
  paper: "S07",
  year: 2026,
  subject: "science",
  questions,
  ...over,
});

describe("config", () => {
  it("lists the twelve papers by year and paper code, with their source file", () => {
    expect(Object.keys(PAPERS).sort()).toEqual([
      "2023-S07",
      "2023-S08",
      "2023-S09",
      "2024-S07",
      "2024-S08",
      "2024-S09",
      "2025-S07",
      "2025-S08",
      "2025-S09",
      "2026-S07",
      "2026-S08",
      "2026-S09",
    ]);
    expect(PAPERS["2026-S07"]).toEqual({ subject: "science", file: "2026_Science_S07.pdf" });
  });

  it("prints 80 marks in 3 hours 15 minutes for every subject", () => {
    expect(PAPER_RULES.maths).toEqual({ maxMarks: 80, minutes: 195 });
    expect(PAPER_RULES.science).toEqual({ maxMarks: 80, minutes: 195 });
    expect(PAPER_RULES.social).toEqual({ maxMarks: 80, minutes: 195 });
  });

  it("expects the printed MCQ count of each paper", () => {
    expect(expectMcqFor(2026, "science")).toBe(18);
    expect(expectMcqFor(2024, "maths")).toBe(15);
    expect(expectMcqFor(2023, "social")).toBe(12);
  });
});

describe("source file and note", () => {
  it("names the paper by year and printed paper code", () => {
    const p = paper([]);
    expect(sourceFileFor(p)).toBe("rbse-10-pyq-2026-S07");
    expect(pyqNoteFor(p)).toBe("S-07");
  });
});

describe("paperIssues", () => {
  it("passes a clean solved paper", () => {
    expect(paperIssues(paper([mcq(), written()]), catalog)).toEqual([]);
  });

  it("wants the printed section, A to D, in order, with MCQs only in Section A", () => {
    expect(paperIssues(paper([mcq({ section: "" })]), catalog)).toContain('Q1i: section "" (want the printed SECTION, A-D)');
    expect(paperIssues(paper([written({ section: "C" }), written({ ref: "Q15", questionNumber: "15", section: "B" })]), catalog)).toContain(
      "Q15: section B after section C"
    );
    expect(paperIssues(paper([mcq({ section: "B" })]), catalog)).toContain("Q1i: an MCQ outside Section A");
  });

  it("allows half marks", () => {
    expect(paperIssues(paper([mcq({ marks: 0.5 })]), catalog)).toEqual([]);
  });

  it("wants refs Q<n>, Q<n><part> or Q<n>OR, matching the printed number", () => {
    expect(paperIssues(paper([mcq({ ref: "A1" })]), catalog)).toContain("A1: ref must be Q<n>, Q<n><part> or Q<n>OR");
    expect(paperIssues(paper([mcq({ questionNumber: "2(i)" })]), catalog)).toContain('Q1i: ref says 1(i) but questionNumber is "2(i)"');
  });

  it("accepts an OR after the question it replaces", () => {
    const or = written({ ref: "Q14OR", questionNumber: "14 (OR)", alternativeTo: "Q14" });
    expect(paperIssues(paper([written(), or]), catalog)).toEqual([]);
    expect(paperIssues(paper([or]), catalog)).toContain("Q14OR: OR names Q14, which is not before it");
  });

  it("refuses an unknown chapter or subtopic", () => {
    expect(paperIssues(paper([mcq({ chapter: "Optics" })]), catalog)).toContain('Q1i: chapter "Optics" is not in the catalog');
    expect(paperIssues(paper([mcq({ subtopic: "Coulomb" })]), catalog)).toContain('Q1i: subtopic "Coulomb" is not under Electricity');
  });

  it("lets an MCQ with two right options keep its answer and carry grace, and needs grace without an answer", () => {
    expect(paperIssues(paper([mcq({ grace: "Two printed options are right." })]), catalog)).toEqual([]);
    expect(paperIssues(paper([mcq({ answer: undefined, noCorrectOption: true })]), catalog)).toContain("Q1i: noCorrectOption without a grace reason");
    expect(paperIssues(paper([mcq({ answer: undefined })]), catalog)).toContain("Q1i: mcq has no answer");
  });

  it("wants a figure to name its page and a region inside the page", () => {
    expect(paperIssues(paper([written({ figure: { page: 4, region: [0.1, 0.2, 0.6, 0.5] } })]), catalog)).toEqual([]);
    expect(paperIssues(paper([written({ figure: { page: 0, region: [0.1, 0.2, 0.6, 0.5] } })]), catalog)).toContain("Q14: figure page 0");
    expect(paperIssues(paper([written({ figure: { page: 4, region: [0.6, 0.2, 0.1, 0.5] } })]), catalog)).toContain(
      "Q14: figure region must be [left, top, right, bottom] fractions, left < right, top < bottom"
    );
  });

  it("refuses Hindi, a literal \\n and a missing solution", () => {
    expect(paperIssues(paper([written({ stem: "विद्युत धारा" })]), catalog)).toContain("Q14: stem carries Hindi (English only)");
    expect(paperIssues(paper([written({ stem: "line one\\nline two" })]), catalog)).toContain("Q14: stem has a literal \\n");
    expect(paperIssues(paper([written({ solution: undefined })]), catalog)).toContain("Q14: no solution");
  });

  it("holds the paper to its expected MCQ count", () => {
    expect(paperIssues(paper([mcq()]), catalog, { expectMcq: 18 })).toContain("paper: 1 MCQ(s), expected 18");
  });
});

describe("tickDisputes", () => {
  it("names every MCQ where a pen tick or the blind pass differs from the stored answer and nothing settles it", () => {
    const p = paper([mcq(), mcq({ ref: "Q1ii", questionNumber: "1(ii)", answer: "A" })]);
    expect(tickDisputes(p, { answers: { Q1i: "C", Q1ii: "A" }, ticks: { Q1i: "C", Q1ii: "B" } }, {})).toEqual(["Q1ii (stored A, blind A, tick B)"]);
    expect(tickDisputes(p, { answers: { Q1i: "C", Q1ii: "A" }, ticks: { Q1ii: "B" } }, { Q1ii: { answer: "A", note: "the tick is wrong" } })).toEqual([]);
  });
});

describe("buildRows + rbseManifest", () => {
  it("hashes MCQs and written rows and refuses an unanswered MCQ", () => {
    const rows = buildRows(paper([mcq(), written()]));
    expect(rows.map((r) => r.questionFormat)).toEqual(["mcq", "subjective"]);
    expect(rows[0].options.find((o) => o.isCorrect)?.label).toBe("C");
    expect(() => buildRows(paper([mcq({ answer: undefined })]))).toThrow("Q1i: mcq has no answer");
  });

  it("counts an OR alternative zero and refuses a paper that misses its printed maximum", () => {
    // 30 x 1 (A) + 12 x 2 (B) + 4 x 3 (C) + 3 x 4 (D) = 78, plus one more 2-marker = 80
    const qs: RbseQuestion[] = [];
    for (let i = 1; i <= 30; i++) qs.push(written({ ref: `Q${i}`, questionNumber: String(i), section: "A", marks: 1 }));
    for (let i = 31; i <= 43; i++) qs.push(written({ ref: `Q${i}`, questionNumber: String(i), section: "B", marks: 2 }));
    for (let i = 44; i <= 47; i++) {
      qs.push(written({ ref: `Q${i}`, questionNumber: String(i), section: "C", marks: 3 }));
      qs.push(written({ ref: `Q${i}OR`, questionNumber: `${i} (OR)`, section: "C", marks: 3, alternativeTo: `Q${i}` }));
    }
    for (let i = 48; i <= 50; i++) qs.push(written({ ref: `Q${i}`, questionNumber: String(i), section: "D", marks: 4 }));
    const full = paper(qs);
    const r = rbseManifest(full);
    if (!r.ok) throw new Error(r.reason);
    expect(r.manifest.totalMarks).toBe(80);
    expect(r.manifest.durationMinutes).toBe(195);
    expect(r.manifest.slug).toBe("2026-s07");
    expect(rbseManifest(paper(full.questions.slice(1))).ok).toBe(false);
  });
});
