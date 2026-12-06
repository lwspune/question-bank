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
} from "../scripts/mpbse-12/lib";
import { PAPERS, PAPER_RULES, mcqCountFor } from "../scripts/mpbse-12/config";

const catalog = new Map<string, string[]>([
  ["Electric Charges and Fields", ["Electric Charge", "Electric Dipole"]],
  ["Current Electricity", ["Wheatstone Bridge"]],
]);

const mcq = (over: Partial<MpQuestion> = {}): MpQuestion => ({
  ref: "Q1i",
  questionNumber: "1(i)",
  section: "",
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

const written = (over: Partial<MpQuestion> = {}): MpQuestion => ({
  ref: "Q6",
  questionNumber: "6",
  section: "",
  marks: 2,
  format: "subjective",
  chapter: "Current Electricity",
  subtopic: "Wheatstone Bridge",
  difficulty: "EASY",
  stem: "State the balancing condition of a Wheatstone bridge.",
  solution: "The bridge is balanced when \\(P/Q = R/S\\); then no current flows through the galvanometer.",
  ...over,
});

const paper = (questions: MpQuestion[], over: Partial<MpPaper> = {}): MpPaper => ({
  paper: "265307-A",
  year: 2026,
  subject: "physics",
  questions,
  ...over,
});

describe("config", () => {
  it("lists the sixteen papers, one set each, with their source file", () => {
    expect(Object.keys(PAPERS).sort()).toEqual([
      "2023-U618-B",
      "2023-U619-A",
      "2023-U620-A",
      "2023-U621-A",
      "2024-I0768-A",
      "2024-I0769-B",
      "2024-I0770-A",
      "2024-I0771-D",
      "2025-202504-A",
      "2025-202535-A",
      "2025-202541-A",
      "2025-202543-A",
      "2026-264427-A",
      "2026-265307-A",
      "2026-265498-A",
      "2026-265524-A",
    ]);
    expect(PAPERS["2026-265307-A"]).toEqual({ subject: "physics", file: "2026_Physics_265307_SetA.pdf" });
  });

  it("counts seven MCQs on the 2023 Physics, Chemistry and Biology papers, six elsewhere", () => {
    expect(mcqCountFor("2023-U618-B")).toBe(7);
    expect(mcqCountFor("2023-U620-A")).toBe(6);
    expect(mcqCountFor("2024-I0771-D")).toBe(6);
  });

  it("prints 70 marks (Maths 80) in 3 hours", () => {
    expect(PAPER_RULES.physics).toEqual({ maxMarks: 70, minutes: 180 });
    expect(PAPER_RULES.maths).toEqual({ maxMarks: 80, minutes: 180 });
  });
});

describe("source file and note", () => {
  it("names the paper by year, code and set", () => {
    const p = paper([]);
    expect(sourceFileFor(p)).toBe("mpbse-12-pyq-2026-265307-A");
    expect(pyqNoteFor(p)).toBe("Set A");
  });
});

describe("paperIssues", () => {
  it("passes a clean solved paper", () => {
    expect(paperIssues(paper([mcq(), written()]), catalog)).toEqual([]);
  });

  it("wants refs Q<n>, Q<n><part> or Q<n>OR, matching the printed number", () => {
    expect(paperIssues(paper([mcq({ ref: "A1" })]), catalog)).toContain('A1: ref must be Q<n>, Q<n><part> or Q<n>OR');
    expect(paperIssues(paper([mcq({ questionNumber: "2(i)" })]), catalog)).toContain('Q1i: ref says 1(i) but questionNumber is "2(i)"');
    expect(paperIssues(paper([written({ ref: "Q6OR", questionNumber: "6 (OR)", alternativeTo: "Q6" })]), catalog)).toContain(
      "Q6OR: OR names Q6, which is not before it"
    );
  });

  it("accepts an OR after the question it replaces, and refuses one naming another question", () => {
    const or = written({ ref: "Q6OR", questionNumber: "6 (OR)", alternativeTo: "Q6" });
    expect(paperIssues(paper([written(), or]), catalog)).toEqual([]);
    expect(paperIssues(paper([written(), written({ ref: "Q7", questionNumber: "7" }), { ...or, alternativeTo: "Q7" }]), catalog)).toContain(
      "Q6OR: an OR row must name Q6"
    );
  });

  it("refuses an unknown chapter or subtopic", () => {
    expect(paperIssues(paper([mcq({ chapter: "Optics" })]), catalog)).toContain('Q1i: chapter "Optics" is not in the catalog');
    expect(paperIssues(paper([mcq({ subtopic: "Coulomb" })]), catalog)).toContain('Q1i: subtopic "Coulomb" is not under Electric Charges and Fields');
  });

  it("needs four options A-D and an answer on every MCQ", () => {
    expect(paperIssues(paper([mcq({ options: mcq().options!.slice(0, 3) })]), catalog)).toContain("Q1i: mcq needs options A-D, has A B C");
    expect(paperIssues(paper([mcq({ answer: undefined })]), catalog)).toContain("Q1i: mcq has no answer");
  });

  it("lets a defective MCQ go without an answer only with a grace reason", () => {
    expect(paperIssues(paper([mcq({ answer: undefined, noCorrectOption: true })]), catalog)).toContain("Q1i: noCorrectOption without a grace reason");
    expect(paperIssues(paper([mcq({ answer: undefined, noCorrectOption: true, grace: "No printed option is right." })]), catalog)).toEqual([]);
  });

  it("refuses Hindi, a literal \\n, a method note and a missing solution", () => {
    expect(paperIssues(paper([written({ stem: "विद्युत आवेश" })]), catalog)).toContain("Q6: stem carries Hindi (English only)");
    expect(paperIssues(paper([written({ stem: "line one\\nline two" })]), catalog)).toContain("Q6: stem has a literal \\n");
    expect(paperIssues(paper([written({ solution: undefined })]), catalog)).toContain("Q6: no solution");
  });

  it("holds the paper to its expected MCQ count", () => {
    expect(paperIssues(paper([mcq()]), catalog, { expectMcq: 6 })).toContain("paper: 1 MCQ(s), expected 6");
  });
});

describe("tickDisputes", () => {
  it("names every MCQ where a pen tick or the blind pass differs from the stored answer and nothing settles it", () => {
    const p = paper([mcq(), mcq({ ref: "Q1ii", questionNumber: "1(ii)", answer: "A" })]);
    expect(tickDisputes(p, { answers: { Q1i: "C", Q1ii: "A" }, ticks: { Q1i: "C", Q1ii: "B" } }, {})).toEqual(["Q1ii (stored A, blind A, tick B)"]);
    expect(tickDisputes(p, { answers: { Q1i: "C", Q1ii: "A" }, ticks: { Q1ii: "B" } }, { Q1ii: { answer: "A", note: "the tick is wrong" } })).toEqual([]);
    expect(tickDisputes(p, { answers: { Q1i: "D", Q1ii: "A" } }, {})).toEqual(["Q1i (stored C, blind D, tick -)"]);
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
    const qs: MpQuestion[] = [];
    for (let i = 1; i <= 35; i++) {
      qs.push(written({ ref: `Q${i}`, questionNumber: String(i) }));
      qs.push(written({ ref: `Q${i}OR`, questionNumber: `${i} (OR)`, alternativeTo: `Q${i}` }));
    }
    const r = mpManifest(paper(qs));
    if (!r.ok) throw new Error(r.reason);
    expect(r.manifest.totalMarks).toBe(70);
    expect(r.manifest.durationMinutes).toBe(180);
    expect(r.manifest.slug).toBe("2026-265307-a");
    // A lettered paper code (2023's U618, 2024's I0768) is lowercased too: a slug is lowercase only.
    const lettered = mpManifest(paper(qs, { paper: "U618-B", year: 2023 }));
    if (!lettered.ok) throw new Error(lettered.reason);
    expect(lettered.manifest.slug).toBe("2023-u618-b");
    const short = mpManifest(paper(qs.slice(2)));
    expect(short.ok).toBe(false);
  });
});
