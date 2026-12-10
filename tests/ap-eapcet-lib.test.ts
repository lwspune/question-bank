import { describe, expect, it } from "vitest";
import { deriveApEapcetSittings, deriveTsEapcetSittings } from "../scripts/mocks/apEapcetSittings";
import { apEapcetPaper, eapcetPaper } from "../src/lib/mocks/blueprints";
import { applyOverrides, apSitting, keyFromManifest, planApPaper, sectionOf, teluguOf, type ApPaper, type ApQuestion } from "../scripts/ap-eapcet/lib";

const q = (n: number, over: Partial<ApQuestion> = {}): ApQuestion => ({
  n,
  type: "MCQ",
  text: `Question ${n}`,
  options: ["A", "B", "C", "D"].map((label) => ({ label, text: `${label}${n}` })),
  figure: false,
  subject: sectionOf("engineering", n),
  chapter: n <= 80 ? "Matrices" : n <= 120 ? "Laws of Motion" : "Equilibrium",
  subtopic: "General",
  difficulty: "MODERATE",
  solution: "Worked.\n\n**Answer: (A)**",
  te: { text: `ప్రశ్న ${n}`, options: [null, null, null, null] },
  ...over,
});
const paper = (qs: ApQuestion[]): ApPaper => ({ year: 2026, questions: qs });
const full = () => paper(Array.from({ length: 160 }, (_, i) => q(i + 1)));
const keyAllA = () => keyFromManifest(Array.from({ length: 160 }, (_, i) => ({ n: i + 1, correct: [1] }))).key;

describe("apSitting", () => {
  it("names an Engineering shift", () => {
    expect(apSitting("2026-0512-s1")).toMatchObject({
      stream: "engineering",
      examName: "AP EAPCET Engineering",
      year: 2026,
      sourceFile: "AP EAPCET 2026 Engineering, 12 May Shift 1",
      pyqNote: "12 May Shift 1",
      mockSlug: "ap-eapcet-engineering-2026-05-12-s1",
      mockTitle: "AP EAPCET 2026 Engineering, 12 May Shift 1",
    });
  });

  it("names an Agriculture and Pharmacy shift", () => {
    expect(apSitting("2026-0520-s2")).toMatchObject({
      stream: "agriculture",
      examName: "AP EAPCET Agriculture and Pharmacy",
      sourceFile: "AP EAPCET 2026 Agriculture and Pharmacy, 20 May Shift 2",
      mockSlug: "ap-eapcet-agriculture-2026-05-20-s2",
    });
  });

  it("refuses a paper APSCHE did not post", () => {
    expect(() => apSitting("2026-0516-s1")).toThrow(/unknown AP EAPCET paper/);
  });
});

describe("sectionOf", () => {
  it("reads the subject from the question number, 1-160 straight through", () => {
    expect([1, 80, 81, 120, 121, 160].map((n) => sectionOf("engineering", n))).toEqual([
      "Mathematics", "Mathematics", "Physics", "Physics", "Chemistry", "Chemistry",
    ]);
    expect([40, 41, 81, 160].map((n) => sectionOf("agriculture", n))).toEqual(["Botany", "Zoology", "Physics", "Chemistry"]);
    expect(() => sectionOf("engineering", 161)).toThrow();
  });
});

describe("keyFromManifest", () => {
  it("turns the ticked option 1-4 into a letter", () => {
    const { key, issues } = keyFromManifest([{ n: 1, correct: [3] }, { n: 2, correct: [1] }]);
    expect(issues).toEqual([]);
    expect(key.answers).toEqual([{ n: 1, type: "MCQ", value: "C" }, { n: 2, type: "MCQ", value: "A" }]);
  });

  it("names a question with no tick or two", () => {
    const { key, issues } = keyFromManifest([{ n: 7, correct: [] }, { n: 8, correct: [2, 4] }]);
    expect(key.answers).toEqual([]);
    expect(issues).toEqual(["Q7: no option is ticked", "Q8: 2 options are ticked"]);
  });
});

