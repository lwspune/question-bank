import { describe, it, expect } from "vitest";
import {
  BOARD_EXAMS,
  STATE_BOARD_EXAMS,
  getExamBySlug,
  resolveBoardHref,
  isOnBoard,
} from "@/lib/exam/examContext";
import {
  boardShortName,
  mergeStateBoardHub,
  stateChapterDetail,
  stateChapterSeo,
  stateBoardSitemapChapters,
  borrowsSubject,
  type BoardSubjectChapters,
} from "@/lib/board/stateBoard";
import { stateBoardIndexGroups } from "@/lib/board/examIndex";
import { buildExamFacts, examFactFromEntry } from "@/lib/chat/facts";
import { MIN_QUESTIONS_FOR_LANDING } from "@/lib/questions/landingMin";

/**
 * State boards on /board (2026-12-07): a board that follows NCERT borrows the
 * CBSE board exam's textbook chapters by name; a board with its own books shows
 * its past questions only. Mockups approved by the owner the same day.
 */

describe("the registry's state boards", () => {
  it("names the fifteen state-board exams and which book each follows (CISCE since 2026-12-07)", () => {
    const map = Object.fromEntries(STATE_BOARD_EXAMS.map((e) => [e.slug, e.stateBoard!.textbook]));
    expect(map).toEqual({
      "up-board-10": "cbse-10",
      "up-board-12": "cbse-12",
      "karnataka-12": "cbse-12",
      "bihar-12": "cbse-12",
      "bihar-10": "cbse-10",
      "mp-12": "cbse-12",
      "rajasthan-12": "cbse-12",
      "rajasthan-10": "cbse-10",
      "mp-10": "cbse-10",
      "karnataka-10": "cbse-10",
      "kerala-12": "cbse-12",
      "isc-12": "cbse-12", // 30 of 39 chapters share an NCERT name (owner: option A)
      "icse-10": null, // own books: 5 of 59 chapters match CBSE's
      "tamil-nadu-12": null,
      "telangana-12": null,
    });
  });

  it("never makes a state board a textbook board too", () => {
    const board = new Set(BOARD_EXAMS.map((e) => e.slug));
    expect(STATE_BOARD_EXAMS.filter((e) => board.has(e.slug))).toEqual([]);
  });

  // A textbook borrowed from the wrong class would be a silent wrong page.
  it("borrows a textbook only from a textbook board of the same class", () => {
    for (const e of STATE_BOARD_EXAMS) {
      const tb = e.stateBoard!.textbook;
      if (!tb) continue;
      const target = getExamBySlug(tb);
      expect(target?.boardExam, `${e.slug} -> ${tb}`).toBe(true);
      expect(target?.std, `${e.slug} -> ${tb}`).toBe(e.std);
    }
  });

  it("sends the Board tab to a state board's own hub", () => {
    expect(resolveBoardHref("kerala-12")).toBe("/board/kerala-12");
    expect(resolveBoardHref("tamil-nadu-12")).toBe("/board/tamil-nadu-12");
    expect(resolveBoardHref("nda")).toBe("/board");
    expect(isOnBoard(getExamBySlug("kerala-12"))).toBe(true);
    expect(isOnBoard(getExamBySlug("cbse-12"))).toBe(true);
    expect(isOnBoard(getExamBySlug("nda"))).toBe(false);
  });

  it("shortens a board's name for labels", () => {
    expect(boardShortName(getExamBySlug("kerala-12")!)).toBe("Kerala");
    expect(boardShortName(getExamBySlug("up-board-10")!)).toBe("UP");
    expect(boardShortName(getExamBySlug("karnataka-12")!)).toBe("Karnataka");
  });
});

const ch = (subjectRoute: string, name: string, count: number, chapterId = `${subjectRoute}/${name}`) => ({
  name,
  chapterSlug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
  subjectRoute,
  count,
  chapterId,
});
const subject = (name: string, chapters: ReturnType<typeof ch>[]): BoardSubjectChapters => ({
  subjectId: name,
  subjectName: name,
  subjectRoute: name.toLowerCase(),
  chapters,
});

