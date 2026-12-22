/**
 * A chapter page's link to its notes (2026-12-14): the exam's own notes, else the
 * notes of the textbook board it follows (registry `stateBoard.textbook`), matched
 * by exact subject + chapter name. UP, Bihar, MP, Karnataka, Kerala, Rajasthan and
 * ISC Class 12 follow the NCERT books, so their chapters reach the CBSE Class 12
 * notes. Pure; reads the generated chapter index and the exam registry.
 */
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { chapterNotesCopy, chapterNotesLink } from "../src/lib/notes/chapterNotesLink";
import { NOTES_CHAPTER_INDEX } from "../src/lib/notes/chapterIndex";
import { getExamByName, type ExamEntry } from "../src/lib/exam/examContext";

const exam = (name: string): ExamEntry => {
  const e = getExamByName(name);
  if (!e) throw new Error(`no registry entry for ${name}`);
  return e;
};

describe("chapterNotesLink", () => {
  it("links an exam's own notes chapter, not borrowed", () => {
    const c = NOTES_CHAPTER_INDEX.find((m) => m.examName === "NDA")!;
    expect(chapterNotesLink(exam("NDA"), c.subjectName, c.chapterName)).toEqual({
      href: `/notes/${c.subjectRoute}/${c.chapterSlug}`,
      borrowedFrom: null,
      englishMark: false,
    });
  });

  it("a board with its own notes keeps them", () => {
    expect(chapterNotesLink(exam("Maharashtra HSC Class 12"), "Physics", "Current Electricity")).toEqual({
      href: "/notes/mh-hsc-12-physics/current-electricity",
      borrowedFrom: null,
      englishMark: false,
    });
  });

  it("an NCERT board borrows the CBSE Class 12 notes for the same chapter, marked English where its page opens in Malayalam", () => {
    expect(chapterNotesLink(exam("Kerala Plus Two"), "Biology", "Biotechnology and its Applications")).toEqual({
      href: "/notes/cbse-12-biology/biotechnology-and-its-applications",
      borrowedFrom: "CBSE Class 12",
      englishMark: true,
    });
  });

  it("Bihar Board Class 12's own Biology notes win over the borrowed CBSE ones (2026-12-22)", () => {
    expect(chapterNotesLink(exam("Bihar Board Class 12"), "Biology", "Biotechnology and its Applications")).toEqual({
      href: "/notes/bihar-12-biology/biotechnology-and-its-applications",
      borrowedFrom: null,
      englishMark: false,
    });
  });

  it("Bihar Board Class 12's own Maths notes win over the borrowed CBSE ones (2026-12-19)", () => {
    expect(chapterNotesLink(exam("Bihar Board Class 12"), "Mathematics", "Matrices")).toEqual({
      href: "/notes/bihar-12-maths/matrices",
      borrowedFrom: null,
      englishMark: false,
    });
    expect(chapterNotesLink(exam("Bihar Board Class 12"), "Mathematics", "Application of Integrals")).toEqual({
      href: "/notes/bihar-12-maths/application-of-integrals",
      borrowedFrom: null,
      englishMark: false,
    });
  });

  it("Bihar Board Class 12's own Chemistry notes win over the borrowed CBSE ones, the old-syllabus chapters included (2026-12-19)", () => {
    expect(chapterNotesLink(exam("Bihar Board Class 12"), "Chemistry", "Electrochemistry")).toEqual({
      href: "/notes/bihar-12-chemistry/electrochemistry",
      borrowedFrom: null,
      englishMark: false,
    });
    expect(chapterNotesLink(exam("Bihar Board Class 12"), "Chemistry", "Polymers")).toEqual({
      href: "/notes/bihar-12-chemistry/polymers",
      borrowedFrom: null,
      englishMark: false,
    });
  });

  it("Bihar Board Class 12's own Physics notes win over the borrowed CBSE ones, the old-syllabus chapter included (2026-12-19)", () => {
    expect(chapterNotesLink(exam("Bihar Board Class 12"), "Physics", "Current Electricity")).toEqual({
      href: "/notes/bihar-12-physics/current-electricity",
      borrowedFrom: null,
      englishMark: false,
    });
    expect(chapterNotesLink(exam("Bihar Board Class 12"), "Physics", "Communication Systems")).toEqual({
      href: "/notes/bihar-12-physics/communication-systems",
      borrowedFrom: null,
      englishMark: false,
    });
  });

  it("UP Board Class 10's own Maths notes win over the borrowed CBSE ones, marked English (UP Board: Hindi, 2026-12-19)", () => {
    expect(chapterNotesLink(exam("UP Board Class 10"), "Mathematics", "Probability")).toEqual({
      href: "/notes/up-board-10-maths/probability",
      borrowedFrom: null,
      englishMark: true,
    });
    expect(chapterNotesLink(exam("UP Board Class 10"), "Mathematics", "Pair of Linear Equations in Two Variables")).toEqual({
      href: "/notes/up-board-10-maths/pair-of-linear-equations-in-two-variables",
      borrowedFrom: null,
      englishMark: true,
    });
    expect(chapterNotesLink(exam("UP Board Class 10"), "Mathematics", "Some Applications of Trigonometry")).toEqual({
      href: "/notes/up-board-10-maths/some-applications-of-trigonometry",
      borrowedFrom: null,
      englishMark: true,
    });
  });

  it("a Class 10 NCERT board borrows the CBSE Class 10 notes for the same chapter", () => {
    // Every Class 10 NCERT board in the registry has its own notes since 2026-12-22,
    // so the borrow is checked on a stub that follows the CBSE Class 10 books.
    const stub = { ...exam("Kerala Plus Two"), stateBoard: { textbook: "cbse-10" as const } };
    expect(chapterNotesLink(stub, "Science", "Chemical Reactions and Equations")).toEqual({
      href: "/notes/cbse-10-science/chemical-reactions-and-equations",
      borrowedFrom: "CBSE Class 10",
      englishMark: true,
    });
    expect(chapterNotesLink(stub, "Mathematics", "Probability")).toEqual({
      href: "/notes/cbse-10-maths/probability",
      borrowedFrom: "CBSE Class 10",
      englishMark: true,
    });
  });

  it("Bihar, Rajasthan and Karnataka Class 10 keep their own notes (2026-12-22)", () => {
    expect(chapterNotesLink(exam("Bihar Board Class 10"), "Science", "Chemical Reactions and Equations")).toEqual({
      href: "/notes/bihar-10-science/chemical-reactions-and-equations",
      borrowedFrom: null,
      englishMark: false,
    });
    expect(chapterNotesLink(exam("Rajasthan Board Class 10"), "Mathematics", "Probability")).toEqual({
      href: "/notes/rajasthan-10-maths/probability",
      borrowedFrom: null,
      englishMark: false,
    });
    expect(chapterNotesLink(exam("Karnataka SSLC"), "Mathematics", "Probability")).toEqual({
      href: "/notes/karnataka-10-maths/probability",
      borrowedFrom: null,
      englishMark: false,
    });
  });

  it("MP Board Class 12's own Biology notes win over the borrowed CBSE ones (2026-12-22)", () => {
    expect(chapterNotesLink(exam("MP Board Class 12"), "Biology", "Biotechnology and its Applications")).toEqual({
      href: "/notes/mp-12-biology/biotechnology-and-its-applications",
      borrowedFrom: null,
      englishMark: false,
    });
  });

  it("MP Board Class 10's own notes win over the borrowed CBSE ones (2026-12-22)", () => {
    expect(chapterNotesLink(exam("MP Board Class 10"), "Mathematics", "Probability")).toEqual({
      href: "/notes/mp-10-maths/probability",
      borrowedFrom: null,
      englishMark: false,
    });
  });

  it("no link for a chapter the textbook board has no notes for (old-syllabus chapters)", () => {
    expect(chapterNotesLink(exam("UP Board Class 12"), "Biology", "Reproduction in Organisms")).toBeNull();
  });

  it("UP Board's own Chemistry and Physics notes win over the borrowed CBSE ones, old-syllabus chapters included (2026-12-18)", () => {
    expect(chapterNotesLink(exam("UP Board Class 12"), "Physics", "Current Electricity")).toEqual({
      href: "/notes/up-board-12-physics/current-electricity",
      borrowedFrom: null,
      englishMark: true,
    });
    expect(chapterNotesLink(exam("UP Board Class 12"), "Chemistry", "Electrochemistry")).toEqual({
      href: "/notes/up-board-12-chemistry/electrochemistry",
      borrowedFrom: null,
      englishMark: true,
    });
    expect(chapterNotesLink(exam("UP Board Class 12"), "Chemistry", "The Solid State")).toEqual({
      href: "/notes/up-board-12-chemistry/the-solid-state",
      borrowedFrom: null,
      englishMark: true,
    });
  });

  it("UP Board's own Biology notes win over the borrowed CBSE ones (2026-12-18)", () => {
    expect(chapterNotesLink(exam("UP Board Class 12"), "Biology", "Biotechnology and its Applications")).toEqual({
      href: "/notes/up-board-12-biology/biotechnology-and-its-applications",
      borrowedFrom: null,
      englishMark: true,
    });
  });

  it("UP Board Class 10's own Science notes win over the borrowed CBSE ones, the UP-only chapter included (2026-12-19)", () => {
    expect(chapterNotesLink(exam("UP Board Class 10"), "Science", "Chemical Reactions and Equations")).toEqual({
      href: "/notes/up-board-10-science/chemical-reactions-and-equations",
      borrowedFrom: null,
      englishMark: true,
    });
    expect(chapterNotesLink(exam("UP Board Class 10"), "Science", "Magnetic Effects of Electric Current")).toEqual({
      href: "/notes/up-board-10-science/magnetic-effects-of-electric-current",
      borrowedFrom: null,
      englishMark: true,
    });
    expect(chapterNotesLink(exam("UP Board Class 10"), "Science", "Light — Reflection and Refraction")).toEqual({
      href: "/notes/up-board-10-science/light-reflection-and-refraction",
      borrowedFrom: null,
      englishMark: true,
    });
  });

  it("no link for a board that prints its own books", () => {
    expect(chapterNotesLink(exam("Tamil Nadu Board Class 12"), "Physics", "Current Electricity")).toBeNull();
  });

  it("a subject taught from the board's own book borrows nothing", () => {
    const stub = { ...exam("Kerala Plus Two"), stateBoard: { textbook: "cbse-12" as const, ownBooks: ["Biology"] } };
    expect(chapterNotesLink(stub, "Biology", "Biotechnology and its Applications")).toBeNull();
  });

  it("names must match exactly: no fuzzy match", () => {
    expect(chapterNotesLink(exam("Bihar Board Class 12"), "Physics", "current electricity")).toBeNull();
    expect(chapterNotesLink(exam("Bihar Board Class 12"), "Physics", "Current Electricity ")).toBeNull();
  });

  it("an exam missing from the registry gets nothing", () => {
    expect(chapterNotesLink(null, "Physics", "Current Electricity")).toBeNull();
  });
});

