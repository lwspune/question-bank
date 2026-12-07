import { describe, it, expect } from "vitest";
import {
  parsePaperFile,
  sourceFileFor,
  pyqNoteFor,
  paperIssues,
  buildRows,
  keySummary,
  keyReviews,
  applySolutions,
  type KaPaper,
  type KaQuestion,
} from "../scripts/kseab-puc/lib";
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { DATA, DERIVED, PAPER_RULES, SUBJECTS, hasScheme, rulesFor } from "../scripts/kseab-puc/config";

const catalog = new Map<string, string[]>([
  ["Electric Charges and Fields", ["Electric Charge", "Electric Dipole"]],
  ["Current Electricity", ["Wheatstone Bridge"]],
]);

const mcq = (over: Partial<KaQuestion> = {}): KaQuestion => ({
  ref: "Q1",
  questionNumber: "1",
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
    { label: "C", text: "Charge is vector" },
    { label: "D", text: "Charge is additive" },
  ],
  ...over,
});

const written = (over: Partial<KaQuestion> = {}): KaQuestion => ({
  ref: "Q21",
  questionNumber: "21",
  section: "B",
  marks: 2,
  format: "subjective",
  chapter: "Current Electricity",
  subtopic: "Wheatstone Bridge",
  difficulty: "EASY",
  stem: "State the balancing condition of a Wheatstone bridge.",
  ...over,
});

const paper = (questions: KaQuestion[], over: Partial<KaPaper> = {}): KaPaper => ({
  paper: "33-EX2",
  year: 2026,
  subject: "physics",
  questions,
  ...over,
});

describe("parsePaperFile", () => {
  it("reads KSEAB's file names: the 2027 label is the 2025-26 cycle, so the sitting is 2026", () => {
    expect(parsePaperFile("33_QP_EX1_2027.pdf")).toEqual({
      id: "2026-33-EX1",
      subject: "physics",
      year: 2026,
      exam: 1,
      kind: "QP",
      file: "33_QP_EX1_2027.pdf",
    });
    expect(parsePaperFile("36_MP_EX2_2027.pdf")).toMatchObject({ id: "2026-36-EX2", subject: "biology", kind: "MP" });
  });

  it("refuses a subject outside PCMB and a name that is not KSEAB's", () => {
    expect(() => parsePaperFile("41_QP_EX1_2027.pdf")).toThrow(/outside/);
    expect(() => parsePaperFile("physics-2026.pdf")).toThrow(/not a KSEAB/);
  });
});

describe("provenance", () => {
  it("tags every row with one source_file per paper and names the exam on the public note", () => {
    const p = paper([]);
    expect(sourceFileFor(p)).toBe("kseab-puc-2-pyq-2026-33-EX2");
    expect(pyqNoteFor(p)).toBe("Exam 2");
  });
});

describe("paperIssues", () => {
  it("passes a clean transcribed paper", () => {
    expect(paperIssues(paper([mcq(), written()]), catalog, "transcribed")).toEqual([]);
  });

  it("refuses names outside the catalog, bad options and duplicate refs", () => {
    const issues = paperIssues(
      paper([
        mcq({ chapter: "Optics" }),
        mcq({ subtopic: "Gauss's Law" }),
        mcq({ ref: "Q3", options: [{ label: "A", text: "x" }] }),
      ]),
      catalog,
      "transcribed"
    );
    expect(issues.join("\n")).toMatch(/chapter "Optics" is not in the catalog/);
    expect(issues.join("\n")).toMatch(/subtopic "Gauss's Law"/);
    expect(issues.join("\n")).toMatch(/duplicate ref/);
    expect(issues.join("\n")).toMatch(/Q3: mcq needs options A-D/);
  });

  it("refuses Part E where the paper prints it for visually-challenged students only", () => {
    const pe = written({ ref: "Q44", questionNumber: "44", section: "E" });
    expect(paperIssues(paper([pe]), catalog, "transcribed").join("\n")).toMatch(/Part E/);
    expect(paperIssues(paper([pe], { subject: "biology" }), catalog, "transcribed").join("\n")).toMatch(/Part E/);
    // Mathematics and Chemistry print a regular Part E that every candidate answers
    // (Chemistry's is its numerical problems).
    expect(paperIssues(paper([pe], { subject: "maths" }), catalog, "transcribed")).toEqual([]);
    expect(paperIssues(paper([pe], { subject: "chemistry" }), catalog, "transcribed")).toEqual([]);
  });

  it("checks that an OR alternative names a row of the paper", () => {
    const base = written({ ref: "Q46", questionNumber: "46", section: "E" });
    const alt = written({ ref: "Q46OR", questionNumber: "46 (OR)", section: "E", alternativeTo: "Q46" });
    expect(paperIssues(paper([base, alt], { subject: "maths" }), catalog, "transcribed")).toEqual([]);
    const stray = written({ ref: "Q47OR", questionNumber: "47 (OR)", section: "E", alternativeTo: "Q47" });
    expect(paperIssues(paper([base, stray], { subject: "maths" }), catalog, "transcribed").join("\n")).toMatch(/Q47OR: alternativeTo "Q47" names no row/);
  });

  it("keeps answers out of a transcription and demands them once solved", () => {
    expect(paperIssues(paper([mcq({ answer: "C" })]), catalog, "transcribed").join()).toMatch(/answer at the transcribed stage/);
    const solved = paperIssues(paper([mcq(), written()]), catalog, "solved").join("\n");
    expect(solved).toMatch(/Q1: mcq has no answer/);
    expect(solved).toMatch(/Q21: no solution/);
  });

  it("refuses a method note in a solution (owner rule 2026-11-22)", () => {
    const q = mcq({ answer: "C", solution: "Charge is a scalar.\n\n[Answer from the official key.]" });
    expect(paperIssues(paper([q]), catalog, "solved").join()).toMatch(/method note/);
  });

  it("refuses a literal backslash-n and unbalanced maths", () => {
    const issues = paperIssues(paper([written({ stem: "Find \\(x line one\\nline two" })]), catalog, "transcribed").join("\n");
    expect(issues).toMatch(/literal \\n/);
  });
});

