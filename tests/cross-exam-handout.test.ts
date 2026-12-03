/**
 * The student handout "<chapter>: the book questions NDA has asked" (owner's
 * format, 2026-12-03). Pure model, so book order, labels and counts are pinned
 * here; the Word layout lives in scripts/cross-exam/handout.ts.
 *
 * The trap this exists for: `section_seq` numbers a book SECTION, not a
 * question, so sorting by it alone printed Solved Example 4, 6, 3, 8. And
 * sub-parts are roman: (ii) < (ix) < (x) < (xiv), which a string sort gets wrong.
 */
import { describe, it, expect } from "vitest";
import {
  bookLabel,
  boardLabel,
  buildHandoutModel,
  compareBookOrder,
  romanToInt,
  topicWord,
  type HandoutBoardQuestion,
  type HandoutTarget,
  type HandoutTwin,
} from "@/lib/crossExam/handout";

function bq(id: string, question_number: string, section_seq: number, subtopic: string, extra: Partial<HandoutBoardQuestion> = {}): HandoutBoardQuestion {
  return { id, question_number, section_seq, subtopic, context: null, text: `stem ${id}`, ...extra };
}
function target(id: string, year: number, paper: string, q: string, exam = "NDA", subject = "Mathematics"): HandoutTarget {
  return { id, pyq_year: year, pyq_note: paper, question_number: q, exam, subject };
}

describe("romanToInt", () => {
  it("reads the sub-part numerals a textbook uses", () => {
    expect([..."i ii iii iv v vi ix x xi xiv xvi".split(" ")].map(romanToInt)).toEqual([1, 2, 3, 4, 5, 6, 9, 10, 11, 14, 16]);
  });
});

describe("bookLabel", () => {
  it("spells out the pipeline's short question numbers", () => {
    expect(bookLabel("3.1 SolvedEx.6", "3")).toBe("Sec 3.1, Solved Example 6");
    expect(bookLabel("3.3.2 SolvedEx.1(iv)", "3")).toBe("Sec 3.3.2, Solved Example 1(iv)");
    expect(bookLabel("Ex 3.1 Q2(xiv)", "3")).toBe("Exercise 3.1, Q2(xiv)");
    expect(bookLabel("Misc I Q8", "3")).toBe("Miscellaneous Exercise 3 (I), Q8");
    expect(bookLabel("Misc II Q30", "5")).toBe("Miscellaneous Exercise 5 (II), Q30");
  });
  it("leaves an unknown shape as it is", () => {
    expect(bookLabel("Q.12 (a)", "3")).toBe("Q.12 (a)");
  });
});

describe("compareBookOrder", () => {
  it("orders by section first, then question number, then roman sub-part", () => {
    const qs = [
      bq("a", "3.1 SolvedEx.6", 1, "S"),
      bq("b", "3.1 SolvedEx.3", 1, "S"),
      bq("c", "Ex 3.1 Q2(xiv)", 2, "S"),
      bq("d", "Ex 3.1 Q2(ix)", 2, "S"),
      bq("e", "Ex 3.1 Q2(x)", 2, "S"),
      bq("f", "Ex 3.1 Q2(ii)", 2, "S"),
      bq("g", "Ex 3.1 Q1(iv)", 2, "S"),
      bq("h", "3.1 SolvedEx.4", 1, "S"),
    ];
    expect([...qs].sort(compareBookOrder).map((q) => q.question_number)).toEqual([
      "3.1 SolvedEx.3", "3.1 SolvedEx.4", "3.1 SolvedEx.6",
      "Ex 3.1 Q1(iv)", "Ex 3.1 Q2(ii)", "Ex 3.1 Q2(ix)", "Ex 3.1 Q2(x)", "Ex 3.1 Q2(xiv)",
    ]);
  });
  it("puts a question with no section last", () => {
    const qs = [bq("a", "Q1", 0, "S", { section_seq: null }), bq("b", "Q9", 4, "S")];
    expect([...qs].sort(compareBookOrder).map((q) => q.id)).toEqual(["b", "a"]);
  });
});

describe("boardLabel / topicWord", () => {
  it("puts a comma before the class", () => {
    expect(boardLabel("Maharashtra State Board Class 11")).toBe("Maharashtra State Board, Class 11");
    expect(boardLabel("CBSE Class 12")).toBe("CBSE, Class 12");
    expect(boardLabel("NDA")).toBe("NDA");
  });
  it("drops a roman part number and lowercases", () => {
    expect(topicWord("Trigonometry - II")).toBe("trigonometry");
    expect(topicWord("Determinants and Matrices")).toBe("determinants and matrices");
  });
});

