import { describe, it, expect } from "vitest";
import {
  sourceFileFor,
  pyqNoteFor,
  paperIssues,
  buildRows,
  keyDisputes,
  klManifest,
  blockRefs,
  type KlPaper,
  type KlQuestion,
} from "../scripts/dhse-12/lib";
import { PAPERS } from "../scripts/dhse-12/config";

const catalog = new Map<string, string[]>([
  ["Electric Charges and Fields", ["Electric Flux", "Gauss's Law"]],
  ["Current Electricity", ["Ohm's Law"]],
]);

const mcq = (over: Partial<KlQuestion> = {}): KlQuestion => ({
  ref: "Q1",
  questionNumber: "1",
  section: "1",
  marks: 1,
  format: "mcq",
  chapter: "Electric Charges and Fields",
  subtopic: "Electric Flux",
  difficulty: "EASY",
  stem: "The SI unit of electric flux",
  options: [
    { label: "A", text: "\\(\\mathrm{NC^{-1}}\\)" },
    { label: "B", text: "NmC" },
    { label: "C", text: "\\(\\mathrm{Nm^2C^{-1}}\\)" },
    { label: "D", text: "\\(\\mathrm{Nm^2C}\\)" },
  ],
  answer: "C",
  solution: "Flux is field times area, \\(\\Phi_E = EA\\), so its unit is \\(\\mathrm{NC^{-1}\\,m^2 = Nm^2C^{-1}}\\).",
  ml: {
    stem: "ഇലക്ട്രിക് ഫ്ലക്സിന്റെ SI യൂണിറ്റ്",
    options: ["\\(\\mathrm{NC^{-1}}\\)", "NmC", "\\(\\mathrm{Nm^2C^{-1}}\\)", "\\(\\mathrm{Nm^2C}\\)"],
  },
  ...over,
});

const written = (over: Partial<KlQuestion> = {}): KlQuestion => ({
  ref: "Q2",
  questionNumber: "2",
  section: "2",
  marks: 2,
  format: "subjective",
  chapter: "Current Electricity",
  subtopic: "Ohm's Law",
  difficulty: "EASY",
  stem: "State Ohm's law.",
  solution: "At constant temperature, the current through a conductor is proportional to the potential difference across it: \\(V = IR\\).",
  ml: { stem: "ഓമിന്റെ നിയമം പ്രസ്താവിക്കുക." },
  ...over,
});

const paper = (questions: KlQuestion[], over: Partial<KlPaper> = {}): KlPaper => ({
  code: "524",
  year: 2024,
  subject: "physics",
  pages: 7,
  mlPrinted: true,
  blocks: [
    { key: "1", first: 1, last: 1, attempt: 1 },
    { key: "2", first: 2, last: 2, attempt: 1 },
  ],
  questions,
  ...over,
});

describe("dhse-12 config", () => {
  it("names twelve papers, Biology 2026 in two files", () => {
    expect(Object.keys(PAPERS)).toHaveLength(12);
    expect(PAPERS["2026-226"].files).toHaveLength(2);
  });
});

describe("dhse-12 ids", () => {
  it("source file and note carry the printed code", () => {
    const p = paper([mcq()]);
    expect(sourceFileFor(p)).toBe("dhse-12-pyq-2024-524");
    expect(pyqNoteFor(p)).toBe("SY-524");
  });
});

