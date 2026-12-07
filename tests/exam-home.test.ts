/**
 * /exams/<slug> — one home page per exam, built from the registry and the
 * chapter-landing index rather than hand-authored (only NDA had one, at /nda,
 * and 17 exams had none). The pure builder is what this specs: subject
 * grouping, the years rollup from the per-chapter profiles, the links each
 * flag unlocks, and the one-sentence description a search engine quotes.
 */
import { describe, it, expect } from "vitest";
import {
  buildExamHome,
  examHomeDescription,
  examHomeHref,
  boardLinkLabel,
  unlistedQuestions,
} from "../src/lib/exam/examHome";
import { getExamBySlug } from "../src/lib/exam/examContext";
import type { ChapterLanding } from "../src/lib/questions/landing";

function landing(
  over: Partial<ChapterLanding> & { chapterName: string; subjectName: string }
): ChapterLanding {
  return {
    examSlug: "jee-mains",
    subjectSlug: over.subjectName.toLowerCase(),
    chapterSlug: over.chapterName.toLowerCase().replace(/\s+/g, "-"),
    examName: "JEE Mains",
    examId: "exam-uuid",
    subjectId: `${over.subjectName}-uuid`,
    chapterId: `${over.chapterName}-uuid`,
    questionCount: 20,
    practiceOnly: false,
    lastAdded: null,
    profile: null,
    ...over,
  };
}

const jee = getExamBySlug("jee-mains")!;
const cbse10 = getExamBySlug("cbse-10")!;

const landings = [
  landing({
    subjectName: "Maths",
    chapterName: "Matrices",
    questionCount: 115,
    profile: { minYear: 2021, maxYear: 2026, sittings: 76, easy: 0, moderate: 115, hard: 0 },
  }),
  landing({
    subjectName: "Maths",
    chapterName: "Vectors",
    questionCount: 130,
    profile: { minYear: 2022, maxYear: 2025, sittings: 50, easy: 10, moderate: 100, hard: 20 },
  }),
  landing({
    subjectName: "Physics",
    chapterName: "Optics",
    questionCount: 90,
    profile: null,
  }),
  // Another exam's chapter must never leak in.
  landing({ examSlug: "neet", examName: "NEET", subjectName: "Biology", chapterName: "Cells" }),
];

describe("examHomeHref", () => {
  it("keeps NDA on its hand-built home and routes every other exam to /exams/<slug>", () => {
    expect(examHomeHref("nda")).toBe("/nda");
    expect(examHomeHref("jee-mains")).toBe("/exams/jee-mains");
  });
});

describe("buildExamHome", () => {
  const model = buildExamHome(jee, landings, {
    examId: "exam-uuid",
    totalPublicQuestions: 10667,
    hasShippedNotes: true,
  });

  it("groups this exam's chapters by subject, biggest chapter first", () => {
    expect(model.subjects.map((s) => s.name)).toEqual(["Maths", "Physics"]);
    expect(model.subjects[0].chapters.map((c) => c.name)).toEqual(["Vectors", "Matrices"]);
    expect(model.subjects[0].chapters[0].href).toBe("/questions/jee-mains/maths/vectors");
    expect(model.subjects[0].questionCount).toBe(245);
    expect(model.subjects[1].chapters).toHaveLength(1);
  });

  it("rolls the years up across every chapter that has a profile", () => {
    expect(model.years).toEqual({ min: 2021, max: 2026 });
  });

  it("counts chapters and carries the catalogue total, not a sum of landings", () => {
    // The landing index only lists chapters with ≥15 questions, so summing it
    // would under-count the exam. The catalogue head-count is the honest total.
    expect(model.chapterCount).toBe(3);
    expect(model.totalQuestions).toBe(10667);
  });

  it("links what the registry flags unlock, and nothing else", () => {
    expect(model.links.bank).toBe("/browse?examId=exam-uuid");
    expect(model.links.guide).toBe("/guide/jee-mains"); // JEE Maths guide, 2026-09-30
    expect(model.links.notes).toBe("/notes/jee-mains");
    expect(model.links.mocks).toBe("/mock/exam/jee-mains");
    expect(model.links.board).toBeNull();
  });

  it("hides the notes link when nothing has shipped, and years for a practice-only exam", () => {
    const m = buildExamHome(cbse10, [], {
      examId: null,
      totalPublicQuestions: 1008,
      hasShippedNotes: false,
    });
    expect(m.links.notes).toBeNull();
    expect(m.links.board).toBe("/board/cbse-10");
    expect(m.links.mocks).toBe("/mock/exam/cbse-10"); // 27 chapter tests, 2026-10-15
    expect(m.links.bank).toBe("/browse");
    expect(m.years).toBeNull();
    expect(m.practiceOnly).toBe(true);
  });
});