describe("buildHandoutModel", () => {
  const board = [
    bq("b1", "3.1 SolvedEx.6", 1, "Compound Angles"),
    bq("b2", "3.1 SolvedEx.3", 1, "Compound Angles"),
    bq("b3", "Ex 3.2 Q1(ii)", 4, "Allied Angles — Reduction"),
    bq("b4", "Ex 3.2 Q1(i)", 4, "Allied Angles — Reduction"),
    bq("b5", "Ex 3.2 Q1(iii)", 4, "Allied Angles — Reduction"),
    bq("b6", "Misc I Q2", 9, "Compound Angles", { context: "Prove that : ", text: "x = y" }),
  ];
  const targets = [target("n1", 2019, "NDA 2", "63"), target("n2", 2017, "NDA 1", "43"), target("n3", 2024, "NDA 1", "9"), target("n4", 2024, "NDA 1", "10")];
  const twins: HandoutTwin[] = [
    { source: "b1", target: "n1", kind: "exact" },
    { source: "b2", target: "n3", kind: "similar" },
    { source: "b2", target: "n2", kind: "similar" },
    { source: "b2", target: "n1", kind: "numbers" },
    { source: "b3", target: "n4", kind: "similar" },
    { source: "b6", target: "n1", kind: "exact" },
  ];
  const m = buildHandoutModel({ board, twins, targets, chapterNo: "3" });

  it("counts matched and strong (exact or new numbers) book questions", () => {
    expect(m.counts).toEqual({ total: 6, matched: 4, strong: 3 });
  });
  it("names the one target exam, its subjects and year range", () => {
    expect(m.exam).toBe("NDA");
    expect(m.subjects).toEqual(["Mathematics"]);
    expect(m.years).toEqual({ first: 2017, last: 2024 });
  });
  it("orders topics by their earliest question and rows in book order", () => {
    expect(m.sections.map((s) => [s.subtopic, s.total, s.rows.map((r) => r.label)])).toEqual([
      ["Compound Angles", 3, ["Sec 3.1, Solved Example 3", "Sec 3.1, Solved Example 6", "Miscellaneous Exercise 3 (I), Q2"]],
      ["Allied Angles: Reduction", 3, ["Exercise 3.2, Q1(ii)"]],
    ]);
  });
  it("lists a row's papers strongest first, then oldest first", () => {
    const row = m.sections[0].rows[0];
    expect(row.papers).toEqual([
      { kind: "numbers", label: "New numbers", strong: true, paper: "NDA 2, 2019, Q63" },
      { kind: "similar", label: "Same method", strong: false, paper: "NDA 1, 2017, Q43" },
      { kind: "similar", label: "Same method", strong: false, paper: "NDA 1, 2024, Q9" },
    ]);
  });
  it("prefixes the book's instruction to the statement", () => {
    expect(m.sections[0].rows[2].statement).toBe("Prove that: x = y");
    expect(m.sections[0].rows[0].statement).toBe("stem b2");
  });
  it("joins a sub-part to its prompt without doubled punctuation", () => {
    const one = (context: string, text: string) =>
      buildHandoutModel({
        board: [bq("z", "Ex 3.1 Q4(i)", 1, "T", { context, text })],
        twins: [{ source: "z", target: "n1", kind: "exact" }],
        targets,
        chapterNo: "3",
      }).sections[0].rows[0].statement;
    expect(one("How many if repetitions (i) are allowed, (ii) are not allowed?", "Repetitions are allowed.")).toBe(
      "How many if repetitions (i) are allowed, (ii) are not allowed? Repetitions are allowed."
    );
    expect(one("Letters of HISTORY can be arranged as,", "Y and T are together")).toBe("Letters of HISTORY can be arranged as: Y and T are together");
    expect(one("Arranged in such a ways that,:", "all brothers sit together.")).toBe("Arranged in such a ways that: all brothers sit together.");
    expect(one("Find the value of : ", "x")).toBe("Find the value of: x");
  });
  it("refuses a chapter with no settled twins", () => {
    expect(() => buildHandoutModel({ board, twins: [], targets: [], chapterNo: "3" })).toThrow(/no settled/i);
  });
  it("refuses twins that point at more than one exam", () => {
    const mixed = [...targets, target("n9", 2023, "Shift 1", "4", "JEE Mains")];
    expect(() => buildHandoutModel({ board, twins: [...twins, { source: "b4", target: "n9", kind: "exact" }], targets: mixed, chapterNo: "3" })).toThrow(/NDA, JEE Mains/);
  });
});