describe("planApPaper", () => {
  it("plans a whole, clean paper", () => {
    const plan = planApPaper("2026-0512-s1", full(), keyAllA());
    expect(plan.issues).toEqual([]);
    expect(plan.rows).toHaveLength(160);
  });

  it("refuses a short paper, a wrong section and an unknown chapter", () => {
    const qs = full().questions.slice(0, 159);
    qs[0] = q(1, { subject: "Physics" });
    qs[90] = q(91, { chapter: "Vedic Maths" });
    const plan = planApPaper("2026-0512-s1", paper(qs), keyAllA());
    expect(plan.issues).toEqual(
      expect.arrayContaining([
        "Q1: subject is Physics, the section is Mathematics",
        'Q91: chapter "Vedic Maths" is not an AP EAPCET Physics chapter',
        "the paper has 160 questions, the transcription 159",
      ]),
    );
  });

  it("refuses a question whose Telugu is missing or misshapen", () => {
    const qs = full().questions;
    qs[4] = q(5, { te: undefined });
    qs[5] = q(6, { te: { text: " ", options: [null, null, null, null] } });
    qs[6] = q(7, { te: { text: "ప్రశ్న", options: [null, null] } });
    const plan = planApPaper("2026-0512-s1", paper(qs), keyAllA());
    expect(plan.issues).toEqual(
      expect.arrayContaining(["Q5: no Telugu", "Q6: no Telugu", "Q7: Telugu options must be 4 (null where the option is printed once)"]),
    );
  });

  it("accepts a question APSCHE printed in English only when it says so", () => {
    const qs = full().questions;
    qs[9] = q(10, { te: undefined, teMissing: "printed in English only" });
    expect(planApPaper("2026-0512-s1", paper(qs), keyAllA()).issues).toEqual([]);
  });
});

describe("teluguOf", () => {
  it("keeps only the options printed in Telugu", () => {
    expect(teluguOf(q(1, { te: { text: "ప్రశ్న", options: ["ఒకటి", null, "మూడు", null] } }))).toEqual({
      text: "ప్రశ్న",
      options: [
        { label: "A", text: "ఒకటి" },
        { label: "C", text: "మూడు" },
      ],
    });
    expect(teluguOf(q(1, { te: undefined, teMissing: "x" }))).toBeNull();
  });
});

describe("AP EAPCET mocks", () => {
  it("builds one sitting per committed shift, newest first", () => {
    expect(deriveApEapcetSittings(["2026-0512-s1", "2026-0512-s2", "2026-0519-s1"]).map((s) => [s.key, s.stream, s.slug])).toEqual([
      ["2026-0519-s1", "agriculture", "ap-eapcet-agriculture-2026-05-19-s1"],
      ["2026-0512-s2", "engineering", "ap-eapcet-engineering-2026-05-12-s2"],
      ["2026-0512-s1", "engineering", "ap-eapcet-engineering-2026-05-12-s1"],
    ]);
  });

  it("prints each stream's sections at the printed size, 160 marks in 3 hours", () => {
    for (const stream of ["engineering", "agriculture"] as const) {
      const bp = apEapcetPaper(stream);
      expect(bp.sections.reduce((t, s) => t + (s.count ?? 0), 0)).toBe(160);
      expect(bp.durationSecs).toBe(180 * 60);
      expect(bp.marking).toEqual({ correct: 1, wrong: 0 });
    }
    expect(apEapcetPaper("agriculture").sections.map((s) => s.label)).toEqual(["Botany", "Zoology", "Physics", "Chemistry"]);
  });
});

describe("applyOverrides", () => {
  it("keys our letter where the tick is wrong, naming the tick", () => {
    const tick = keyFromManifest([{ n: 1, correct: [2] }, { n: 2, correct: [1] }]).key;
    const out = applyOverrides(tick, [q(1, { keyOverride: "D", defect: "APSCHE ticked B." }), q(2)]);
    expect(out.issues).toEqual([]);
    expect(out.changed).toEqual(["Q1: B -> D"]);
    expect(out.key.answers[0]).toEqual({ n: 1, type: "MCQ", value: "D", printed: "APSCHE ticked B" });
    expect(out.key.answers[1]).toEqual({ n: 2, type: "MCQ", value: "A" });
  });

  it("refuses an override with no notice, or one that repeats the tick", () => {
    const tick = keyFromManifest([{ n: 1, correct: [2] }]).key;
    expect(applyOverrides(tick, [q(1, { keyOverride: "D" })]).issues).toEqual(["Q1: keyOverride without a defect notice"]);
    expect(applyOverrides(tick, [q(1, { keyOverride: "B", defect: "x" })]).issues).toEqual(["Q1: keyOverride repeats APSCHE's tick B"]);
  });
});

