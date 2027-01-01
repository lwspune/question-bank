/**
 * Chapter-wise strength for a graded written test (2026-12-28): each scheme
 * question gets its chapter from the bank paper it came from, and a sheet's
 * marks roll up per chapter for the bar graph (graded PDF, nda-tracker).
 */
import { describe, expect, it } from "vitest";
import type { PaperItemRow } from "@/lib/questionPapers/listing";
import {
  chapterStrength,
  keepHandTags,
  matchChapters,
  normalizeNumber,
  paperChapterStrength,
  type BankRow,
} from "@/lib/answerSheets/chapterStrength";

describe("normalizeNumber", () => {
  it("reads the scheme's and the bank's ways of printing a number as one", () => {
    expect(normalizeNumber("1 (A)(1)")).toBe("1(a)(1)");
    expect(normalizeNumber("Q1(A)(1)")).toBe("1(a)(1)");
    expect(normalizeNumber("Q.2 (3)")).toBe("2(3)");
    expect(normalizeNumber("4 (B)(5)")).toBe(normalizeNumber("Q4(B)(5)"));
  });
});

const bank: BankRow[] = [
  { sitting: "June 2025", number: "Q1(A)(1)", text: "Ice covered region", chapter: "Population: Part 1" },
  { sitting: "June 2025", number: "Q1(A)(2)", text: "Administrative city", chapter: "Human Settlements and Land Use" },
  { sitting: "June 2025", number: "Q2(3)", text: "Mining is developed in the Chota Nagpur Plateau in India.", chapter: "Primary Economic Activities" },
  { sitting: "March 2025", number: "Q1(A)(1)", text: "Hot desert", chapter: "Population: Part 1" },
  { sitting: "March 2025", number: "Q1(A)(2)", text: "Port city", chapter: "Human Settlements and Land Use" },
  { sitting: "March 2025", number: "Q4(B)(5)", text: "In which country are Osaka-Kobe and Kyoto industrial regions located?", chapter: "Secondary Economic Activities" },
];

describe("matchChapters", () => {
  const scheme = [
    { number: "1 (A)(1)", question: "Complete the chain: Ice covered region" },
    { number: "1 (A)(2)", question: "Complete the chain: Administrative city" },
    { number: "2 (3)", question: "Give a reason: mining is developed in the Chota Nagpur plateau" },
    { number: "4 (B)(5)", question: "Osaka-Kobe and Kyoto industrial regions are in which country?" },
    { number: "7 (1)", question: "Explain the factors affecting population distribution" },
  ];

  it("picks the sitting the paper is, and each question's chapter from it", () => {
    const r = matchChapters(scheme, bank);
    expect(r.sitting).toBe("June 2025");
    expect(r.chapters["1 (A)(1)"]).toBe("Population: Part 1");
    expect(r.chapters["1 (A)(2)"]).toBe("Human Settlements and Land Use");
    expect(r.chapters["2 (3)"]).toBe("Primary Economic Activities");
  });

  it("finds a question missing from that sitting by its words in another, and leaves an unknown one empty", () => {
    const r = matchChapters(scheme, bank);
    expect(r.chapters["4 (B)(5)"]).toBe("Secondary Economic Activities");
    expect(r.chapters["7 (1)"]).toBeNull();
    expect(r.unmatched).toEqual(["7 (1)"]);
  });

  it("does not take a chapter from a same-numbered question whose words differ", () => {
    const r = matchChapters([{ number: "1 (A)(1)", question: "Name the longest river of Asia" }], bank);
    expect(r.chapters["1 (A)(1)"]).toBeNull();
  });
});

