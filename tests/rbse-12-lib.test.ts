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
} from "../scripts/rbse-12/lib";
import { PAPERS, PAPER_RULES } from "../scripts/rbse-12/config";

const catalog = new Map<string, string[]>([
  ["Electric Charges and Fields", ["Electric Charge", "Electric Dipole"]],
  ["Current Electricity", ["Wheatstone Bridge"]],
]);

const mcq = (over: Partial<RbseQuestion> = {}): RbseQuestion => ({
  ref: "Q1i",
  questionNumber: "1(i)",
  section: "A",
  marks: 1,
  format: "mcq",
  chapter: "Electric Charges and Fields",
  subtopic: "Electric Charge",
  difficulty: "EASY",
  stem: "Which of the following is not a basic property of electric charge?",
  options: [
    { label: "A", text: "Charge is quantised" },
    { label: "B", text: "Charge is conserved" },
    { label: "C", text: "Charge is a vector" },
    { label: "D", text: "Charge is additive" },
  ],
  answer: "C",
  solution: "Charge is a scalar: it adds algebraically and has no direction.",
  ...over,
});

const written = (over: Partial<RbseQuestion> = {}): RbseQuestion => ({
  ref: "Q14",
  questionNumber: "14",
  section: "C",
  marks: 3,
  format: "subjective",
  chapter: "Current Electricity",
  subtopic: "Wheatstone Bridge",
  difficulty: "EASY",
  stem: "State the balancing condition of a Wheatstone bridge.",
  solution: "The bridge is balanced when \\(P/Q = R/S\\); then no current flows through the galvanometer.",
  ...over,
});

const paper = (questions: RbseQuestion[], over: Partial<RbsePaper> = {}): RbsePaper => ({
  paper: "SS40",
  year: 2026,
  subject: "physics",
  questions,
  ...over,
});

describe("config", () => {
  it("lists the sixteen papers by year and paper code, with their source file", () => {
    expect(Object.keys(PAPERS).sort()).toEqual([
      "2020-SS15",
      "2020-SS40",
      "2020-SS41",
      "2020-SS42",
      "2023-SS15",
      "2023-SS40",
      "2023-SS41",
      "2023-SS42",
      "2025-SS15",
      "2025-SS40",
      "2025-SS41",
      "2025-SS42",
      "2026-SS15",
      "2026-SS40",
      "2026-SS41",
      "2026-SS42",
    ]);
    expect(PAPERS["2026-SS40"]).toEqual({ subject: "physics", file: "2026_Physics_SS40.pdf" });
  });

  it("prints 56 marks (Maths 80) in 3 hours 15 minutes", () => {
    expect(PAPER_RULES.physics).toEqual({ maxMarks: 56, minutes: 195 });
    expect(PAPER_RULES.biology).toEqual({ maxMarks: 56, minutes: 195 });
    expect(PAPER_RULES.maths).toEqual({ maxMarks: 80, minutes: 195 });
  });
});

describe("source file and note", () => {
  it("names the paper by year and printed paper code", () => {
    const p = paper([]);
    expect(sourceFileFor(p)).toBe("rbse-12-pyq-2026-SS40");
    expect(pyqNoteFor(p)).toBe("SS-40");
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
    expect(paperIssues(paper([mcq({ subtopic: "Coulomb" })]), catalog)).toContain('Q1i: subtopic "Coulomb" is not under Electric Charges and Fields');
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
    expect(paperIssues(paper([written({ stem: "विद्युत आवेश" })]), catalog)).toContain("Q14: stem carries Hindi (English only)");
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

  it("counts an OR alternative zero, prints the sections, and refuses a paper that misses its printed maximum", () => {
    const rows: RbseQuestion[] = [];
    for (let i = 4; i <= 13; i++) rows.push(written({ ref: `Q${i}`, questionNumber: String(i), section: "B", marks: 2 }));
    const p = paper(rows);
    // 10 x 2 (B) + 12 x 3 (C) = 56
    const c: RbseQuestion[] = [];
    for (let i = 14; i <= 25; i++) {
      c.push(written({ ref: `Q${i}`, questionNumber: String(i), section: "C", marks: 3 }));
      c.push(written({ ref: `Q${i}OR`, questionNumber: `${i} (OR)`, section: "C", marks: 3, alternativeTo: `Q${i}` }));
    }
    const full = paper([...p.questions, ...c]);
    const r = rbseManifest(full);
    if (!r.ok) throw new Error(r.reason);
    expect(r.manifest.totalMarks).toBe(56);
    expect(r.manifest.durationMinutes).toBe(195);
    expect(r.manifest.slug).toBe("2026-ss40");
    expect(rbseManifest(paper(full.questions.slice(1))).ok).toBe(false);
  });
});