describe("mergeStateBoardHub", () => {
  const textbook = [
    subject("Physics", [ch("physics", "Electric Charges", 35), ch("physics", "Current Electricity", 16)]),
    subject("Chemistry", [ch("chemistry", "Solutions", 66), ch("chemistry", "Electrochemistry", 43), ch("chemistry", "Amines", 28)]),
  ];
  const pyqs = [
    subject("Chemistry", [
      ch("chemistry", "Electrochemistry", 24),
      ch("chemistry", "The Solid State", 21),
      ch("chemistry", "Solutions", 27),
    ]),
    subject("Physics", [ch("physics", "Current Electricity", 6)]),
  ];

  it("lists every NCERT chapter in book order, with the board's count where it asked one", () => {
    const hub = mergeStateBoardHub(pyqs, textbook);
    const chem = hub.find((s) => s.subjectName === "Chemistry")!;
    expect(chem.ncert.map((c) => [c.name, c.textbookCount, c.pyqCount])).toEqual([
      ["Solutions", 66, 27],
      ["Electrochemistry", 43, 24],
      ["Amines", 28, 0],
    ]);
  });

  it("puts the board's chapters the book does not have in their own list", () => {
    const chem = mergeStateBoardHub(pyqs, textbook).find((s) => s.subjectName === "Chemistry")!;
    expect(chem.other.map((c) => [c.name, c.textbookCount, c.pyqCount])).toEqual([["The Solid State", null, 21]]);
  });

  it("orders subjects Physics, Chemistry, Mathematics, Biology", () => {
    const hub = mergeStateBoardHub(
      [subject("Biology", [ch("biology", "A", 1)]), subject("Mathematics", [ch("mathematics", "B", 1)]), ...pyqs],
      null
    );
    expect(hub.map((s) => s.subjectName)).toEqual(["Physics", "Chemistry", "Mathematics", "Biology"]);
  });

  it("with no textbook, every chapter is past questions only", () => {
    const chem = mergeStateBoardHub(pyqs, null).find((s) => s.subjectName === "Chemistry")!;
    expect(chem.ncert).toEqual([]);
    expect(chem.other.map((c) => c.name)).toEqual(["Electrochemistry", "The Solid State", "Solutions"]);
  });

  // Karnataka SSLC (2026-12-08): Maths and Science from NCERT, Social Science
  // from Karnataka's own book, so CBSE's 22 Social Science chapters must not
  // be listed as if Karnataka asked from them.
  it("leaves out a textbook subject the board teaches from its own book", () => {
    const hub = mergeStateBoardHub(pyqs, textbook, ["Chemistry"]);
    const chem = hub.find((s) => s.subjectName === "Chemistry")!;
    expect(chem.ncert).toEqual([]);
    expect(chem.other.map((c) => c.name)).toEqual(["Electrochemistry", "The Solid State", "Solutions"]);
    expect(hub.find((s) => s.subjectName === "Physics")?.ncert.map((c) => c.name)).toEqual(["Electric Charges", "Current Electricity"]);
  });

  it("keeps a textbook subject the board never asked from", () => {
    const hub = mergeStateBoardHub([subject("Chemistry", [ch("chemistry", "Solutions", 2)])], textbook);
    expect(hub.find((s) => s.subjectName === "Physics")?.ncert.map((c) => c.pyqCount)).toEqual([0, 0]);
  });
});

describe("borrowsSubject", () => {
  it("borrows every subject of an NCERT board but those it teaches from its own book", () => {
    const ka = getExamBySlug("karnataka-10")!;
    expect(borrowsSubject(ka, "Mathematics")).toBe(true);
    expect(borrowsSubject(ka, "Science")).toBe(true);
    expect(borrowsSubject(ka, "Social Science")).toBe(false);
    expect(borrowsSubject(getExamBySlug("mp-10")!, "Social Science")).toBe(true);
    expect(borrowsSubject(getExamBySlug("tamil-nadu-12")!, "Physics")).toBe(false);
  });
});

describe("stateChapterDetail", () => {
  it("says what the chapter page holds", () => {
    expect(stateChapterDetail({ textbookCount: 66, pyqCount: 10 }, "Kerala")).toBe(
      "66 NCERT questions · 10 Kerala past questions"
    );
    expect(stateChapterDetail({ textbookCount: 28, pyqCount: 0 }, "Kerala")).toBe("28 NCERT questions");
    expect(stateChapterDetail({ textbookCount: null, pyqCount: 21 }, "Bihar")).toBe("21 Bihar past questions");
    expect(stateChapterDetail({ textbookCount: null, pyqCount: 1 }, "Bihar")).toBe("1 Bihar past question");
  });
});

