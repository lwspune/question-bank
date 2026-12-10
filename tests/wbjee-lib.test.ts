import { describe, expect, it } from "vitest";
import {
  applyOverrides,
  bengaliOf,
  keyFromAnswers,
  keyFromSet,
  planWbPaper,
  sectionOf,
  wbSitting,
  type WbPaper,
  type WbQuestion,
} from "../scripts/wbjee/lib";

describe("wbSitting", () => {
  it("names a Mathematics paper", () => {
    expect(wbSitting("2024-maths")).toMatchObject({
      year: 2024,
      paper: "maths",
      label: "Mathematics",
      sourceFile: "WBJEE 2024 Mathematics",
      mockSlug: "wbjee-2024-maths",
      mockTitle: "WBJEE 2024 Mathematics",
      total: 75,
    });
  });

  it("names a Physics and Chemistry paper", () => {
    expect(wbSitting("2019-pc")).toMatchObject({
      year: 2019,
      paper: "pc",
      label: "Physics and Chemistry",
      sourceFile: "WBJEE 2019 Physics and Chemistry",
      mockSlug: "wbjee-2019-physics-chemistry",
      total: 80,
    });
  });

  it("refuses a paper the config does not list", () => {
    expect(() => wbSitting("2021-maths")).toThrow(/unknown WBJEE paper/);
    expect(() => wbSitting("2024-physics")).toThrow(/unknown WBJEE paper/);
  });
});

describe("sectionOf: the subject and category of a printed question number", () => {
  it("splits Mathematics into categories 1-3", () => {
    expect(sectionOf("maths", 1)).toEqual({ subject: "Mathematics", category: 1 });
    expect(sectionOf("maths", 50)).toEqual({ subject: "Mathematics", category: 1 });
    expect(sectionOf("maths", 51)).toEqual({ subject: "Mathematics", category: 2 });
    expect(sectionOf("maths", 66)).toEqual({ subject: "Mathematics", category: 3 });
    expect(sectionOf("maths", 75)).toEqual({ subject: "Mathematics", category: 3 });
  });

  it("splits Physics (1-40) and Chemistry (41-80), each 30 / 5 / 5", () => {
    expect(sectionOf("pc", 30)).toEqual({ subject: "Physics", category: 1 });
    expect(sectionOf("pc", 35)).toEqual({ subject: "Physics", category: 2 });
    expect(sectionOf("pc", 40)).toEqual({ subject: "Physics", category: 3 });
    expect(sectionOf("pc", 41)).toEqual({ subject: "Chemistry", category: 1 });
    expect(sectionOf("pc", 75)).toEqual({ subject: "Chemistry", category: 2 });
    expect(sectionOf("pc", 80)).toEqual({ subject: "Chemistry", category: 3 });
  });

  it("throws outside the paper", () => {
    expect(() => sectionOf("maths", 76)).toThrow();
    expect(() => sectionOf("pc", 0)).toThrow();
  });
});

describe("keyFromSet: one booklet set's column of WBJEEB's final key", () => {
  const maths = (cells: Record<number, string>) => {
    const col: Record<string, string> = {};
    for (let n = 1; n <= 75; n++) col[String(n)] = cells[n] ?? "A";
    return col;
  };

  it("keys categories 1-2 as single-correct and category 3 as multiple-select", () => {
    const key = keyFromSet("2024-maths", maths({ 1: "C", 51: "D", 66: "AC", 67: "B" }));
    const at = (n: number) => key.answers.find((a) => a.n === n);
    expect(at(1)).toEqual({ n: 1, type: "MCQ", value: "C" });
    expect(at(51)).toEqual({ n: 51, type: "MCQ", value: "D" });
    expect(at(66)).toEqual({ n: 66, type: "MSQ", sets: [["A", "C"]] });
    expect(at(67)).toEqual({ n: 67, type: "MSQ", sets: [["B"]] });
    expect(key.answers).toHaveLength(75);
  });

  it("keys a withdrawn question (W) as cancelled, with WBJEEB's reason", () => {
    const key = keyFromSet("2024-maths", maths({ 5: "W", 70: "W" }));
    const at = (n: number) => key.answers.find((a) => a.n === n);
    expect(at(5)).toMatchObject({ n: 5, type: "MCQ" });
    expect(at(5)).toHaveProperty("cancelled");
    expect((at(5) as { cancelled: string }).cancelled).toMatch(/WBJEEB withdrew/);
    expect(at(70)).toMatchObject({ n: 70, type: "MSQ" });
    expect(at(70)).toHaveProperty("cancelled");
  });

  it("keeps a second accepted letter on a single-correct question as `also`", () => {
    const key = keyFromSet("2024-maths", maths({ 3: "AB" }));
    expect(key.answers.find((a) => a.n === 3)).toEqual({ n: 3, type: "MCQ", value: "A", also: ["B"] });
  });

  it("refuses a column that does not cover the paper", () => {
    expect(() => keyFromSet("2024-maths", { "1": "A" })).toThrow(/75/);
  });
});

const q = (n: number, extra: Partial<WbQuestion> = {}): WbQuestion => {
  const { subject, category } = sectionOf("maths", n);
  return {
    n,
    type: category === 3 ? "MSQ" : "MCQ",
    text: `Question ${n}`,
    options: ["A", "B", "C", "D"].map((label) => ({ label, text: `${label}${n}` })),
    figure: false,
    subject,
    chapter: "Determinants",
    subtopic: "Determinants",
    difficulty: "Easy",
    solution: category === 3 ? "Work. **Answer: (A), (C)**" : "Work. **Answer: (A)**",
    bn: { text: `প্রশ্ন ${n}`, options: [null, null, null, null] },
    ...extra,
  };
};