describe("chapterStrength", () => {
  const scheme = {
    questions: [
      { number: "1", marks: 2 },
      { number: "2", marks: 3 },
      { number: "3 (1)", marks: 3 },
      { number: "3 (2)", marks: 3 },
      { number: "3 (3)", marks: 3 },
      { number: "4", marks: 4 },
    ],
    choices: [{ numbers: ["3 (1)", "3 (2)", "3 (3)"], attempt: 2 }],
  };
  const chapters = { "1": "Population", "2": "Population", "3 (1)": "Settlements", "3 (2)": "Settlements", "3 (3)": "Mining", "4": null };

  it("adds each chapter's marks, weakest first, with unmatched questions as Other at the end", () => {
    const grades = [
      { label: "1", outcome: "scored", awarded: 2 },
      { label: "2", outcome: "scored", awarded: 1 },
      { label: "3 (1)", outcome: "scored", awarded: 3 },
      { label: "3 (2)", outcome: "scored", awarded: 1.5 },
      { label: "3 (3)", outcome: "not_attempted", awarded: null },
      { label: "4", outcome: "not_attempted", awarded: null },
    ];
    expect(chapterStrength(scheme, grades, chapters)).toEqual([
      { chapter: "Population", awarded: 3, max: 5, pct: 60, questions: 2 },
      { chapter: "Settlements", awarded: 4.5, max: 6, pct: 75, questions: 2 },
      { chapter: "Other", awarded: 0, max: 4, pct: 0, questions: 1 },
    ]);
  });

  it("in an attempt-any group counts only the questions that count; a shortfall falls on unattempted ones in printed order", () => {
    const grades = [
      { label: "1", outcome: "scored", awarded: 2 },
      { label: "2", outcome: "scored", awarded: 3 },
      { label: "3 (1)", outcome: "not_attempted", awarded: null },
      { label: "3 (2)", outcome: "not_attempted", awarded: null },
      { label: "3 (3)", outcome: "scored", awarded: 2 },
      { label: "4", outcome: "scored", awarded: 4 },
    ];
    // Group needs 2: 3 (3) answered, the shortfall of 1 falls on 3 (1); 3 (2) is not counted.
    expect(chapterStrength(scheme, grades, chapters)).toEqual([
      { chapter: "Settlements", awarded: 0, max: 3, pct: 0, questions: 1 },
      { chapter: "Mining", awarded: 2, max: 3, pct: 67, questions: 1 },
      { chapter: "Population", awarded: 5, max: 5, pct: 100, questions: 2 },
      { chapter: "Other", awarded: 4, max: 4, pct: 100, questions: 1 },
    ]);
  });

  it("leaves out an extra answer marked not counted, and counts the best answers of a group", () => {
    const grades = [
      { label: "1", outcome: "scored", awarded: 2 },
      { label: "2", outcome: "scored", awarded: 3 },
      { label: "3 (1)", outcome: "scored", awarded: 1 },
      { label: "3 (2)", outcome: "scored", awarded: 3 },
      { label: "3 (3)", outcome: "scored", awarded: 2 },
      { label: "4", outcome: "not_counted", awarded: null },
    ];
    // Best 2 of the group: 3 (2) and 3 (3); 3 (1) is dropped as the total drops it.
    expect(chapterStrength(scheme, grades, chapters)).toEqual([
      { chapter: "Mining", awarded: 2, max: 3, pct: 67, questions: 1 },
      { chapter: "Population", awarded: 5, max: 5, pct: 100, questions: 2 },
      { chapter: "Settlements", awarded: 3, max: 3, pct: 100, questions: 1 },
    ]);
  });

  it("returns nothing when no question has a chapter", () => {
    expect(chapterStrength(scheme, [], { "1": null })).toEqual([]);
  });
});

describe("keepHandTags", () => {
  it("keeps a chapter a person wrote where the match finds none, and the match where it finds one", () => {
    const m = { sitting: null, chapters: { "1": "Circle", "2": null, "3": null }, unmatched: ["2", "3"] };
    expect(keepHandTags(m, { "1": "Old", "2": "Similarity", "9": "Gone" })).toEqual({
      sitting: null,
      chapters: { "1": "Circle", "2": "Similarity", "3": null },
      unmatched: ["3"],
    });
  });
});

