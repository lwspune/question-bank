import { describe, it, expect } from "vitest";
import {
  sourceFileFor,
  pyqNoteFor,
  paperIssues,
  buildRows,
  tickSummary,
  applySolutions,
  paperBlocks,
  type BiPaper,
  type BiQuestion,
} from "../scripts/bseb-matric/lib";
import { PAPERS, PAPER_RULES, SUBJECTS } from "../scripts/bseb-matric/config";

const catalog = new Map<string, string[]>([
  ["Electric Charges and Fields", ["Electric Charge", "Electric Dipole"]],
  ["Current Electricity", ["Wheatstone Bridge"]],
]);

const mcq = (over: Partial<BiQuestion> = {}): BiQuestion => ({
  ref: "A1",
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
    { label: "C", text: "Charge is a vector" },
    { label: "D", text: "Charge is additive" },
  ],
  ...over,
});

const written = (over: Partial<BiQuestion> = {}): BiQuestion => ({
  ref: "B1",
  questionNumber: "1",
  section: "B",
  marks: 2,
  format: "subjective",
  chapter: "Current Electricity",
  subtopic: "Wheatstone Bridge",
  difficulty: "EASY",
  stem: "State the balancing condition of a Wheatstone bridge.",
  ...over,
});

const paper = (questions: BiQuestion[], over: Partial<BiPaper> = {}): BiPaper => ({
  paper: "110-D",
  year: 2026,
  subject: "maths",
  questions,
  ...over,
});

describe("config", () => {
  it("lists the nine papers (2024-2026) with their source file, one set each", () => {
    expect(Object.keys(PAPERS).sort()).toEqual([
      "2024-110-J",
      "2024-111-A",
      "2024-112-I",
      "2025-110-B",
      "2025-111-B",
      "2025-112-D",
      "2026-110-D",
      "2026-111-A",
      "2026-112-A",
    ]);
    expect(PAPERS["2026-111-A"]).toEqual({ subject: "social", file: "2026_SocialScience_111_SetA.pdf" });
    for (const [id, p] of Object.entries(PAPERS)) expect(id.split("-")[1]).toBe(SUBJECTS[p.subject].code);
  });

  it("prints rules whose best score is the paper's maximum", () => {
    for (const r of Object.values(PAPER_RULES)) {
      const best = r.blocks.reduce((s, b) => s + b.attempt * b.each, 0);
      expect(best).toBe(r.maxMarks);
    }
    expect([PAPER_RULES.maths.maxMarks, PAPER_RULES.science.maxMarks, PAPER_RULES.social.maxMarks]).toEqual([100, 80, 80]);
  });
});

describe("provenance", () => {
  it("tags every row with one source_file per paper and names the set on the public note", () => {
    const p = paper([]);
    expect(sourceFileFor(p)).toBe("bseb-matric-pyq-2026-110-D");
    expect(pyqNoteFor(p)).toBe("Set D");
  });
});

describe("paperBlocks", () => {
  it("turns the printed rules into ref blocks, Section B by subject part", () => {
    expect(paperBlocks("maths").map((b) => [b.refs[0], b.refs[b.refs.length - 1], b.attempt])).toEqual([
      ["A1", "A100", 50],
      ["B1", "B30", 15],
      ["B31", "B38", 4],
    ]);
    expect(paperBlocks("science").map((b) => [b.refs[0], b.refs[b.refs.length - 1], b.attempt])).toEqual([
      ["A1", "A80", 40],
      ["B1", "B8", 4],
      ["B9", "B10", 1],
      ["B11", "B18", 4],
      ["B19", "B20", 1],
      ["B21", "B28", 4],
      ["B29", "B30", 1],
    ]);
    const social = paperBlocks("social");
    expect(social.length).toBe(10);
    expect(social.flatMap((b) => b.refs).filter((r) => r.startsWith("B")).length).toBe(32);
  });
});