describe("applyOverrides: our key where WBJEEB's is plainly wrong", () => {
  const base = keyFromSet(
    "2024-maths",
    Object.fromEntries(Array.from({ length: 75 }, (_, i) => [String(i + 1), i + 1 >= 66 ? "AC" : "A"])),
  );

  it("replaces a single-correct key and records what WBJEEB printed", () => {
    const { key, issues, changed } = applyOverrides(base, [q(2, { keyOverride: "B", defect: "WBJEEB's key marks (A)." })]);
    expect(issues).toEqual([]);
    expect(changed).toEqual(["Q2: A -> B"]);
    expect(key.answers.find((a) => a.n === 2)).toEqual({ n: 2, type: "MCQ", value: "B", printed: "WBJEEB keyed A" });
  });

  it("replaces a multiple-select key", () => {
    const { key, changed } = applyOverrides(base, [q(68, { keyOverride: ["A", "B", "C"], defect: "WBJEEB's key marks (A), (C)." })]);
    expect(changed).toEqual(["Q68: A, C -> A, B, C"]);
    expect(key.answers.find((a) => a.n === 68)).toEqual({ n: 68, type: "MSQ", sets: [["A", "B", "C"]], printed: "WBJEEB keyed A, C" });
  });

  it("refuses an override without a defect, or one that repeats the key", () => {
    expect(applyOverrides(base, [q(2, { keyOverride: "B" })]).issues).toEqual(["Q2: keyOverride without a defect notice"]);
    expect(applyOverrides(base, [q(2, { keyOverride: "A", defect: "x." })]).issues).toEqual(["Q2: keyOverride repeats WBJEEB's key A"]);
    expect(applyOverrides(base, [q(68, { keyOverride: ["C", "A"], defect: "x." })]).issues).toEqual(["Q68: keyOverride repeats WBJEEB's key A, C"]);
  });
});

describe("keyFromAnswers: a year with no published key (2019, 2020)", () => {
  it("keys each question from its derived answer", () => {
    const key = keyFromAnswers("2019-maths", [q(1, { answer: "B" }), q(66, { answer: ["A", "D"] })]);
    expect(key.answers).toEqual([
      { n: 1, type: "MCQ", value: "B" },
      { n: 66, type: "MSQ", sets: [["A", "D"]] },
    ]);
  });

  it("refuses a question with no answer, or the wrong shape for its category", () => {
    expect(() => keyFromAnswers("2019-maths", [q(1)])).toThrow(/Q1: no answer/);
    expect(() => keyFromAnswers("2019-maths", [q(1, { answer: ["A", "B"] })])).toThrow(/Q1: category 1/);
    expect(() => keyFromAnswers("2019-maths", [q(66, { answer: "A" })])).toThrow(/Q66: category 3/);
  });

  it("refuses a keyed year", () => {
    expect(() => keyFromAnswers("2024-maths", [q(1, { answer: "B" })])).toThrow(/has WBJEEB's key/);
  });
});

describe("bengaliOf", () => {
  it("drops the options printed once", () => {
    expect(bengaliOf(q(1, { bn: { text: "প্রশ্ন", options: [null, "দুই", " ", null] } }))).toEqual({
      text: "প্রশ্ন",
      options: [{ label: "B", text: "দুই" }],
    });
  });

  it("is null for a question printed in English only", () => {
    expect(bengaliOf(q(1, { bn: undefined, bnMissing: "printed once" }))).toBeNull();
  });
});

describe("planWbPaper", () => {
  const paper = (qs: WbQuestion[]): WbPaper => ({ year: 2024, questions: qs });
  const all = () => Array.from({ length: 75 }, (_, i) => q(i + 1));
  const key = () => keyFromSet("2024-maths", Object.fromEntries(Array.from({ length: 75 }, (_, i) => [String(i + 1), i + 1 >= 66 ? "AC" : "A"])));

  it("plans a whole paper: categories 1-2 as MCQ, category 3 as MSQ", () => {
    const plan = planWbPaper("2024-maths", paper(all()), key());
    expect(plan.issues).toEqual([]);
    expect(plan.rows).toHaveLength(75);
    expect(plan.rows.filter((r) => r.format === "msq")).toHaveLength(10);
  });

  it("refuses a short paper, a wrong type, a wrong subject, a chapter off the catalog and a missing Bengali", () => {
    const qs = all();
    qs[0] = q(1, { type: "MSQ" });
    qs[1] = q(2, { subject: "Physics" });
    qs[2] = q(3, { chapter: "Nowhere" });
    qs[3] = q(4, { bn: undefined });
    const plan = planWbPaper("2024-maths", paper(qs.slice(0, 74)), key());
    expect(plan.issues).toEqual(
      expect.arrayContaining([
        "Q1: category 1 is single-correct, the transcription says MSQ",
        "Q2: subject is Physics, the section is Mathematics",
        'Q3: chapter "Nowhere" is not a WBJEE Mathematics chapter',
        "Q4: no Bengali",
        "the paper has 75 questions, the transcription 74",
      ]),
    );
    expect(plan.rows.map((r) => r.n)).not.toContain(1);
  });

  it("refuses a dash in the Bengali", () => {
    const qs = all();
    qs[4] = q(5, { bn: { text: "এক – দুই", options: [null, null, null, null] } });
    expect(planWbPaper("2024-maths", paper(qs), key()).issues).toContain("Q5: Bengali holds a dash");
  });
});
