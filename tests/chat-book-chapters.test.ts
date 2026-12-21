/**
 * V and the book's chapter numbers (2026-12-21): 19 students in 14 days asked
 * for "chapter 4" and were told we keep no chapter numbers.
 */
import { describe, it, expect } from "vitest";
import { BOOKS, bookNumberOf, chaptersAt, chapterNumberIn } from "@/lib/chat/bookChapters";
import { findChapters, formatChapterHits, type ChapterSearchRow } from "@/lib/chat/chapterSearch";

function row(examSlug: string, examName: string, subjectName: string, chapterName: string, questionCount = 50): ChapterSearchRow {
  const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return { examSlug, examName, subjectSlug: slug(subjectName), subjectName, chapterSlug: slug(chapterName), chapterName, questionCount, practiceOnly: false };
}

const HSC = "Maharashtra HSC Class 12";
const ROWS: ChapterSearchRow[] = [
  ...["Reproduction in Lower and Higher Plants", "Reproduction in Lower and Higher Animals", "Inheritance and Variation", "Molecular Basis of Inheritance", "Origin and Evolution of Life", "Plant Water Relation"].map((c) =>
    row("mh-hsc-12", HSC, "Biology", c)
  ),
  row("mh-hsc-12", HSC, "Mathematics", "Pair of Straight Lines"),
  row("mh-hsc-12", HSC, "Mathematics", "Definite Integration"),
  row("mh-hsc-12", HSC, "Mathematics", "Matrices"),
  row("cbse-12", "CBSE Class 12", "Biology", "Molecular Basis of Inheritance", 90),
  row("cbse-12", "CBSE Class 12", "Biology", "Evolution", 80),
  row("cbse-12", "CBSE Class 12", "Biology", "Organism and its Environment [Outdated]", 5),
  row("up-board-12", "UP Board Class 12", "Physics", "Atoms"),
  row("up-board-12", "UP Board Class 12", "Physics", "Nuclei"),
];

describe("the books' chapter numbers", () => {
  it("numbers a one-part book from 1", () => {
    expect(bookNumberOf("cbse-12", "Physics", "Electric Charges and Fields")).toEqual({ part: null, n: 1 });
    expect(bookNumberOf("mh-hsc-12", "Chemistry", "Electrochemistry")).toEqual({ part: null, n: 5 });
  });

  it("gives each part of a two-part book its own chapter n", () => {
    expect(chaptersAt("mh-hsc-12", "Mathematics", 4)).toEqual([
      { part: "Part I", chapter: "Pair of Straight Lines" },
      { part: "Part II", chapter: "Definite Integration" },
    ]);
    expect(chaptersAt("mh-hsc-12", "Mathematics", 8)).toEqual([{ part: "Part II", chapter: "Binomial Distribution" }]);
  });

  it("uses the book's order, not the stored one (Maharashtra Class 9 Science)", () => {
    expect(chaptersAt("mh-sb-9", "Science and Technology", 4)).toEqual([{ part: null, chapter: "Measurement of Matter" }]);
  });

  it("does not count a chapter the book no longer has", () => {
    expect(chaptersAt("cbse-12", "Chemistry", 11)).toEqual([]);
    expect(bookNumberOf("cbse-12", "Biology", "Organism and its Environment [Outdated]")).toBeNull();
  });

  it("knows no number for a book not checked", () => {
    expect(chaptersAt("up-board-12", "Physics", 1)).toEqual([]);
    expect(bookNumberOf("up-board-12", "Physics", "Atoms")).toBeNull();
  });

  it("lists no chapter twice in a book", () => {
    for (const b of BOOKS) for (const p of b.bookParts) expect(new Set(p.chapters).size).toBe(p.chapters.length);
  });
});

describe("a chapter number in a message", () => {
  it.each([
    ["Chemistry chapter 14 PYQ", 14],
    ["biology 2nd chapter", 2],
    ["Class12 math chapter10,11 ka important questions", 10],
    ["Chapter no 6 ke most important question", 6],
    ["Can you teach 10th chapter ofphysics", 10],
    ["class 12 physics chapter 3", 3],
    ["ch-4 notes", 4],
  ])("%s is chapter %i", (text, n) => {
    expect(chapterNumberIn(text)).toBe(n);
  });

  it.each(["laws of motion", "class 12 physics", "top 10 questions", "12th hsc"])("%s gives none", (text) => {
    expect(chapterNumberIn(text)).toBeNull();
  });
});

describe("find_chapters with a chapter number", () => {
  it("puts the book's chapter n first", () => {
    const found = findChapters(ROWS, { query: "biology", exam: "maharashtra hsc", chapterNumber: 6 });
    expect(found.hits[0].chapterName).toBe("Plant Water Relation");
    expect(found.byNumber).toEqual({ n: 6, found: true, unknownBooks: [] });
  });

  it("reads the number from the query when none is passed", () => {
    const found = findChapters(ROWS, { query: "biology chapter 6", exam: "maharashtra hsc" });
    expect(found.hits[0].chapterName).toBe("Plant Water Relation");
  });

  it("names both parts' chapter n", () => {
    const found = findChapters(ROWS, { query: "maths", exam: "maharashtra hsc", chapterNumber: 4 });
    expect(found.hits.slice(0, 2).map((h) => h.chapterName)).toEqual(["Pair of Straight Lines", "Definite Integration"]);
  });

  it("keeps a chapter the student named, with the numbered one first", () => {
    const found = findChapters(ROWS, { query: "evolution chapter 5", exam: "cbse 12" });
    expect(found.hits.map((h) => h.chapterName)).toEqual(["Molecular Basis of Inheritance", "Evolution"]);
  });

  it("says which books it cannot number", () => {
    const found = findChapters(ROWS, { query: "physics", exam: "up board", chapterNumber: 1 });
    expect(found.byNumber).toEqual({ n: 1, found: false, unknownBooks: ["UP Board Class 12 Physics"] });
    expect(found.hits.map((h) => h.chapterName).sort()).toEqual(["Atoms", "Nuclei"]);
  });

  it("is unchanged without a number", () => {
    const found = findChapters(ROWS, { query: "evolution", exam: "cbse 12" });
    expect(found.hits.map((h) => h.chapterName)).toEqual(["Evolution"]);
    expect(found.byNumber).toBeUndefined();
  });
});

describe("what V reads back", () => {
  it("shows each numbered chapter's book number", () => {
    const text = formatChapterHits([row("mh-hsc-12", HSC, "Mathematics", "Definite Integration")]);
    expect(text).toContain("Definite Integration (book: Part II, chapter 4;");
  });

  it("says chapter n was found in the book", () => {
    const found = findChapters(ROWS, { query: "biology", exam: "maharashtra hsc", chapterNumber: 6 });
    const text = formatChapterHits(found.hits, found);
    expect(text.split("\n")[0]).toBe("Chapter 6 in the book is listed first.");
  });

  it("tells V not to guess a number it cannot check", () => {
    const found = findChapters(ROWS, { query: "physics", exam: "up board", chapterNumber: 1 });
    const text = formatChapterHits(found.hits, found);
    expect(text.split("\n")[0]).toBe(
      "We do not know the book's chapter numbers for UP Board Class 12 Physics: list these chapter names and ask which one they mean. Do not guess which is chapter 1."
    );
  });

  it("says when the book has no chapter n", () => {
    const found = findChapters(ROWS, { query: "biology", exam: "maharashtra hsc", chapterNumber: 40 });
    const text = formatChapterHits(found.hits, found);
    expect(text.split("\n")[0]).toBe("The book has no chapter 40: list these chapter names and ask which one they mean.");
  });
});
