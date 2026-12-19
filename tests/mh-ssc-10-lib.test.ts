import { describe, it, expect } from "vitest";
import { buildPaperRecords, answerStyleIssues, figureRepeats, figureAwareHash, type PaperQuestion, type PaperCatalog } from "../scripts/mh-ssc-10/lib";
import { contentHash, subjectiveContentHash } from "../src/lib/upload/hash";

const CAT: PaperCatalog = {
  subjectName: "Algebra",
  chapters: {
    "Quadratic Equations": ["Roots of a Quadratic Equation", "Nature of Roots (Discriminant)"],
    "Arithmetic Progression": ["nth Term of an A.P."],
  },
};

const mcq = (over: Partial<PaperQuestion> = {}): PaperQuestion => ({
  ref: "Q1(A)(i)",
  format: "mcq",
  chapter: "Quadratic Equations",
  subtopic: "Roots of a Quadratic Equation",
  difficulty: "EASY",
  stem: "If 3 is a root of \\(kx^2 - 7x + 12 = 0\\) then \\(k=\\) ____.",
  options: [
    { label: "A", text: "1" },
    { label: "B", text: "-1" },
    { label: "C", text: "3" },
    { label: "D", text: "-3" },
  ],
  answer: "A",
  reviewFlag: true,
  ...over,
});

const subj = (over: Partial<PaperQuestion> = {}): PaperQuestion => ({
  ref: "Q2(B)(i)",
  format: "subjective",
  chapter: "Arithmetic Progression",
  subtopic: "nth Term of an A.P.",
  difficulty: "MODERATE",
  stem: "Find the first term of the sequence \\(t_n = 3n - 2\\).",
  solution: "\\(t_1 = 3(1) - 2 = 1\\).",
  reviewFlag: true,
  ...over,
});

describe("buildPaperRecords", () => {
  it("builds an MCQ row with the derived answer marked correct", () => {
    const { rows, flags } = buildPaperRecords(CAT, [mcq()]);
    expect(rows).toHaveLength(1);
    const r = rows[0];
    expect(r.questionFormat).toBe("mcq");
    expect(r.chapterName).toBe("Quadratic Equations");
    expect(r.subtopicName).toBe("Roots of a Quadratic Equation");
    expect(r.options.find((o) => o.isCorrect)?.label).toBe("A");
    expect(r.sourceRow).toBe(1);
    // reviewFlag surfaces as a flag but is not a DB field.
    expect(flags.some((f) => f.reason.includes("REVIEW"))).toBe(true);
  });

  it("builds a subjective row with no options and the authored solution", () => {
    const { rows } = buildPaperRecords(CAT, [subj({ reviewFlag: false })]);
    expect(rows[0].questionFormat).toBe("subjective");
    expect(rows[0].options).toEqual([]);
    expect(rows[0].solution).toContain("t_1");
  });

  it("assigns global source_row across the whole paper (mixed chapters)", () => {
    const { rows } = buildPaperRecords(CAT, [mcq(), subj(), mcq({ ref: "Q1(A)(ii)" })]);
    expect(rows.map((r) => r.sourceRow)).toEqual([1, 2, 3]);
  });

  it("throws on a chapter outside the subject catalog", () => {
    expect(() => buildPaperRecords(CAT, [mcq({ chapter: "Statistics" })])).toThrow(/not in the Algebra catalog/);
  });

  it("flags (does not throw) an off-catalog subtopic and still commits it", () => {
    const { rows, flags } = buildPaperRecords(CAT, [mcq({ subtopic: "Some New Subtopic" })]);
    expect(rows).toHaveLength(1);
    expect(rows[0].subtopicName).toBe("Some New Subtopic");
    expect(flags.some((f) => f.reason.includes("off-catalog subtopic"))).toBe(true);
  });

  it("throws on a duplicate ref", () => {
    expect(() => buildPaperRecords(CAT, [mcq(), mcq()])).toThrow(/duplicate ref/);
  });

  it("throws when a subjective question carries options", () => {
    expect(() =>
      buildPaperRecords(CAT, [subj({ options: [{ label: "A", text: "x" }] })])
    ).toThrow(/must not carry options/);
  });

  it("flags an MCQ with no derived answer (kept private, no correct option)", () => {
    const { rows, flags } = buildPaperRecords(CAT, [mcq({ answer: undefined })]);
    expect(rows[0].options.some((o) => o.isCorrect)).toBe(false);
    expect(flags.some((f) => f.reason.includes("no derived answer"))).toBe(true);
  });

  it("throws on an invalid answer letter", () => {
    expect(() => buildPaperRecords(CAT, [mcq({ answer: "E" })])).toThrow(/invalid/);
  });

  it("throws on a bad difficulty", () => {
    expect(() => buildPaperRecords(CAT, [mcq({ difficulty: "TRICKY" })])).toThrow(/EASY\|MODERATE\|HARD/);
  });

  it("throws when MCQ options are not exactly A,B,C,D", () => {
    expect(() =>
      buildPaperRecords(CAT, [mcq({ options: [{ label: "A", text: "1" }, { label: "B", text: "2" }] })])
    ).toThrow(/exactly A,B,C,D/);
  });
});

