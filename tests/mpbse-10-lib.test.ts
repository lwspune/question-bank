import { describe, it, expect } from "vitest";
import {
  sourceFileFor,
  pyqNoteFor,
  paperIssues,
  buildRows,
  tickDisputes,
  mpManifest,
  type MpPaper,
  type MpQuestion,
} from "../scripts/mpbse-10/lib";
import { PAPERS, PAPER_RULES, expectMcqFor } from "../scripts/mpbse-10/config";

const catalog = new Map<string, string[]>([
  ["Electricity", ["Ohm's Law", "Resistors in Series and Parallel"]],
  ["Light — Reflection and Refraction", ["Reflection of Light"]],
]);

const mcq = (over: Partial<MpQuestion> = {}): MpQuestion => ({
  ref: "Q1i",
  questionNumber: "1(i)",
  section: "",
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

const written = (over: Partial<MpQuestion> = {}): MpQuestion => ({
  ref: "Q14",
  questionNumber: "14",
  section: "",
  marks: 3,
  format: "subjective",
  chapter: "Light — Reflection and Refraction",
  subtopic: "Reflection of Light",
  difficulty: "EASY",
  stem: "State the laws of reflection of light.",
  solution: "The angle of incidence equals the angle of reflection, and the incident ray, the normal and the reflected ray lie in one plane.",
  ...over,
});

const paper = (questions: MpQuestion[], over: Partial<MpPaper> = {}): MpPaper => ({
  paper: "261028-A",
  year: 2026,
  subject: "science",
  questions,
  ...over,
});

describe("config", () => {
  it("lists the twelve papers by year, paper code and set, with their source file and month", () => {
    expect(Object.keys(PAPERS).sort()).toEqual([
      "2023-J509-A",
      "2023-J510-A",
      "2023-J511-A",
      "2024-T0659-C",
      "2024-T0660-A",
      "2024-T0661-C",
      "2025-102513-A",
      "2025-102515-A",
      "2025-102516-A",
      "2026-260744-A",
      "2026-261028-A",
      "2026-261116-A",
    ]);
    expect(PAPERS["2026-261028-A"]).toEqual({ subject: "science", file: "2026_Science_261028_SetA.pdf", month: "February" });
    expect(PAPERS["2026-261116-A"].month).toBe("March");
  });

  it("prints 75 marks in 3 hours for every subject", () => {
    expect(PAPER_RULES.maths).toEqual({ maxMarks: 75, minutes: 180 });
    expect(PAPER_RULES.science).toEqual({ maxMarks: 75, minutes: 180 });
    expect(PAPER_RULES.social).toEqual({ maxMarks: 75, minutes: 180 });
  });

  it("expects a printed MCQ count for every paper", () => {
    for (const id of Object.keys(PAPERS)) {
      const year = Number(id.slice(0, 4));
      expect(expectMcqFor(year, PAPERS[id].subject), id).toBeGreaterThan(0);
    }
  });
});

describe("source file and note", () => {
  it("names the paper by year, paper code and set; the note is the set", () => {
    const p = paper([]);
    expect(sourceFileFor(p)).toBe("mpbse-10-pyq-2026-261028-A");
    expect(pyqNoteFor(p)).toBe("Set A");
  });
});

describe("paperIssues", () => {
  it("passes a clean solved paper", () => {
    expect(paperIssues(paper([mcq(), written()]), catalog)).toEqual([]);
  });

  it("wants no section (the paper prints none) and MCQs only in Q1", () => {
    expect(paperIssues(paper([mcq({ section: "A" })]), catalog)).toContain('Q1i: section "A" (the paper prints none)');
    expect(paperIssues(paper([mcq({ ref: "Q2i", questionNumber: "2(i)" })]), catalog)).toContain("Q2i: an MCQ outside Q1");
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

describe("buildRows + mpManifest", () => {
  it("hashes MCQs and written rows and refuses an unanswered MCQ", () => {
    const rows = buildRows(paper([mcq(), written()]));
    expect(rows.map((r) => r.questionFormat)).toEqual(["mcq", "subjective"]);
    expect(rows[0].options.find((o) => o.isCorrect)?.label).toBe("C");
    expect(() => buildRows(paper([mcq({ answer: undefined })]))).toThrow("Q1i: mcq has no answer");
  });

  it("counts an OR alternative zero and refuses a paper that misses its printed maximum", () => {
    // 30 x 1 (Q1-Q30 objective parts) + 15 x 2 + 5 x 3 = 75; each whole question with an OR
    const qs: MpQuestion[] = [];
    for (let i = 1; i <= 30; i++) qs.push(written({ ref: `Q${i}`, questionNumber: String(i), marks: 1 }));
    for (let i = 31; i <= 50; i++) {
      const marks = i <= 45 ? 2 : 3;
      qs.push(written({ ref: `Q${i}`, questionNumber: String(i), marks }));
      qs.push(written({ ref: `Q${i}OR`, questionNumber: `${i} (OR)`, marks, alternativeTo: `Q${i}` }));
    }
    const full = paper(qs);
    const r = mpManifest(full);
    if (!r.ok) throw new Error(r.reason);
    expect(r.manifest.totalMarks).toBe(75);
    expect(r.manifest.durationMinutes).toBe(180);
    expect(r.manifest.slug).toBe("2026-261028-a");
    expect(r.manifest.title).toBe("MP Board Class 10 Science 2026 (261028 Set A)");
    expect(mpManifest(paper(full.questions.slice(1))).ok).toBe(false);
  });
});
