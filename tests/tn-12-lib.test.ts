import { describe, it, expect } from "vitest";
import {
  sourceFileFor,
  pyqNoteFor,
  paperIssues,
  buildRows,
  tickDisputes,
  tnManifest,
  type TnPaper,
  type TnQuestion,
} from "../scripts/tn-12/lib";
import { PAPERS, PAPER_RULES } from "../scripts/tn-12/config";

const catalog = new Map<string, string[]>([
  ["Electric Charges and Fields", ["Electric Charge", "Electric Dipole"]],
  ["Current Electricity", ["Wheatstone Bridge"]],
]);

const mcq = (over: Partial<TnQuestion> = {}): TnQuestion => ({
  ref: "Q1",
  questionNumber: "1",
  section: "I",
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

const written = (over: Partial<TnQuestion> = {}): TnQuestion => ({
  ref: "Q16",
  questionNumber: "16",
  section: "II",
  marks: 2,
  format: "subjective",
  chapter: "Current Electricity",
  subtopic: "Wheatstone Bridge",
  difficulty: "EASY",
  stem: "State the balancing condition of a Wheatstone bridge.",
  solution: "The bridge is balanced when \\(P/Q = R/S\\); then no current flows through the galvanometer.",
  ...over,
});

const paper = (questions: TnQuestion[], over: Partial<TnPaper> = {}): TnPaper => ({
  paper: "9017",
  year: 2026,
  subject: "physics",
  pages: 11,
  questions,
  ...over,
});

describe("config", () => {
  it("lists the seventeen papers by year and paper code", () => {
    expect(Object.keys(PAPERS).sort()).toEqual([
      "2022-5927",
      "2023-6612",
      "2023-6617",
      "2023-6622",
      "2023-6627",
      "2024-7412",
      "2024-7417",
      "2024-7422",
      "2024-7427",
      "2025-8312",
      "2025-8317",
      "2025-8322",
      "2025-8327",
      "2026-9012",
      "2026-9017",
      "2026-9022",
      "2026-9027",
    ]);
    expect(PAPERS["2026-9017"]).toEqual({ subject: "physics", file: "2026_Physics_9017B.pdf" });
    // 2022 Biology stood in for 7427 until a whole scan of 7427 was found; both stay
    expect(PAPERS["2024-7427"]).toEqual({ subject: "biology", file: "2024_Biology_7427A.pdf" });
    expect(PAPERS["2022-5927"]).toEqual({ subject: "biology", file: "2022_Biology_5927A.pdf" });
  });

  it("prints 70 marks (Maths 90) in 3 hours", () => {
    expect([PAPER_RULES.physics.maxMarks, PAPER_RULES.biology.maxMarks, PAPER_RULES.maths.maxMarks]).toEqual([70, 70, 90]);
    expect(PAPER_RULES.chemistry.minutes).toBe(180);
  });
});

describe("source file and note", () => {
  it("names the paper by year and printed paper code", () => {
    const p = paper([]);
    expect(sourceFileFor(p)).toBe("tn-12-pyq-2026-9017");
    expect(pyqNoteFor(p)).toBe("9017");
  });
});

describe("paperIssues", () => {
  it("passes a clean solved paper", () => {
    expect(paperIssues(paper([mcq(), written()]), catalog)).toEqual([]);
  });

  it("wants the printed Part, I to IV, in order, with MCQs only in Part I", () => {
    expect(paperIssues(paper([mcq({ section: "A" })]), catalog)).toContain('Q1: section "A" (want the printed part: I, II, III, IV)');
    expect(paperIssues(paper([written({ section: "III" }), written({ ref: "Q17", questionNumber: "17", section: "II" })]), catalog)).toContain(
      "Q17: section II after section III"
    );
    expect(paperIssues(paper([mcq({ section: "II" })]), catalog)).toContain("Q1: an MCQ outside Part I");
  });

  it("wants Biology's halves: B refs in Bio-Botany sections, Z refs in Bio-Zoology", () => {
    const bio = (over: Partial<TnQuestion>) => mcq({ ref: "B1", section: "B1", ...over });
    expect(paperIssues(paper([bio({}), bio({ ref: "Z1", section: "Z1" })], { subject: "biology" }), catalog)).toEqual([]);
    expect(paperIssues(paper([bio({ section: "Z1" })], { subject: "biology" }), catalog)).toContain("B1: a B row in section Z1");
    expect(paperIssues(paper([bio({ ref: "Q1" })], { subject: "biology" }), catalog)).toContain("Q1: a Biology ref starts B or Z");
    expect(paperIssues(paper([mcq({ ref: "B1" })]), catalog)).toContain("B1: only Biology refs start B or Z");
    expect(paperIssues(paper([bio({ ref: "B9", questionNumber: "9", section: "B2" })], { subject: "biology" }), catalog)).toContain(
      "B9: an MCQ outside Section 1"
    );
  });

  it("wants refs <prefix><n> or <prefix><n>a/b, matching the printed number", () => {
    expect(paperIssues(paper([mcq({ ref: "Q1i" })]), catalog)).toContain("Q1i: ref must be Q<n>, B<n> or Z<n>, optionally with a or b");
    expect(paperIssues(paper([mcq({ questionNumber: "2" })]), catalog)).toContain('Q1: ref says 1 but questionNumber is "2"');
  });

  it("pairs a (b) with the (a) before it", () => {
    const a = written({ ref: "Q34a", questionNumber: "34 (a)", section: "IV", marks: 5 });
    const b = written({ ref: "Q34b", questionNumber: "34 (b)", section: "IV", marks: 5, alternativeTo: "Q34a" });
    expect(paperIssues(paper([a, b]), catalog)).toEqual([]);
    expect(paperIssues(paper([b]), catalog)).toContain("Q34b: (b) names Q34a, which is not before it");
    expect(paperIssues(paper([a, { ...b, alternativeTo: undefined }]), catalog)).toContain("Q34b: a (b) row must name Q34a");
    expect(paperIssues(paper([{ ...a, alternativeTo: "Q16" }]), catalog)).toContain("Q34a: only a (b) row names alternativeTo");
  });

  it("refuses an unknown chapter or subtopic", () => {
    expect(paperIssues(paper([mcq({ chapter: "Optics" })]), catalog)).toContain('Q1: chapter "Optics" is not in the catalog');
    expect(paperIssues(paper([mcq({ subtopic: "Coulomb" })]), catalog)).toContain('Q1: subtopic "Coulomb" is not under Electric Charges and Fields');
  });

  it("lets an MCQ carry grace, and needs grace without an answer", () => {
    expect(paperIssues(paper([mcq({ grace: "Two printed options are right." })]), catalog)).toEqual([]);
    expect(paperIssues(paper([mcq({ answer: undefined, noCorrectOption: true })]), catalog)).toContain("Q1: noCorrectOption without a grace reason");
    expect(paperIssues(paper([mcq({ answer: undefined })]), catalog)).toContain("Q1: mcq has no answer");
  });

  it("wants a figure to name its page and a region inside the page", () => {
    expect(paperIssues(paper([written({ figure: { page: 4, region: [0.1, 0.2, 0.6, 0.5] } })]), catalog)).toEqual([]);
    expect(paperIssues(paper([written({ figure: { page: 12, region: [0.1, 0.2, 0.6, 0.5] } })]), catalog)).toContain(
      "Q16: figure page 12 (the scan has 11)"
    );
    expect(paperIssues(paper([written({ figure: { page: 4, region: [0.6, 0.2, 0.1, 0.5] } })]), catalog)).toContain(
      "Q16: figure region must be [left, top, right, bottom] fractions, left < right, top < bottom"
    );
  });

  it("refuses Tamil, Hindi, a literal \\n and a missing solution", () => {
    expect(paperIssues(paper([written({ stem: "மின்னூட்டம்" })]), catalog)).toContain("Q16: stem carries Tamil or Hindi (English only)");
    expect(paperIssues(paper([written({ stem: "विद्युत आवेश" })]), catalog)).toContain("Q16: stem carries Tamil or Hindi (English only)");
    expect(paperIssues(paper([written({ stem: "line one\\nline two" })]), catalog)).toContain("Q16: stem has a literal \\n");
    expect(paperIssues(paper([written({ solution: undefined })]), catalog)).toContain("Q16: no solution");
  });

  it("holds the paper to its expected MCQ count", () => {
    expect(paperIssues(paper([mcq()]), catalog, { expectMcq: 15 })).toContain("paper: 1 MCQ(s), expected 15");
  });
});

describe("tickDisputes", () => {
  it("names every MCQ where a pen tick or the blind pass differs from the stored answer and nothing settles it", () => {
    const p = paper([mcq(), mcq({ ref: "Q2", questionNumber: "2", answer: "A" })]);
    expect(tickDisputes(p, { answers: { Q1: "C", Q2: "A" }, ticks: { Q1: "C", Q2: "B" } }, {})).toEqual(["Q2 (stored A, blind A, tick B)"]);
    expect(tickDisputes(p, { answers: { Q1: "C", Q2: "A" }, ticks: { Q2: "B" } }, { Q2: { answer: "A", note: "the tick is wrong" } })).toEqual([]);
  });
});

/** A whole Physics paper as printed: 15 x 1, any 6 of 9 x 2, any 6 of 9 x 3, 5 x (a)/(b) x 5 = 70. */
function physicsPaper(): TnPaper {
  const qs: TnQuestion[] = [];
  for (let n = 1; n <= 15; n++) qs.push(mcq({ ref: `Q${n}`, questionNumber: String(n) }));
  for (let n = 16; n <= 24; n++) qs.push(written({ ref: `Q${n}`, questionNumber: String(n), section: "II", marks: 2, stem: `Two-mark ${n}` }));
  for (let n = 25; n <= 33; n++) qs.push(written({ ref: `Q${n}`, questionNumber: String(n), section: "III", marks: 3, stem: `Three-mark ${n}` }));
  for (let n = 34; n <= 38; n++) {
    qs.push(written({ ref: `Q${n}a`, questionNumber: `${n} (a)`, section: "IV", marks: 5, stem: `Five-mark ${n} a` }));
    qs.push(written({ ref: `Q${n}b`, questionNumber: `${n} (b)`, section: "IV", marks: 5, stem: `Five-mark ${n} b`, alternativeTo: `Q${n}a` }));
  }
  return paper(qs.map((q, i) => (q.format === "mcq" ? { ...q, stem: `${q.stem} ${i}` } : q)));
}

describe("buildRows + tnManifest", () => {
  it("hashes MCQs and written rows and refuses an unanswered MCQ", () => {
    const rows = buildRows(paper([mcq(), written()]));
    expect(rows.map((r) => r.questionFormat)).toEqual(["mcq", "subjective"]);
    expect(rows[0].options.find((o) => o.isCorrect)?.label).toBe("C");
    expect(() => buildRows(paper([mcq({ answer: undefined })]))).toThrow("Q1: mcq has no answer");
  });

  it("builds the printed paper: 70 marks, Parts I-IV, the compulsory question named", () => {
    const r = tnManifest(physicsPaper());
    if (!r.ok) throw new Error(r.reason);
    expect(r.manifest.totalMarks).toBe(70);
    expect(r.manifest.durationMinutes).toBe(180);
    expect(r.manifest.slug).toBe("2026-9017");
    expect(r.manifest.sections.map((s) => s.title)).toEqual(["Part I", "Part II", "Part III", "Part IV"]);
    expect(r.manifest.sections[1].note).toMatch(/Q\.24 is compulsory/);
  });

  it("refuses a paper that misses its printed maximum", () => {
    const p = physicsPaper();
    expect(tnManifest({ ...p, questions: p.questions.slice(1) }).ok).toBe(false);
  });
});