// ── Multi-subject papers ─────────────────────────────────────────────────────
// The Social Sciences papers carry TWO disciplines in one printed paper:
// Paper I = History (Q1-5) + Political Science (Q6-9). So `subject` is a
// PER-QUESTION field (like `chapter`), and buildPaperRecords accepts an ORDERED
// list of catalogs. Passing a single catalog is the pre-existing single-subject
// behaviour and stays valid — every test above exercises it unchanged.
const HIST: PaperCatalog = {
  subjectName: "History",
  chapters: {
    "Applied History": ["What is Applied History"],
    "Heritage Management": ["Museums"],
  },
};
const POLSCI: PaperCatalog = {
  subjectName: "Political Science",
  chapters: {
    "The Electoral Process": ["Election Commission"],
    // deliberately shares a chapter NAME with no History chapter, and History's
    // "Applied History" is absent here — proves per-subject chapter validation.
  },
};

const histQ = (over: Partial<PaperQuestion> = {}): PaperQuestion => ({
  ref: "Q1(A)(1)",
  format: "subjective",
  chapter: "Applied History",
  subtopic: "What is Applied History",
  difficulty: "EASY",
  stem: "What is applied history?",
  solution: "Applied history applies historical knowledge to present-day problems.",
  reviewFlag: true,
  ...over,
});

describe("buildPaperRecords — multi-subject paper", () => {
  it("stamps the per-question subject and validates the chapter against THAT subject", () => {
    const { rows } = buildPaperRecords(
      [HIST, POLSCI],
      [
        histQ(),
        histQ({
          ref: "Q7(1)",
          subject: "Political Science",
          chapter: "The Electoral Process",
          subtopic: "Election Commission",
          stem: "Who conducts elections in India?",
          solution: "The Election Commission of India.",
        }),
      ],
    );
    expect(rows.map((r) => r.subjectName)).toEqual(["History", "Political Science"]);
    expect(rows.map((r) => r.chapterName)).toEqual(["Applied History", "The Electoral Process"]);
  });

  it("defaults a question with no explicit subject to the FIRST catalog", () => {
    const { rows } = buildPaperRecords([HIST, POLSCI], [histQ()]);
    expect(rows[0].subjectName).toBe("History");
  });

  it("throws when a question names a subject the paper does not carry", () => {
    expect(() =>
      buildPaperRecords([HIST, POLSCI], [histQ({ subject: "Geography" })]),
    ).toThrow(/subject "Geography" not carried by this paper/);
  });

  it("throws when a chapter is valid for another subject but not the named one", () => {
    // "Applied History" is a History chapter; naming it under Political Science
    // must fail rather than silently pass because SOME catalog has it.
    expect(() =>
      buildPaperRecords([HIST, POLSCI], [histQ({ subject: "Political Science" })]),
    ).toThrow(/not in the Political Science catalog/);
  });

  it("accepts an explicit subject that matches the sole catalog (single-subject paper)", () => {
    const { rows } = buildPaperRecords(CAT, [mcq({ subject: "Algebra" })]);
    expect(rows[0].subjectName).toBe("Algebra");
  });

  it("throws when a single-catalog paper names a different subject", () => {
    expect(() => buildPaperRecords(CAT, [mcq({ subject: "Geometry" })])).toThrow(
      /subject "Geometry" not carried by this paper/,
    );
  });

  it("keeps source_row global across subjects (paper order, not per-subject)", () => {
    const { rows } = buildPaperRecords(
      [HIST, POLSCI],
      [
        histQ(),
        histQ({ ref: "Q6(1)", subject: "Political Science", chapter: "The Electoral Process", subtopic: "Election Commission" }),
        histQ({ ref: "Q5(1)", chapter: "Heritage Management", subtopic: "Museums" }),
      ],
    );
    expect(rows.map((r) => r.sourceRow)).toEqual([1, 2, 3]);
  });
});