describe("examHomeDescription", () => {
  // MPSC State Services Prelims is "some" (63% solved, 2026-10-26; IPMAT Indore
  // reached "all" 2026-11-17); answersPhrase's own test
  // covers "none", which no exam declares any more.
  it("promises worked solutions for some where only some questions carry them", () => {
    const m = buildExamHome(getExamBySlug("mpsc-state-services-prelims")!, [], {
      examId: null,
      totalPublicQuestions: 670,
      hasShippedNotes: false,
    });
    expect(examHomeDescription(m)).toContain(
      ", with answers, worked solutions for some, and timed mocks of real papers. Free to browse."
    );
  });

  it("lists 'worked solutions for some' as one item when there are several extras", () => {
    const withNotes = { ...getExamBySlug("mpsc-state-services-prelims")!, notesPath: "/notes/mpsc-state-services-prelims" };
    const m = buildExamHome(withNotes, [], {
      examId: null,
      totalPublicQuestions: 670,
      hasShippedNotes: true,
    });
    expect(examHomeDescription(m)).toContain(
      ", with answers, worked solutions for some, timed mocks of real papers, and chapter notes. Free to browse."
    );
  });

  it("states count, years, subjects and chapters in one quotable sentence", () => {
    const model = buildExamHome(jee, landings, {
      examId: "exam-uuid",
      totalPublicQuestions: 10667,
      hasShippedNotes: true,
    });
    expect(examHomeDescription(model)).toBe(
      "JEE Mains on PYQ Vault: 10,667 previous year questions from 2021 to 2026 across 2 subjects and 3 chapter pages, with answers and worked solutions, timed mocks of real papers, and chapter notes. Free to browse."
    );
  });

  it("says 'practice questions' and names the textbook reader for a practice-only board exam", () => {
    const m = buildExamHome(cbse10, [], {
      examId: null,
      totalPublicQuestions: 1008,
      hasShippedNotes: false,
    });
    expect(examHomeDescription(m)).toBe(
      "CBSE Class 10 on PYQ Vault: 1,008 practice questions, with answers and worked solutions, timed chapter tests, and a textbook-solutions reader. Free to browse."
    );
  });

  it("names the previous year questions too when a practice-only exam has them", () => {
    const m = buildExamHome(cbse10, [], {
      examId: null,
      totalPublicQuestions: 1416,
      pastYearQuestions: 3415,
      hasShippedNotes: false,
    });
    expect(m.pastYearQuestions).toBe(3415);
    expect(examHomeDescription(m)).toMatch(/^CBSE Class 10 on PYQ Vault: 3,415 previous year and 1,416 practice questions, /);
  });
});

// Site-coherence review (2026-11-07): AFCAT's hub said 133 past-year questions
// at the top, 42 in its chapter list, and never mentioned its 4,689 practice
// questions. Board exams' mocks were called "timed mocks of real papers".
describe("exam home counts and wording", () => {
  it("names the practice questions of an exam that is not practice-only", () => {
    const m = buildExamHome(getExamBySlug("afcat")!, [], {
      examId: null,
      totalPublicQuestions: 133,
      practiceQuestions: 4689,
      hasShippedNotes: false,
    });
    expect(examHomeDescription(m)).toMatch(/^AFCAT on PYQ Vault: 133 previous year and 4,689 practice questions/);
  });

  it("calls a board exam's mocks chapter tests", () => {
    const m = buildExamHome(getExamBySlug("mh-hsc-12")!, [], {
      examId: null,
      totalPublicQuestions: 343,
      hasShippedNotes: false,
    });
    expect(examHomeDescription(m)).toContain("timed chapter tests");
    expect(examHomeDescription(m)).not.toContain("mocks of real papers");
  });

  it("counts the questions the chapter list leaves out (chapters under 15)", () => {
    const m = buildExamHome(jee, landings, {
      examId: "exam-uuid",
      totalPublicQuestions: 400,
      hasShippedNotes: false,
    });
    // 115 + 130 + 90 listed.
    expect(unlistedQuestions(m)).toBe(65);
  });

  it("never reports a negative remainder", () => {
    const m = buildExamHome(jee, landings, { examId: null, totalPublicQuestions: 100, hasShippedNotes: false });
    expect(unlistedQuestions(m)).toBe(0);
  });
});

// State boards on /board (2026-12-07): the exam page links the board's /board
// hub with a label that says what is there, never "textbook solutions" for a
// board whose page holds past questions only.
describe("a state board's exam page", () => {
  const home = (slug: string) =>
    buildExamHome(getExamBySlug(slug)!, [], { examId: null, totalPublicQuestions: 359, hasShippedNotes: false });

  it("links an NCERT board's hub and says what it holds", () => {
    const m = home("kerala-12");
    expect(m.links.board).toBe("/board/kerala-12");
    expect(m.boardKind).toBe("ncert");
    expect(boardLinkLabel(m.boardKind!)).toBe("NCERT chapters with the board's past questions");
    expect(examHomeDescription(m)).toContain("and worked solutions and the NCERT textbook, chapter by chapter.");
    expect(examHomeDescription(m)).not.toContain("textbook-solutions");
  });

  it("links an own-books board's hub as past questions by chapter", () => {
    const m = home("tamil-nadu-12");
    expect(m.links.board).toBe("/board/tamil-nadu-12");
    expect(m.boardKind).toBe("pyqs");
    expect(boardLinkLabel(m.boardKind!)).toBe("Past questions, chapter by chapter");
    expect(examHomeDescription(m)).not.toContain("textbook");
  });

  it("keeps a textbook board as it was", () => {
    const m = home("cbse-10");
    expect(m.boardKind).toBe("textbook");
    expect(boardLinkLabel(m.boardKind!)).toBe("Textbook solutions, exercise by exercise");
    expect(home("jee-mains").boardKind).toBeNull();
  });
});