describe("chapterNotesCopy", () => {
  it("own notes: plain wording", () => {
    expect(chapterNotesCopy({ href: "/notes/x/y", borrowedFrom: null, englishMark: false })).toEqual({
      chipFull: "Notes for this chapter",
      chipShort: "Notes",
      button: "Read the notes for this chapter",
      note: null,
    });
  });

  it("own notes on a page that opens in another language say they are in English (UP Board, 2026-12-18)", () => {
    expect(chapterNotesCopy({ href: "/notes/x/y", borrowedFrom: null, englishMark: true })).toEqual({
      chipFull: "Notes for this chapter (English)",
      chipShort: "Notes (English)",
      button: "Read the notes for this chapter",
      note: "The notes are in English.",
    });
  });

  it("borrowed notes name the board they come from and say it is the same NCERT chapter", () => {
    expect(chapterNotesCopy({ href: "/notes/x/y", borrowedFrom: "CBSE Class 12", englishMark: false })).toEqual({
      chipFull: "CBSE Class 12 notes for this chapter",
      chipShort: "CBSE notes",
      button: "Read the CBSE Class 12 notes for this chapter",
      note: "Same NCERT chapter.",
    });
  });

  it("says the notes are in English where the page opens in another language", () => {
    expect(chapterNotesCopy({ href: "/notes/x/y", borrowedFrom: "CBSE Class 12", englishMark: true })).toEqual({
      chipFull: "CBSE Class 12 notes for this chapter (English)",
      chipShort: "CBSE notes (English)",
      button: "Read the CBSE Class 12 notes for this chapter",
      note: "Same NCERT chapter. The notes are in English.",
    });
  });
});

// Both chapter pages take their notes link from the one lookup. The /questions page
// used getQuestionResources with no subtopic, which never returns notes, so its
// "More for this chapter" row had no notes link on any exam until 2026-12-14.
describe("chapter pages use chapterNotesLink", () => {
  const read = (p: string) => readFileSync(p, "utf8");
  const questions = read("src/app/questions/[examSlug]/[subjectSlug]/[chapterSlug]/page.tsx");
  const board = read("src/app/board/[examSlug]/[subjectRoute]/[chapterSlug]/page.tsx");

  it("the /questions chapter page", () => {
    expect(questions).toMatch(/chapterNotesLink\(/);
    expect(questions).not.toMatch(/resources\.notes/);
  });

  it("the /board chapter page", () => {
    expect(board).toMatch(/chapterNotesLink\(/);
    expect(board).not.toMatch(/notesChapterHrefFor/);
  });
});