describe("answerStyleIssues — the board-answer gate merge.ts applies", () => {
  it("passes an MCQ that opens with its keyed option and names no other letter", () => {
    const q = mcq({ solution: "**(A)** 1\n\nSubstitute \(x = 3\): \(9k - 21 + 12 = 0\), \(\therefore k = 1\)." });
    expect(answerStyleIssues(q)).toEqual([]);
  });

  it("refuses an MCQ whose opening letter is not the stored answer", () => {
    const q = mcq({ answer: "A", solution: "**(C)** 3\n\nworking" });
    expect(answerStyleIssues(q).map((f) => f.reason).join(" ")).toMatch(/opens with \(C\).*answer is A/);
  });

  it("refuses an MCQ that does not open with its option at all", () => {
    const q = mcq({ solution: "Substitute x = 3 to get k = 1. Correct option: A." });
    expect(answerStyleIssues(q).some((f) => /must open/.test(f.reason))).toBe(true);
  });

  it("refuses an option letter named in the body of an MCQ answer", () => {
    const q = mcq({ solution: "**(A)** 1\n\nk = 1, so option B is wrong and rules out option C." });
    expect(answerStyleIssues(q).some((f) => /option LETTER/.test(f.reason))).toBe(true);
  });

  it("refuses an em dash in authored text but not in copied stem text", () => {
    expect(answerStyleIssues(subj({ solution: "The first term is 1 — found by substitution." })).length).toBe(1);
    expect(answerStyleIssues(subj({ stem: "Find t1 — the first term.", solution: "\(t_1 = 1\)." }))).toEqual([]);
  });

  it("refuses a marker-facing aside in a written answer", () => {
    const q = subj({ solution: "It is worth noting that \(t_1 = 1\)." });
    expect(answerStyleIssues(q).some((f) => /aside/.test(f.reason))).toBe(true);
  });

  it("refuses an empty model answer", () => {
    expect(answerStyleIssues(subj({ solution: "  " })).some((f) => /empty/.test(f.reason))).toBe(true);
  });
});

// A board repeats a generic picture stem ("चित्रं दृष्ट्वा नामानि लिखत।") with NEW
// pictures. The per-exam hash dedup then skips the new row and the paper points
// at an older sitting's row and its picture (Sanskrit 2024 Q1(अ), 2026-12-19).
describe("figureRepeats", () => {
  const rows = [
    { questionNumber: "Q1(अ)", contentHash: "h-pic" },
    { questionNumber: "Q3(आ)(1)", contentHash: "h-essay" },
    { questionNumber: "Q2(अ)(1)", contentHash: "h-new" },
  ];
  it("names a figure row whose hash an earlier sitting already holds", () => {
    expect(figureRepeats(rows, new Set(["Q1(अ)"]), new Set(["h-pic", "h-essay"]))).toEqual(["Q1(अ)"]);
  });
  it("lets a text-only repeat through", () => {
    expect(figureRepeats(rows, new Set(["Q2(अ)(1)"]), new Set(["h-essay"]))).toEqual([]);
  });
  it("is empty when nothing repeats", () => {
    expect(figureRepeats(rows, new Set(["Q1(अ)"]), new Set())).toEqual([]);
  });
});

// The fix for the case above: a picture row may carry `figureKey` (which printed
// picture it is). It is mixed into the fingerprint only when set, so every row
// without one, in this lane and the lanes that reuse buildPaperRecords, keeps
// its fingerprint byte for byte (Sanskrit picture questions, 2026-12-19).
describe("figureKey", () => {
  const hashOf = (q: PaperQuestion) => buildPaperRecords(CAT, [q]).rows[0].contentHash;
  it("leaves a row without a key exactly as subjectiveContentHash / contentHash make it", () => {
    expect(hashOf(subj())).toBe(subjectiveContentHash(subj().stem, null));
    const m = mcq();
    expect(hashOf(m)).toBe(contentHash(m.stem, m.options!.map((o) => o.text), "A"));
  });
  it("tells apart the same stem printed over two different pictures", () => {
    const a = hashOf(subj({ figureKey: "sanc-2024 Q1(अ)" }));
    const b = hashOf(subj({ figureKey: "sanc-2023 Q1(अ)" }));
    expect(a).not.toBe(b);
    expect(a).not.toBe(hashOf(subj()));
  });
  it("applies to an MCQ too", () => {
    expect(hashOf(mcq({ figureKey: "k1" }))).not.toBe(hashOf(mcq()));
  });
  it("matches figureAwareHash, the rule the hash checker uses on a bank row", () => {
    expect(hashOf(subj({ figureKey: "k1" }))).toBe(figureAwareHash(subjectiveContentHash(subj().stem, null), "k1"));
  });
  it("refuses an empty key", () => {
    expect(() => buildPaperRecords(CAT, [subj({ figureKey: " " })])).toThrow(/figureKey/);
  });
});
