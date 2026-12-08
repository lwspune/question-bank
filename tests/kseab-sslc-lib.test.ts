import { describe, it, expect } from "vitest";
import {
  sourceFileFor,
  pyqNoteFor,
  paperIssues,
  buildRows,
  tickDisputes,
  kaManifest,
  type KaPaper,
  type KaQuestion,
} from "../scripts/kseab-sslc/lib";
import { PAPERS, PAPER_RULES, expectMcqFor } from "../scripts/kseab-sslc/config";

const catalog = new Map<string, string[]>([
  ["Electricity", ["Ohm's Law", "Resistors in Series and Parallel"]],
  ["Light — Reflection and Refraction", ["Reflection of Light"]],
]);

const mcq = (over: Partial<KaQuestion> = {}): KaQuestion => ({
  ref: "Q1",
  questionNumber: "1",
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

const written = (over: Partial<KaQuestion> = {}): KaQuestion => ({
  ref: "Q14",
  questionNumber: "14",
  section: "A",
  marks: 3,
  format: "subjective",
  chapter: "Light — Reflection and Refraction",
  subtopic: "Reflection of Light",
  difficulty: "EASY",
  stem: "State the laws of reflection of light.",
  solution: "The angle of incidence equals the angle of reflection, and the incident ray, the normal and the reflected ray lie in one plane.",
  ...over,
});

const paper = (questions: KaQuestion[], over: Partial<KaPaper> = {}): KaPaper => ({
  paper: "83E-A",
  year: 2026,
  subject: "science",
  questions,
  ...over,
});

describe("config", () => {
  it("lists the twelve papers by year, subject code and set, with their source file and month", () => {
    expect(Object.keys(PAPERS).sort()).toEqual([
      "2023-81E-A",
      "2023-83E-A",
      "2023-85E-A",
      "2024-81E-A",
      "2024-83E-A",
      "2024-85E-A",
      "2025-81E-A",
      "2025-83E-A",
      "2025-85E-A",
      "2026-81E-A",
      "2026-83E-A",
      "2026-85E-A",
    ]);
    expect(PAPERS["2026-83E-A"]).toEqual({ subject: "science", file: "2026_Science_83E_SetA.pdf", month: "March" });
    expect(PAPERS["2026-85E-A"].month).toBe("April");
  });

  it("prints 80 marks in 3 hours 15 minutes for every subject", () => {
    for (const k of ["maths", "science", "social"] as const) expect(PAPER_RULES[k]).toEqual({ maxMarks: 80, minutes: 195 });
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
    expect(sourceFileFor(p)).toBe("kseab-sslc-pyq-2026-83E-A");
    expect(pyqNoteFor(p)).toBe("Exam 1, Set A");
  });
});

describe("paperIssues", () => {
  it("passes a clean solved paper", () => {
    expect(paperIssues(paper([mcq(), written()]), catalog)).toEqual([]);
  });

  it("wants Part A, B or C in Science and a printed Roman numeral elsewhere", () => {
    expect(paperIssues(paper([mcq({ section: "" })]), catalog)).toContain('Q1: section "" (Science prints Part A, B or C)');
    expect(paperIssues(paper([mcq({ section: "D" })]), catalog)).toContain('Q1: section "D" (Science prints Part A, B or C)');
    const maths = (over: Partial<KaQuestion>) => paper([mcq(over)], { subject: "maths", paper: "81E-A" });
    expect(paperIssues(maths({ section: "III" }), catalog)).toEqual([]);
    expect(paperIssues(maths({ section: "A" }), catalog)).toContain('Q1: section "A" (want the printed Roman numeral, I to X)');
  });

  it("allows an MCQ at any question number", () => {
    expect(paperIssues(paper([mcq({ ref: "Q9", questionNumber: "9" })]), catalog)).toEqual([]);
  });

  it("allows half marks", () => {
    expect(paperIssues(paper([mcq({ marks: 0.5 })]), catalog)).toEqual([]);
  });

  it("wants refs Q<n>, Q<n><part> or Q<n>OR, matching the printed number", () => {
    expect(paperIssues(paper([mcq({ ref: "A1" })]), catalog)).toContain("A1: ref must be Q<n>, Q<n><part> or Q<n>OR");
    expect(paperIssues(paper([mcq({ questionNumber: "2" })]), catalog)).toContain('Q1: ref says 1 but questionNumber is "2"');
  });

  it("accepts an OR after the question it replaces", () => {
    const or = written({ ref: "Q14OR", questionNumber: "14 (OR)", alternativeTo: "Q14" });
    expect(paperIssues(paper([written(), or]), catalog)).toEqual([]);
    expect(paperIssues(paper([or]), catalog)).toContain("Q14OR: OR names Q14, which is not before it");
  });

  it("refuses an unknown chapter or subtopic", () => {
    expect(paperIssues(paper([mcq({ chapter: "Optics" })]), catalog)).toContain('Q1: chapter "Optics" is not in the catalog');
    expect(paperIssues(paper([mcq({ subtopic: "Coulomb" })]), catalog)).toContain('Q1: subtopic "Coulomb" is not under Electricity');
  });

  it("lets an MCQ with two right options keep its answer and carry grace, and needs grace without an answer", () => {
    expect(paperIssues(paper([mcq({ grace: "Two printed options are right." })]), catalog)).toEqual([]);
    expect(paperIssues(paper([mcq({ answer: undefined, noCorrectOption: true })]), catalog)).toContain("Q1: noCorrectOption without a grace reason");
    expect(paperIssues(paper([mcq({ answer: undefined })]), catalog)).toContain("Q1: mcq has no answer");
  });

  it("wants a figure to name its page and a region inside the page", () => {
    expect(paperIssues(paper([written({ figure: { page: 4, region: [0.1, 0.2, 0.6, 0.5] } })]), catalog)).toEqual([]);
    expect(paperIssues(paper([written({ figure: { page: 0, region: [0.1, 0.2, 0.6, 0.5] } })]), catalog)).toContain("Q14: figure page 0");
    expect(paperIssues(paper([written({ figure: { page: 4, region: [0.6, 0.2, 0.1, 0.5] } })]), catalog)).toContain(
      "Q14: figure region must be [left, top, right, bottom] fractions, left < right, top < bottom"
    );
  });

  it("refuses Kannada or Hindi, a literal \\n and a missing solution", () => {
    expect(paperIssues(paper([written({ stem: "ವಿದ್ಯುತ್ ಪ್ರವಾಹ" })]), catalog)).toContain("Q14: stem carries Kannada or Hindi (English only)");
    expect(paperIssues(paper([written({ stem: "विद्युत धारा" })]), catalog)).toContain("Q14: stem carries Kannada or Hindi (English only)");
    expect(paperIssues(paper([written({ stem: "line one\\nline two" })]), catalog)).toContain("Q14: stem has a literal \\n");
    expect(paperIssues(paper([written({ solution: undefined })]), catalog)).toContain("Q14: no solution");
  });

  it("holds the paper to its expected MCQ count", () => {
    expect(paperIssues(paper([mcq()]), catalog, { expectMcq: 18 })).toContain("paper: 1 MCQ(s), expected 18");
  });
});

describe("tickDisputes", () => {
  it("names every MCQ where a pen tick or the blind pass differs from the stored answer and nothing settles it", () => {
    const p = paper([mcq(), mcq({ ref: "Q2", questionNumber: "2", answer: "A" })]);
    expect(tickDisputes(p, { answers: { Q1: "C", Q2: "A" }, ticks: { Q1: "C", Q2: "B" } }, {})).toEqual(["Q2 (stored A, blind A, tick B)"]);
    expect(tickDisputes(p, { answers: { Q1: "C", Q2: "A" }, ticks: { Q2: "B" } }, { Q2: { answer: "A", note: "the tick is wrong" } })).toEqual([]);
  });
});

describe("buildRows + kaManifest", () => {
  it("hashes MCQs and written rows and refuses an unanswered MCQ", () => {
    const rows = buildRows(paper([mcq(), written()]));
    expect(rows.map((r) => r.questionFormat)).toEqual(["mcq", "subjective"]);
    expect(rows[0].options.find((o) => o.isCorrect)?.label).toBe("C");
    expect(() => buildRows(paper([mcq({ answer: undefined })]))).toThrow("Q1: mcq has no answer");
  });

  it("counts an OR alternative zero, names Science's parts, and refuses a paper that misses its printed maximum", () => {
    // Part A/B/C: 8 x 1 + 8 x 1 + 8 x 2 + 9 x 3 + 4 x 4 + 1 x 5 = 80, the 3-mark questions with an OR
    const marksOf = (i: number) => (i <= 16 ? 1 : i <= 24 ? 2 : i <= 33 ? 3 : i <= 37 ? 4 : 5);
    const qs: KaQuestion[] = [];
    for (let i = 1; i <= 38; i++) {
      const section = i <= 13 ? "A" : i <= 26 ? "B" : "C";
      qs.push(written({ ref: `Q${i}`, questionNumber: String(i), marks: marksOf(i), section }));
      if (marksOf(i) === 3) qs.push(written({ ref: `Q${i}OR`, questionNumber: `${i} (OR)`, marks: 3, section, alternativeTo: `Q${i}` }));
    }
    const full = paper(qs);
    const r = kaManifest(full);
    if (!r.ok) throw new Error(r.reason);
    expect(r.manifest.totalMarks).toBe(80);
    expect(r.manifest.durationMinutes).toBe(195);
    expect(r.manifest.slug).toBe("2026-83e-a");
    expect(r.manifest.title).toBe("Karnataka SSLC Science 2026 (83-E Set A)");
    expect(r.manifest.paperCode).toBe("83-E (Set A)");
    expect(r.manifest.sections.map((x) => x.title)).toEqual(["Part A (Physics)", "Part B (Chemistry)", "Part C (Biology)"]);
    expect(kaManifest(paper(full.questions.slice(1))).ok).toBe(false);
  });
});