describe("dhse-12 paperIssues", () => {
  it("a good bilingual paper has no issues", () => {
    expect(paperIssues(paper([mcq(), written()]), catalog)).toEqual([]);
  });

  it("allows a three-option MCQ", () => {
    const q = mcq({
      options: [
        { label: "A", text: "Zero" },
        { label: "B", text: "Half" },
        { label: "C", text: "Twice" },
      ],
      answer: "A",
      ml: { stem: "ചാലകത്തിനകത്തെ ഫീൽഡ്", options: ["പൂജ്യം", "പകുതി", "രണ്ട് മടങ്ങ്"] },
    });
    expect(paperIssues(paper([q, written()]), catalog)).toEqual([]);
  });

  it("refuses two options, or an answer the options do not have", () => {
    const two = mcq({ options: [{ label: "A", text: "x" }, { label: "B", text: "y" }], answer: "A", ml: { stem: "ചോദ്യം", options: ["x", "y"] } });
    expect(paperIssues(paper([two, written()]), catalog).join()).toMatch(/options A-C or A-D/);
    const d = mcq({ options: mcq().options!.slice(0, 3), answer: "D", ml: { stem: "ചോദ്യം", options: ["a", "b", "c"] } });
    expect(paperIssues(paper([d, written()]), catalog).join()).toMatch(/answer "D" is not one of A, B, C/);
  });

  it("refuses Malayalam in an English field", () => {
    const issues = paperIssues(paper([mcq({ stem: "ഫ്ലക്സ് unit" }), written()]), catalog);
    expect(issues.join()).toMatch(/Q1: stem carries Malayalam, Tamil or Hindi/);
  });

  it("needs the Malayalam of every row when the paper prints it", () => {
    const issues = paperIssues(paper([mcq(), written({ ml: undefined })]), catalog);
    expect(issues).toContain("Q2: no Malayalam (the paper prints it; say why in mlMissing if the scan lost it)");
  });

  it("an English-only paper carries no Malayalam", () => {
    expect(paperIssues(paper([mcq({ ml: undefined }), written({ ml: undefined })], { mlPrinted: false }), catalog)).toEqual([]);
    const issues = paperIssues(paper([mcq(), written({ ml: undefined })], { mlPrinted: false }), catalog);
    expect(issues.join()).toMatch(/Q1: Malayalam on an English-only paper/);
  });

  it("mlMissing excuses a row the scan lost", () => {
    expect(paperIssues(paper([mcq(), written({ ml: undefined, mlMissing: "page 5 torn" })]), catalog)).toEqual([]);
  });

  it("the Malayalam stem must be Malayalam, its options as many as the English", () => {
    const a = paperIssues(paper([mcq({ ml: { stem: "The SI unit", options: mcq().ml!.options } }), written()]), catalog);
    expect(a.join()).toMatch(/Q1: the Malayalam stem has no Malayalam/);
    const b = paperIssues(paper([mcq({ ml: { stem: "യൂണിറ്റ്", options: ["a", "b"] } }), written()]), catalog);
    expect(b.join()).toMatch(/Q1: 2 Malayalam option\(s\) for 4 English/);
    const c = paperIssues(paper([mcq(), written({ ml: { stem: "നിയമം", options: ["a"] } })]), catalog);
    expect(c.join()).toMatch(/Q2: Malayalam options on a written row/);
  });

  it("the Malayalam carries a context exactly when the English does", () => {
    const issues = paperIssues(paper([mcq(), written({ context: "A wire of length 2 m." })]), catalog);
    expect(issues.join()).toMatch(/Q2: the English has a context, the Malayalam none/);
  });

  it("checks LaTeX in the Malayalam too", () => {
    const issues = paperIssues(paper([mcq(), written({ ml: { stem: "നിയമം \\(V = IR" } })]), catalog);
    expect(issues.some((i) => i.startsWith("Q2: Malayalam stem:"))).toBe(true);
  });

  it("a row's section is its printed block, and its number lies inside it", () => {
    const issues = paperIssues(paper([mcq({ section: "2" }), written()]), catalog);
    expect(issues.join()).toMatch(/Q1: question 1 is outside block 2 \(2 to 2\)/);
    const bad = paperIssues(paper([mcq({ section: "9" }), written()]), catalog);
    expect(bad.join()).toMatch(/Q1: section "9" is not a block/);
  });

  it("Biology numbers Botany B and Zoology Z, each block on its part", () => {
    const bot = mcq({ ref: "B1", section: "B1" });
    const zoo = written({ ref: "Z1", questionNumber: "1", section: "Z1" });
    const bio = paper([bot, zoo], {
      subject: "biology",
      blocks: [
        { key: "B1", part: "B", first: 1, last: 1, attempt: 1 },
        { key: "Z1", part: "Z", first: 1, last: 1, attempt: 1 },
      ],
    });
    expect(paperIssues(bio, catalog)).toEqual([]);
    const wrong = paper([mcq({ ref: "Z1", section: "B1" }), zoo], { subject: "biology", blocks: bio.blocks });
    expect(paperIssues(wrong, catalog).join()).toMatch(/Z1: a Z row in block B1/);
  });

  it("refuses a method note in a solution", () => {
    const issues = paperIssues(paper([mcq({ solution: "[Answer from the official DHSE key.] Flux has unit \\(\\mathrm{Nm^2C^{-1}}\\)." }), written()]), catalog);
    expect(issues.join()).toMatch(/method note|solver notes/);
  });
});