/**
 * TS EAPCET (TGCHE, Telangana) rides the same lane: the same TCS master paper, 160 questions in
 * the same sections, the same Telugu. Its papers are "ts-<year>-<MMDD>-s<shift>".
 */
describe("a TS EAPCET paper", () => {
  it("names an Engineering shift, with TGCHE as the key's authority", () => {
    expect(apSitting("ts-2026-0509-s1")).toMatchObject({
      board: "ts",
      authority: "TGCHE",
      stream: "engineering",
      examName: "TS EAPCET Engineering",
      year: 2026,
      month: "May",
      sourceFile: "TS EAPCET 2026 Engineering, 9 May Shift 1",
      pyqNote: "9 May Shift 1",
      mockSlug: "ts-eapcet-engineering-2026-05-09-s1",
      mockTitle: "TS EAPCET 2026 Engineering, 9 May Shift 1",
    });
    expect(apSitting("2026-0512-s1")).toMatchObject({ board: "ap", authority: "APSCHE", month: "May" });
  });

  it("names a 2025 Agriculture and Pharmacy shift held in April", () => {
    expect(apSitting("ts-2025-0429-s2")).toMatchObject({
      stream: "agriculture",
      examName: "TS EAPCET Agriculture and Pharmacy",
      year: 2025,
      month: "April",
      sourceFile: "TS EAPCET 2025 Agriculture and Pharmacy, 29 April Shift 2",
      mockSlug: "ts-eapcet-agriculture-2025-04-29-s2",
    });
  });

  it("refuses a shift TGCHE did not hold", () => {
    expect(() => apSitting("ts-2026-0512-s1")).toThrow(/unknown TS EAPCET paper/);
  });

  it("plans a whole paper and names TS EAPCET in its refusals", () => {
    expect(planApPaper("ts-2026-0509-s1", full(), keyAllA()).issues).toEqual([]);
    const qs = full().questions;
    qs[90] = q(91, { chapter: "Vedic Maths" });
    expect(planApPaper("ts-2026-0509-s1", paper(qs), keyAllA()).issues).toContain('Q91: chapter "Vedic Maths" is not a TS EAPCET Physics chapter');
  });

  it("keys a manifest in its paper's year", () => {
    expect(keyFromManifest([{ n: 1, correct: [2] }], 2025).key).toEqual({ year: 2025, answers: [{ n: 1, type: "MCQ", value: "B" }] });
  });

  it("names TGCHE's tick in an override", () => {
    const tick = keyFromManifest([{ n: 1, correct: [2] }]).key;
    const out = applyOverrides(tick, [q(1, { keyOverride: "D", defect: "TGCHE ticked B." })], "TGCHE");
    expect(out.key.answers[0]).toEqual({ n: 1, type: "MCQ", value: "D", printed: "TGCHE ticked B" });
    expect(applyOverrides(tick, [q(1, { keyOverride: "B", defect: "x" })], "TGCHE").issues).toEqual(["Q1: keyOverride repeats TGCHE's tick B"]);
  });

  it("builds one mock per committed shift, newest first, on TS EAPCET's own blueprints", () => {
    expect(deriveTsEapcetSittings(["ts-2025-0429-s1", "ts-2026-0509-s1", "ts-2026-0504-s2"]).map((s) => [s.key, s.stream, s.slug])).toEqual([
      ["ts-2026-0509-s1", "engineering", "ts-eapcet-engineering-2026-05-09-s1"],
      ["ts-2026-0504-s2", "agriculture", "ts-eapcet-agriculture-2026-05-04-s2"],
      ["ts-2025-0429-s1", "agriculture", "ts-eapcet-agriculture-2025-04-29-s1"],
    ]);
    const bp = eapcetPaper("ts", "engineering");
    expect(bp).toMatchObject({ code: "ts-eapcet-engineering", examName: "TS EAPCET Engineering", examSlug: "ts-eapcet-engineering", durationSecs: 180 * 60, marking: { correct: 1, wrong: 0 } });
    expect(eapcetPaper("ts", "agriculture")).toMatchObject({ examName: "TS EAPCET Agriculture and Pharmacy", paperLabel: "TS EAPCET Agriculture & Pharmacy" });
    expect(eapcetPaper("ap", "engineering")).toEqual(apEapcetPaper("engineering"));
  });
});