// A board paper from /question-papers: its choices are the OR links and the
// section notes the paper page prints. A count that does not come to the
// paper's own total is never shown as if it did.
describe("paperChapterStrength", () => {
  const item = (position: number, section: string, marks: number, over: Partial<PaperItemRow> = {}): PaperItemRow => ({
    position, printedNumber: String(position), section, marks, alternativeTo: null, partOf: null, caseKey: null, questionId: `q${position}`, ...over,
  });
  const sec = (key: string, note: string) => ({ key, title: key, note });
  const got = (position: number, awarded: number | null, outcome = awarded === null ? "not_attempted" : "scored") => ({ position, outcome, awarded });
  const names: Record<string, string> = { q1: "Circle", q2: "Circle", q3: "Similarity", q4: "Trigonometry", q5: "Trigonometry" };
  const chapterOf = (id: string) => names[id] ?? null;

  it("reads 'attempt any N' for a section: blanks beyond the choice cost nothing", () => {
    const r = paperChapterStrength({
      items: [item(1, "A", 1), item(2, "B", 3), item(3, "B", 3), item(4, "B", 3)],
      sections: [sec("A", "1 mark each"), sec("B", "3 marks each · attempt any 2")],
      totalMarks: 7,
      grades: [got(1, 1), got(2, 2), got(3, 3), got(4, null)],
      chapterOf,
    });
    expect(r).toEqual({
      rows: [
        { chapter: "Circle", awarded: 3, max: 4, pct: 75, questions: 2 },
        { chapter: "Similarity", awarded: 3, max: 3, pct: 100, questions: 1 },
      ],
      leftOut: 0,
    });
  });

  it("counts a blank the student needed, against its chapter", () => {
    const r = paperChapterStrength({
      items: [item(1, "B", 3), item(3, "B", 3), item(4, "B", 3)],
      sections: [sec("B", "3 marks each · attempt any 2")],
      totalMarks: 6,
      grades: [got(1, 3), got(3, null), got(4, null)],
      chapterOf,
    });
    expect(r.leftOut).toBe(0);
    expect(r.rows[0]).toEqual({ chapter: "Similarity", awarded: 0, max: 3, pct: 0, questions: 1 });
  });

  it("reads 'any N of Q.a to Q.b', several to a section, and both sides of an OR that share one printed number", () => {
    const r = paperChapterStrength({
      items: [item(1, "B", 2), item(2, "B", 2), item(3, "B", 5), item(4, "C", 4, { printedNumber: "9" }), item(5, "C", 4, { printedNumber: "9", alternativeTo: 4 })],
      sections: [sec("B", "Answer any 1 of Q.1 to Q.2; Answer any 1 of Q.3 to Q.3"), sec("C", "4 marks each")],
      totalMarks: 11,
      grades: [got(1, 2), got(2, null), got(3, 4), got(4, null), got(5, 4)],
      chapterOf,
    });
    expect(r.leftOut).toBe(0);
    expect(r.rows.map((x) => [x.chapter, x.awarded, x.max])).toEqual([["Similarity", 4, 5], ["Circle", 2, 2], ["Trigonometry", 4, 4]]);
  });

  it("falls back to the answered questions, and says how many marks are left out, when the choices cannot be read", () => {
    const r = paperChapterStrength({
      items: [item(1, "B", 3), item(3, "B", 3), item(4, "B", 3)],
      sections: [sec("B", "choose as printed")],
      totalMarks: 6,
      grades: [got(1, 2), got(3, null), got(4, null)],
      chapterOf,
    });
    expect(r).toEqual({ rows: [{ chapter: "Circle", awarded: 2, max: 3, pct: 67, questions: 1 }], leftOut: 3 });
  });

  it("leaves a part of a question out, and gives no rows when no question has a chapter", () => {
    const items = [item(1, "A", 2), { ...item(2, "A", 1), marks: null, partOf: 1 }];
    const base = { items, sections: [], totalMarks: 2, grades: [got(1, 2)] };
    expect(paperChapterStrength({ ...base, chapterOf }).rows[0].questions).toBe(1);
    expect(paperChapterStrength({ ...base, chapterOf: () => null })).toEqual({ rows: [], leftOut: 0 });
  });
});