describe("stateChapterSeo", () => {
  it("points an NCERT chapter at the textbook board's page, which Google keeps", () => {
    expect(
      stateChapterSeo({ examSlug: "kerala-12", textbookSlug: "cbse-12", hasTextbook: true, pyqCount: 3, subjectRoute: "chemistry", chapterSlug: "solutions" })
    ).toEqual({ canonical: "/board/cbse-12/chemistry/solutions", index: true });
  });

  it("indexes a past-questions-only chapter only at the landing-page size", () => {
    const base = { examSlug: "bihar-12", textbookSlug: "cbse-12", hasTextbook: false, subjectRoute: "chemistry", chapterSlug: "the-solid-state" };
    expect(stateChapterSeo({ ...base, pyqCount: MIN_QUESTIONS_FOR_LANDING })).toEqual({
      canonical: "/board/bihar-12/chemistry/the-solid-state",
      index: true,
    });
    expect(stateChapterSeo({ ...base, pyqCount: MIN_QUESTIONS_FOR_LANDING - 1 }).index).toBe(false);
  });
});

describe("stateBoardSitemapChapters", () => {
  it("lists only the board's own chapters big enough to index", () => {
    const hub = mergeStateBoardHub(
      [subject("Chemistry", [ch("chemistry", "Solutions", 30), ch("chemistry", "The Solid State", 21), ch("chemistry", "Polymers", 13)])],
      [subject("Chemistry", [ch("chemistry", "Solutions", 66)])]
    );
    expect(stateBoardSitemapChapters(hub).map((c) => c.chapterSlug)).toEqual(["the-solid-state"]);
  });
});

describe("the /board index's state boards", () => {
  const groups = stateBoardIndexGroups();

  it("lists every state board exam exactly once", () => {
    const slugs = groups.flatMap((g) => (g.kind === "family" ? g.classes.map((c) => c.slug) : [g.card.slug]));
    expect(slugs.sort()).toEqual(STATE_BOARD_EXAMS.map((e) => e.slug).sort());
  });

  it("gives each board its own heading, alphabetical, even with one class", () => {
    expect(groups.map((g) => (g.kind === "family" ? g.label : "flat"))).toEqual([
      "Bihar Board",
      "CISCE", // ICSE Class 10 + ISC Class 12, the picker's family name (2026-12-07)
      "Karnataka Board",
      "Kerala Board",
      "MP Board",
      "Rajasthan Board",
      "Tamil Nadu Board",
      "Telangana Board",
      "UP Board",
    ]);
  });

  it("tags each class with what its page holds, classes in order", () => {
    const up = groups.find((g) => g.kind === "family" && g.label === "UP Board");
    expect(up?.kind === "family" && up.classes.map((c) => [c.slug, c.tag])).toEqual([
      ["up-board-10", "NCERT book"],
      ["up-board-12", "NCERT book"],
    ]);
    const tn = groups.find((g) => g.kind === "family" && g.label === "Tamil Nadu Board");
    expect(tn?.kind === "family" && tn.classes.map((c) => c.tag)).toEqual(["Past questions"]);
  });
});

describe("V's fact for a state board", () => {
  it("says where its chapters are and which book it follows", () => {
    const kerala = buildExamFacts([examFactFromEntry(getExamBySlug("kerala-12")!, null)])[0];
    expect(kerala).toContain("/board/kerala-12");
    expect(kerala).toContain("follows the NCERT books");
    const tn = buildExamFacts([examFactFromEntry(getExamBySlug("tamil-nadu-12")!, null)])[0];
    expect(tn).toContain("/board/tamil-nadu-12");
    expect(tn).toContain("own textbooks");
    expect(tn).not.toContain("follows the NCERT books");
    const ka = buildExamFacts([examFactFromEntry(getExamBySlug("karnataka-10")!, null)])[0];
    expect(ka).toContain("follows the NCERT books");
    expect(ka).toContain("Social Science from its own book");
  });
});

describe("a past-questions-only chapter's title", () => {
  it("does not promise textbook solutions", async () => {
    const { boardChapterPyqTitle } = await import("@/lib/seo/pageTitles");
    const t = boardChapterPyqTitle({ chapterName: "Complex Numbers", examDisplay: "Tamil Nadu Board Class 12", subjectName: "Mathematics" });
    expect(t.startsWith("Complex Numbers")).toBe(true);
    expect(t).toMatch(/Past Questions|PYQs/);
    expect(t).not.toContain("Textbook");
  });
});
