import { describe, expect, it } from "vitest";
import { BOOKS, draftProblems, middleId, toChapter, type Outline } from "../scripts/ncert/middle";
import type { SBQuestion } from "../scripts/ncert/lib";

const q = (o: Partial<SBQuestion>): SBQuestion => ({
  ref: "ES 2.1 Q1", bucket: "exercise-subjective", format: "subjective", subtopic: "A", difficulty: "EASY",
  stem: "Find x.", solution: "x is 2.", ...o,
});

describe("CBSE 6 to 9 books", () => {
  it("holds 167 chapters: 42 in Class 9, then 36, 47 and 42", () => {
    const n = (c: number) => Object.values(BOOKS).filter((b) => b.cls === c).reduce((s, b) => s + b.chapters, 0);
    expect([9, 6, 7, 8].map(n)).toEqual([42, 36, 47, 42]);
  });
  it("gives every chapter its own id", () => {
    const ids = Object.entries(BOOKS).flatMap(([k, b]) => Array.from({ length: b.chapters }, (_, i) => middleId(k, i + 1)));
    expect(new Set(ids).size).toBe(167);
    expect(() => middleId("iemh1", 9)).toThrow();
  });
  it("places Part II after Part I and keeps the printed chapter number", () => {
    const o: Outline = { book: "hees2", fileNo: 3, chapterNo: 3, chapterName: "X", subtopics: ["A"], sections: [] };
    const c = toChapter(o, { 6: "e6", 7: "e7", 8: "e8", 9: "e9" });
    expect([c.examId, c.subjectName, c.chapterNo, c.orderNo]).toEqual(["e8", "Social Science", 3, 10]);
  });
});

describe("draftProblems", () => {
  it("passes a clean draft", () => expect(draftProblems([q({})], [])).toEqual([]));
  it("catches a question that names a figure it does not carry", () => {
    const r = [q({ stem: "In Fig. 2.3, find the angle." })];
    expect(draftProblems(r, [])).toHaveLength(1);
    expect(draftProblems(r, [{ ref: "ES 2.1 Q1", file: "a.svg" }])).toEqual([]);
  });
  it("does not take \"figure out\" for a figure", () => {
    expect(draftProblems([q({ stem: "Can you figure out the cost? Figure it out." })], [])).toEqual([]);
    expect(draftProblems([q({ stem: "Correct to 3 significant figures, find x." })], [])).toEqual([]);
    expect(draftProblems([q({ stem: "Look at the figure and find x." })], [])).toHaveLength(1);
  });
  it("catches a missing solution, a stray figure, a dash and talk about the book", () => {
    expect(draftProblems([q({ solution: "" })], [])).toHaveLength(1);
    expect(draftProblems([q({})], [{ ref: "Q9", file: "a.svg" }])).toHaveLength(1);
    expect(draftProblems([q({ solution: "Two — so x is 2." })], [])).toHaveLength(1);
    expect(draftProblems([q({ solution: "As the chapter says, 2." })], [])).toHaveLength(1);
  });
  it("catches two figures for one question, since a row holds one image", () => {
    const f = [{ ref: "ES 2.1 Q1", file: "a.svg" }, { ref: "ES 2.1 Q1", file: "b.svg" }];
    expect(draftProblems([q({})], f)).toHaveLength(1);
  });
});