describe("keySummary", () => {
  it("agrees where the blind pass matches the board's key, disputes the rest", () => {
    const qs = [mcq(), mcq({ ref: "Q2" }), mcq({ ref: "Q3" }), written()];
    const { agreed, disputed } = keySummary(qs, { Q1: "C", Q2: "A" }, { Q1: "C", Q2: "B", Q3: "D" });
    expect(agreed).toEqual({ Q1: "C" });
    expect(disputed).toEqual([
      { ref: "Q2", blind: "A", key: "B" },
      { ref: "Q3", blind: null, key: "D" },
    ]);
  });
});

describe("applySolutions", () => {
  const p = paper([mcq(), mcq({ ref: "Q2" }), written()]);
  const solutions = { Q1: "Charge is a scalar.", Q2: "Same.", Q21: "No current flows through the galvanometer." };

  it("refuses while a dispute is unsettled, so a guess never reaches the file", () => {
    expect(() => applySolutions(p, { Q1: "C", Q2: "A" }, { Q1: "C", Q2: "B" }, solutions, {})).toThrow(/unsettled: Q2/);
  });

  it("keys from the board where the blind pass agreed, and from the settlement otherwise", () => {
    const out = applySolutions(p, { Q1: "C", Q2: "A" }, { Q1: "C", Q2: "B" }, solutions, {
      Q2: { answer: "B", solution: "The board is right: B." },
    });
    expect(out.questions.map((q) => q.answer)).toEqual(["C", "B", undefined]);
    expect(out.questions[1].solution).toBe("The board is right: B.");
    expect(out.questions[2].solution).toBe("No current flows through the galvanometer.");
    expect(paperIssues(out, catalog, "solved")).toEqual([]);
  });

  it("stores a settled defective MCQ with no option correct and grace", () => {
    const out = applySolutions(p, { Q1: "C", Q2: "A" }, { Q1: "C", Q2: "B" }, solutions, {
      Q2: { answer: null, grace: "No printed option is right.", solution: "None of the options is right." },
    });
    expect(out.questions[1]).toMatchObject({ noCorrectOption: true, grace: "No printed option is right." });
    expect(out.questions[1].answer).toBeUndefined();
  });

  it("refuses a row with no solution", () => {
    expect(() => applySolutions(p, { Q1: "C", Q2: "B" }, { Q1: "C", Q2: "B" }, { Q1: "x", Q2: "y" }, {})).toThrow(/Q21: no solution/);
  });
});