describe("paperIssues", () => {
  it("passes a clean transcribed paper", () => {
    expect(paperIssues(paper([mcq(), written()]), catalog, "transcribed")).toEqual([]);
  });

  it("refuses names outside the catalog, bad options and duplicate refs", () => {
    const issues = paperIssues(
      paper([mcq({ chapter: "Optics" }), mcq({ subtopic: "Gauss's Law" }), mcq({ ref: "A3", questionNumber: "3", options: [{ label: "A", text: "x" }] })]),
      catalog,
      "transcribed"
    ).join("\n");
    expect(issues).toMatch(/chapter "Optics" is not in the catalog/);
    expect(issues).toMatch(/subtopic "Gauss's Law"/);
    expect(issues).toMatch(/duplicate ref/);
    expect(issues).toMatch(/A3: mcq needs options A-D/);
  });

  it("ties the ref to the printed section and number (numbering restarts in Section B)", () => {
    const issues = paperIssues(
      paper([mcq({ ref: "B5", questionNumber: "5" }), written({ ref: "B7", questionNumber: "8" }), mcq({ ref: "A2", questionNumber: "2", section: "C" })]),
      catalog,
      "transcribed"
    ).join("\n");
    expect(issues).toMatch(/B5: ref says section B but the row is section A/);
    expect(issues).toMatch(/B7: ref says number 7 but questionNumber is "8"/);
    expect(issues).toMatch(/A2: section "C"/);
  });

  it("refuses an MCQ in Section B and a written row in Section A", () => {
    const issues = paperIssues(paper([mcq({ ref: "B1", section: "B" }), written({ ref: "A2", questionNumber: "2", section: "A" })]), catalog, "transcribed").join("\n");
    expect(issues).toMatch(/B1: Section B is written/);
    expect(issues).toMatch(/A2: Section A is objective/);
  });

  it("refuses Hindi in any field: English only (owner, 2026-12-04)", () => {
    const issues = paperIssues(paper([mcq({ stem: "निकेल है / Nickel is" })]), catalog, "transcribed").join("\n");
    expect(issues).toMatch(/A1: stem carries Hindi/);
  });

  it("keeps answers out of a transcription and demands them once solved", () => {
    expect(paperIssues(paper([mcq({ answer: "C" })]), catalog, "transcribed").join()).toMatch(/answer at the transcribed stage/);
    const solved = paperIssues(paper([mcq(), written()]), catalog, "solved").join("\n");
    expect(solved).toMatch(/A1: mcq has no answer/);
    expect(solved).toMatch(/B1: no solution/);
  });

  it("refuses a method note in a solution (owner rule 2026-11-22)", () => {
    const q = mcq({ answer: "C", solution: "Charge is a scalar.\n\n[Answer from the official key.]" });
    expect(paperIssues(paper([q]), catalog, "solved").join()).toMatch(/method note/);
  });

  it("counts MCQs against the printed total", () => {
    expect(paperIssues(paper([mcq()]), catalog, "transcribed", { expectMcq: 70 }).join()).toMatch(/1 MCQ\(s\), expected 70/);
  });
});

describe("tickSummary", () => {
  it("splits the blind pass into agreed with a pen tick, unticked, and disputed", () => {
    const qs = [mcq(), mcq({ ref: "A2", questionNumber: "2" }), mcq({ ref: "A3", questionNumber: "3" }), mcq({ ref: "A4", questionNumber: "4" }), written()];
    const s = tickSummary(qs, { A1: "C", A2: "A", A3: "B" }, { A1: "C", A2: "B" });
    expect(s.agreed).toEqual({ A1: "C" });
    expect(s.unticked).toEqual({ A3: "B" });
    expect(s.disputed).toEqual([
      { ref: "A2", blind: "A", tick: "B" },
      { ref: "A4", blind: null, tick: null },
    ]);
  });
});

describe("applySolutions", () => {
  const qs = [mcq(), mcq({ ref: "A2", questionNumber: "2" }), written()];
  const sols = { A1: "Charge is a scalar.", A2: "It is conserved.", B1: "P/Q = R/S." };

  it("keys from the blind pass where no tick disagrees, and refuses an unsettled dispute", () => {
    expect(() => applySolutions(paper(qs), { A1: "C", A2: "A" }, { A2: "B" }, sols, {})).toThrow(/unsettled: A2 \(blind A, tick B\)/);
    const out = applySolutions(paper(qs), { A1: "C", A2: "A" }, { A1: "C" }, sols, {});
    expect(out.questions.map((q) => q.answer)).toEqual(["C", "A", undefined]);
    expect(out.questions[2].solution).toBe("P/Q = R/S.");
  });

  it("takes a settled answer and its solution over the blind pass", () => {
    const out = applySolutions(paper(qs), { A1: "C", A2: "A" }, { A2: "B" }, sols, { A2: { answer: "B", solution: "Re-derived: B." } });
    expect(out.questions[1]).toMatchObject({ answer: "B", solution: "Re-derived: B." });
  });

  it("marks a settled MCQ with no right option and its grace", () => {
    const out = applySolutions(paper(qs), { A1: "C" }, {}, sols, { A2: { answer: null, grace: "No option is right.", solution: "The value is 4." } });
    expect(out.questions[1]).toMatchObject({ noCorrectOption: true, grace: "No option is right." });
    expect(out.questions[1].answer).toBeUndefined();
  });
});

describe("buildRows", () => {
  it("hashes MCQs with their key and written rows by stem", () => {
    const rows = buildRows(paper([mcq({ answer: "C", solution: "s" }), written({ solution: "s" })]), SUBJECTS.science);
    expect(rows[0]).toMatchObject({ questionFormat: "mcq", questionNumber: "1", subjectName: "Science" });
    expect(rows[0].options.find((o) => o.isCorrect)?.label).toBe("C");
    expect(rows[1]).toMatchObject({ questionFormat: "subjective", options: [] });
    expect(rows[0].contentHash).not.toBe(rows[1].contentHash);
  });

  it("refuses an MCQ with no answer", () => {
    expect(() => buildRows(paper([mcq()]), SUBJECTS.science)).toThrow(/no answer/);
  });
});
