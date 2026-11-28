import { describe, expect, it } from "vitest";
import { mergeBands, type BandQuestion, type Catalog } from "../scripts/ctet/merge-lib";

const CATALOG: Catalog = {
  "Child Development and Pedagogy": { "Child Development": ["Principles of Development"] },
  Mathematics: { Measurement: ["Time"], "Pedagogy of Mathematics": ["Error Analysis"] },
  "English Language": { "Reading Comprehension": ["Prose Passage"] },
  "Hindi Language": { "Reading Comprehension": ["Prose Passage"] },
};

const hi = { stem: "प्रश्न", options: ["क", "ख", "ग", "घ"] };
const cdp = (n: number, extra: Partial<BandQuestion> = {}): BandQuestion => ({
  section: "cdp",
  number: n,
  stem: `Question ${n} about development ?`,
  options: ["a", "b", "c", "d"],
  hi,
  subject: "Child Development and Pedagogy",
  chapter: "Child Development",
  subtopic: "Principles of Development",
  difficulty: "EASY",
  flags: [],
  ...extra,
});

/** Only CDP 1-2 are expected in these small cases. */
const EXPECT = { cdp: [1, 2] as [number, number] };

describe("mergeBands", () => {
  it("passes a clean band and keeps one copy of a question two bands both transcribed", () => {
    const r = mergeBands([[cdp(1), cdp(2)], [cdp(2)]], CATALOG, EXPECT);
    expect(r.errors).toEqual([]);
    expect(r.questions.map((q) => q.number)).toEqual([1, 2]);
  });

  it("refuses a missing question and two bands that disagree on one", () => {
    expect(mergeBands([[cdp(1)]], CATALOG, EXPECT).errors).toContain("cdp:2 missing");
    const r = mergeBands([[cdp(1), cdp(2)], [cdp(2, { stem: "Different text ?" })]], CATALOG, EXPECT);
    expect(r.errors.join("\n")).toMatch(/cdp:2 transcribed differently in two bands/);
  });

  it("refuses the wrong shape for the section", () => {
    const r = mergeBands(
      [
        [
          cdp(1, { hi: undefined }),
          cdp(2, { options: ["a", "b", ""] }),
          { ...cdp(91), section: "english-l1", subject: "English Language", chapter: "Reading Comprehension" },
          { section: "hindi-l1", number: 92, hi, subject: "Hindi Language", chapter: "Reading Comprehension", subtopic: "Prose Passage", difficulty: "EASY", flags: [], stem: "English here" },
        ],
      ],
      CATALOG,
      { cdp: [1, 2], "english-l1": [91, 91], "hindi-l1": [92, 92] }
    );
    const e = r.errors.join("\n");
    expect(e).toMatch(/cdp:1 needs its Hindi/);
    expect(e).toMatch(/cdp:2 needs 4 non-blank options/);
    expect(e).toMatch(/english-l1:91 is English only/);
    expect(e).toMatch(/hindi-l1:92 is Hindi only/);
  });

  it("refuses a subject or chapter that is not in the catalog", () => {
    const r = mergeBands([[cdp(1, { chapter: "Child Psychology" }), cdp(2, { subject: "Pedagogy" })]], CATALOG, EXPECT);
    expect(r.errors.join("\n")).toMatch(/cdp:1 chapter "Child Psychology" is not under/);
    expect(r.errors.join("\n")).toMatch(/cdp:2 subject "Pedagogy" is not in the catalog/);
  });

  it("refuses unbalanced maths, a table without its separator row, and a FIGURE flag without a figure", () => {
    const r = mergeBands(
      [
        [
          cdp(1, { stem: "Find \\(\\frac{1}{2} + x" }),
          cdp(2, { stem: "Read the table :\n| a | b |\n| 1 | 2 |", flags: ["FIGURE"] }),
        ],
      ],
      CATALOG,
      EXPECT
    );
    const e = r.errors.join("\n");
    expect(e).toMatch(/cdp:1 unbalanced \\\( \\\)/);
    expect(e).toMatch(/cdp:2 pipe table without its \|---\| separator row/);
    expect(e).toMatch(/cdp:2 FIGURE flag without a figure/);
  });

  it("writes a middle-dot decimal (2·5) with a plain point, in every field, passages filled from the PDF included", () => {
    const drafts = new Map([["cdp:2", { stem: "Question 2 about development ?", contextLines: ["It cost 2·5 lakh."] }]]);
    const r = mergeBands(
      [[cdp(1, { options: ["2·5", "6", "7", "8"], hi: { stem: "मान 3·75 है", options: ["क", "ख", "ग", "घ"] } }), cdp(2, { context: "@draft" })]],
      CATALOG,
      EXPECT,
      drafts
    );
    expect(r.errors).toEqual([]);
    const by = new Map(r.questions.map((q) => [q.number, q]));
    expect(by.get(1)!.options![0]).toBe("2.5");
    expect(by.get(1)!.hi!.stem).toBe("मान 3.75 है");
    expect(by.get(2)!.context).toBe("It cost 2.5 lakh.");
    // and a non-breaking hyphen (U+2011) becomes a plain one
    const h = mergeBands([[cdp(1, { stem: "a well‑known fact ?" }), cdp(2)]], CATALOG, EXPECT);
    expect(h.questions[0].stem).toBe("a well-known fact ?");
  });

  it("writes the danda without the print's thin space before it, so every band reads the same", () => {
    const r = mergeBands(
      [[cdp(1, { hi: { stem: "विकास क्या है ।", options: ["क ।", "ख।", "ग", "घ"], context: "पाठ ।" } }), cdp(2)]],
      CATALOG,
      EXPECT
    );
    const q = r.questions.find((x) => x.number === 1)!;
    expect(q.hi!.stem).toBe("विकास क्या है।");
    expect(q.hi!.options).toEqual(["क।", "ख।", "ग", "घ"]);
    expect(q.hi!.context).toBe("पाठ।");
  });

  it("writes a colon used as a visarga (क्रमश:, अन्त:क्रिया) as ः, but leaves a real colon alone", () => {
    const r = mergeBands(
      [
        [
          cdp(1, {
            hi: {
              stem: "क्रमश: अन्त:क्रिया और सामान्यत: पुन: होती है:",
              options: ["प्राय:", "स्वत: ही", "उत्तर चुनें:", "छ: बार"],
            },
          }),
          cdp(2),
        ],
      ],
      CATALOG,
      EXPECT
    );
    const q = r.questions.find((x) => x.number === 1)!;
    expect(q.hi!.stem).toBe("क्रमशः अन्तःक्रिया और सामान्यतः पुनः होती है:");
    expect(q.hi!.options).toEqual(["प्रायः", "स्वतः ही", "उत्तर चुनें:", "छः बार"]);
  });

  it("warns, without refusing, where the English moved far from the PDF's own text", () => {
    const drafts = new Map([
      ["cdp:1", { stem: "Question 1 about development ?" }],
      ["cdp:2", { stem: "Which method of teaching place value suits a class of eight-year-olds best ?" }],
    ]);
    const r = mergeBands([[cdp(1), cdp(2)]], CATALOG, EXPECT, drafts);
    expect(r.errors).toEqual([]);
    expect(r.warnings.join("\n")).toMatch(/cdp:2 English differs from the PDF text/);
    expect(r.warnings.join("\n")).not.toMatch(/cdp:1/);
  });

  it("fills an '@draft' passage from the PDF's own lines: prose joined, a poem line by line", () => {
    const eng = (n: number, extra: Partial<BandQuestion>): BandQuestion => ({
      ...cdp(n),
      section: "english-l1",
      hi: undefined,
      subject: "English Language",
      chapter: "Reading Comprehension",
      ...extra,
    });
    const drafts = new Map([
      ["english-l1:91", { stem: "Question 91 about development ?", contextLines: ["The rain came", "down on the hill."] }],
      ["english-l1:92", { stem: "Question 92 about development ?", contextLines: ["I wandered lonely", "as a cloud"] }],
    ]);
    const r = mergeBands(
      [[eng(91, { context: "@draft" }), eng(92, { context: "@draft", contextPoem: true }), eng(93, { context: "@draft" })]],
      CATALOG,
      { "english-l1": [91, 93] },
      drafts
    );
    const by = new Map(r.questions.map((q) => [q.number, q]));
    expect(by.get(91)!.context).toBe("The rain came down on the hill.");
    expect(by.get(92)!.context).toBe("I wandered lonely\nas a cloud");
    expect(by.get(92)).not.toHaveProperty("contextPoem");
    expect(r.errors).toContain("english-l1:93 context is @draft but the PDF text has no passage for it");
  });

  it("a Hindi passage typed once is carried to the next questions marked '@prev'", () => {
    const hin = (n: number, context?: string): BandQuestion => ({
      section: "hindi-l1",
      number: n,
      hi: { stem: `प्रश्न ${n}`, options: ["क", "ख", "ग", "घ"], ...(context ? { context } : {}) },
      subject: "Hindi Language",
      chapter: "Reading Comprehension",
      flags: [],
    });
    const r = mergeBands([[hin(91, "गद्यांश का पाठ"), hin(92, "@prev")], [hin(93, "@prev")]], CATALOG, { "hindi-l1": [91, 93] });
    expect(r.errors).toEqual([]);
    expect(r.questions.map((q) => q.hi!.context)).toEqual(["गद्यांश का पाठ", "गद्यांश का पाठ", "गद्यांश का पाठ"]);
    const bad = mergeBands([[hin(91, "@prev")]], CATALOG, { "hindi-l1": [91, 91] });
    expect(bad.errors).toContain("hindi-l1:91 hi.context is @prev but no earlier question carries a passage");
  });
});