describe("keyReviews", () => {
  const solved = (answer: "A" | "B" | "C" | "D" | undefined, over: Partial<KaQuestion> = {}) => mcq({ answer, solution: "s", ...over });

  it("confirms an MCQ where the blind pass, the scheme and the stored key agree", () => {
    const out = keyReviews(paper([solved("C"), written({ solution: "t" })]), { Q1: "C" }, { Q1: "C" }, {}, "36_MP_EX2_2027.pdf");
    expect(out).toEqual([
      { ref: "Q1", verdict: "confirmed", note: "Blind pass agreed with KSEAB's scheme of evaluation (36_MP_EX2_2027.pdf): (c)." },
    ]);
  });

  it("names a dispute the scheme won, and a scheme that also accepted another option", () => {
    const out = keyReviews(paper([solved("B")]), { Q1: "A" }, { Q1: "B" }, { Q1: ["C"] }, "k.pdf");
    expect(out[0].verdict).toBe("confirmed");
    expect(out[0].note).toMatch(/Blind pass gave \(a\); the scheme \(k\.pdf\) gives \(b\), and the stored key follows it\./);
    expect(out[0].note).toMatch(/The scheme also gave the mark for \(c\)\./);
  });

  it("marks a row whose stored answer departs from the scheme as a preserved defect", () => {
    const out = keyReviews(paper([solved(undefined, { noCorrectOption: true, grace: "No option is right." })]), { Q1: null }, { Q1: "B" }, {}, "k.pdf");
    expect(out[0].verdict).toBe("defect_preserved");
    expect(out[0].note).toMatch(/Stored with no correct option \(grace\): No option is right\./);
  });

  it("refuses an MCQ the scheme does not key", () => {
    expect(() => keyReviews(paper([solved("C")]), { Q1: "C" }, {}, {}, "k.pdf")).toThrow(/Q1: no key/);
  });
});

describe("buildRows", () => {
  it("writes MCQs with the keyed option and written rows with no options", () => {
    const rows = buildRows(paper([mcq({ answer: "C", solution: "s" }), written({ solution: "t" })]), SUBJECTS.physics);
    expect(rows[0]).toMatchObject({ questionFormat: "mcq", subjectName: "Physics", questionNumber: "1" });
    expect(rows[0].options.filter((o) => o.isCorrect).map((o) => o.label)).toEqual(["C"]);
    expect(rows[1]).toMatchObject({ questionFormat: "subjective", options: [] });
    expect(rows[0].contentHash).not.toBe(rows[1].contentHash);
  });
});

describe("papers with no scheme of evaluation (2024 and 2025 Exam 1)", () => {
  it("keys the 2026 papers from KSEAB's scheme and the 2024-2025 scans from a second blind pass", () => {
    expect(hasScheme("2026-33-EX1")).toBe(true);
    expect(hasScheme("2024-33-EX1")).toBe(false);
    expect(hasScheme("2025-35-EX1")).toBe(false);
  });

  it("reads each year's own printed choice where it differs from 2026", () => {
    expect(rulesFor(2026, "physics")).toBe(PAPER_RULES.physics);
    // 2024 Physics: 48 questions in 3 h 15 min, every block one question wider.
    expect(rulesFor(2024, "physics")).toEqual({ maxMarks: 70, minutes: 195, blocks: [[21, 29, 5], [30, 38, 5], [39, 44, 3], [45, 48, 2]] });
    // 2024 Maths: 52 questions, Part E (Q51, Q52, each with an OR) outside every block.
    expect(rulesFor(2024, "maths")).toEqual({ maxMarks: 80, minutes: 195, blocks: [[21, 31, 6], [32, 42, 6], [43, 50, 4]] });
    expect(rulesFor(2024, "biology")).toEqual({ maxMarks: 70, minutes: 195, blocks: [[21, 28, 5], [29, 36, 5], [37, 44, 4], [45, 47, 1]] });
    // 2025 printed the 2026 pattern in every subject.
    for (const s of ["physics", "chemistry", "maths"] as const) expect(rulesFor(2025, s)).toBe(PAPER_RULES[s]);
  });

  it("has, for each of the sixteen papers, the file its key comes from", () => {
    const ids = readdirSync(DATA).filter((f) => f.endsWith(".questions.json")).map((f) => f.replace(".questions.json", "")).sort();
    expect(ids).toEqual([
      "2024-33-EX1", "2024-34-EX1", "2024-35-EX1", "2024-36-EX1",
      "2025-33-EX1", "2025-34-EX1", "2025-35-EX1", "2025-36-EX1",
      "2026-33-EX1", "2026-33-EX2", "2026-34-EX1", "2026-34-EX2",
      "2026-35-EX1", "2026-35-EX2", "2026-36-EX1", "2026-36-EX2",
    ]);
    for (const id of ids) {
      expect(existsSync(join(DERIVED, `${id}.blind.json`)), id).toBe(true);
      expect(existsSync(join(DERIVED, `${id}.${hasScheme(id) ? "key" : "second"}.json`)), id).toBe(true);
    }
  });
});