describe("dhse-12 keyDisputes", () => {
  const p = paper([mcq(), written()]);
  it("names a stored answer the blind pass or the key disagrees with", () => {
    expect(keyDisputes(p, { answers: { Q1: "C" } }, { answers: { Q1: "C" } }, {})).toEqual([]);
    expect(keyDisputes(p, { answers: { Q1: "B" } }, { answers: { Q1: "C" } }, {})).toEqual(["Q1 (stored C, blind B, key C)"]);
    expect(keyDisputes(p, { answers: { Q1: "C" } }, { answers: { Q1: "D" } }, {})).toEqual(["Q1 (stored C, blind C, key D)"]);
  });
  it("a missing key file is not a dispute; a settled entry clears one", () => {
    expect(keyDisputes(p, { answers: { Q1: "C" } }, null, {})).toEqual([]);
    expect(keyDisputes(p, { answers: { Q1: "C" } }, { answers: { Q1: "D" } }, { Q1: { answer: "C", note: "key misprint" } })).toEqual([]);
  });
});

describe("dhse-12 rows and manifest", () => {
  it("a three-option MCQ becomes three options, one right", () => {
    const q = mcq({ options: mcq().options!.slice(0, 3), answer: "B", ml: { stem: "ചോദ്യം", options: ["a", "b", "c"] } });
    const [row] = buildRows(paper([q, written()]));
    expect(row.options.map((o) => [o.label, o.isCorrect])).toEqual([
      ["A", false],
      ["B", true],
      ["C", false],
    ]);
  });

  it("a block's refs skip the OR alternatives", () => {
    const a = written({ ref: "Q2a", questionNumber: "2 (a)" });
    const b = written({ ref: "Q2b", questionNumber: "2 (b)", alternativeTo: "Q2a" });
    expect(blockRefs(paper([mcq(), a, b]), "2")).toEqual(["Q2a"]);
  });

  it("refuses a paper whose blocks do not reach 60 scores", () => {
    const r = klManifest(paper([mcq(), written()]));
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.reason).toMatch(/can score 3 .* prints 60/);
  });

  it("builds a 60-score paper with a title per block", () => {
    const qs: KlQuestion[] = [];
    const blocks: KlPaper["blocks"] = [];
    // 1-7 any 5 x1, 8-14 any 5 x2, 15-21 any 6 x3, 22-25 any 3 x4, 26-29 any 3 x5 = 60 (SY-524).
    const plan: [number, number, number, number][] = [
      [1, 7, 5, 1],
      [8, 14, 5, 2],
      [15, 21, 6, 3],
      [22, 25, 3, 4],
      [26, 29, 3, 5],
    ];
    plan.forEach(([first, last, attempt, marks], k) => {
      const key = String(k + 1);
      blocks.push({ key, first, last, attempt });
      for (let n = first; n <= last; n++) qs.push(written({ ref: `Q${n}`, questionNumber: String(n), section: key, marks }));
    });
    const r = klManifest(paper(qs, { blocks }));
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.manifest.totalMarks).toBe(60);
    expect(r.manifest.durationMinutes).toBe(120);
    expect(r.manifest.paperCode).toBe("SY-524");
    expect(r.manifest.sections.map((s) => s.title)).toEqual(["1 score each", "2 scores each", "3 scores each", "4 scores each", "5 scores each"]);
    expect(r.manifest.sections[0].note).toBe("Answer any 5 of Q.1 to Q.7");
  });

  it("names Biology's blocks by their part", () => {
    const qs = [mcq({ ref: "B1", section: "B1", marks: 30 }), written({ ref: "Z1", questionNumber: "1", section: "Z1", marks: 30 })];
    const r = klManifest(
      paper(qs, {
        subject: "biology",
        blocks: [
          { key: "B1", part: "B", first: 1, last: 1, attempt: 1 },
          { key: "Z1", part: "Z", first: 1, last: 1, attempt: 1 },
        ],
      })
    );
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.manifest.sections.map((s) => s.title)).toEqual(["Botany: 30 scores each", "Zoology: 30 scores each"]);
  });
});
