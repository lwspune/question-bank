import { describe, it, expect } from "vitest";
import { boardContinueTarget, HUB_BOARD_CHAPTERS, papersOnlySubjects } from "@/lib/board/hub";

/**
 * /board/<exam> lists every subject's chapters under tabs, and a signed-in
 * student gets a Continue card: the chapter (and book section) of the last
 * board question they answered.
 */
const chapters = {
  "ch-diff": { href: "/board/mh-hsc-12/maths/differentiation", name: "Differentiation", subjectName: "Mathematics" },
};

describe("boardContinueTarget", () => {
  it("names the chapter, subject and book section of the last question answered", () => {
    expect(boardContinueTarget({ chapterId: "ch-diff", sectionLabel: "Exercise 8.2" }, chapters)).toEqual({
      href: "/board/mh-hsc-12/maths/differentiation",
      chapterName: "Differentiation",
      subjectName: "Mathematics",
      sectionLabel: "Exercise 8.2",
    });
  });

  it("works without a section label", () => {
    expect(boardContinueTarget({ chapterId: "ch-diff", sectionLabel: null }, chapters)?.sectionLabel).toBeNull();
  });

  it("returns null for a question from another exam or an unlisted chapter", () => {
    expect(boardContinueTarget({ chapterId: "elsewhere", sectionLabel: "Exercise 1.1" }, chapters)).toBeNull();
  });

  it("returns null when there is no board answer yet", () => {
    expect(boardContinueTarget(null, chapters)).toBeNull();
  });

  it("shows six chapters per subject before Show all", () => {
    expect(HUB_BOARD_CHAPTERS).toBe(6);
  });
});

/**
 * A subject with published past papers but no textbook chapters (HSC English,
 * SSC Class 10 Marathi First Language) still gets a tab, holding only the
 * link to its papers. Without one, the hub never mentioned those papers.
 */
describe("papersOnlySubjects", () => {
  const paper = (examName: string, subjectName: string) => ({ examName, subjectName });
  const papers = [
    paper("Maharashtra HSC Class 12", "Physics"),
    paper("Maharashtra HSC Class 12", "Marathi"),
    paper("Maharashtra HSC Class 12", "English"),
    paper("Maharashtra HSC Class 12", "English"),
    paper("Maharashtra HSC Class 12", "Computer Science"),
    paper("CBSE Class 12", "English"),
  ];

  it("lists each subject with papers but no chapters, A to Z, with its paper count and link", () => {
    expect(papersOnlySubjects(papers, "Maharashtra HSC Class 12", "mh-hsc-12", ["Physics"])).toEqual([
      { subjectName: "Computer Science", subjectRoute: "computer-science", papers: { href: "/question-papers/mh-hsc-12/computer-science", count: 1 } },
      { subjectName: "English", subjectRoute: "english", papers: { href: "/question-papers/mh-hsc-12/english", count: 2 } },
      { subjectName: "Marathi", subjectRoute: "marathi", papers: { href: "/question-papers/mh-hsc-12/marathi", count: 1 } },
    ]);
  });

  it("leaves out a subject that already has chapters", () => {
    const names = papersOnlySubjects(papers, "Maharashtra HSC Class 12", "mh-hsc-12", ["Physics", "English"]).map((s) => s.subjectName);
    expect(names).not.toContain("English");
    expect(names).not.toContain("Physics");
  });

  it("ignores another exam's papers", () => {
    expect(papersOnlySubjects(papers, "CBSE Class 12", "cbse-12", ["English"])).toEqual([]);
  });

  it("returns nothing when there are no papers", () => {
    expect(papersOnlySubjects([], "Maharashtra HSC Class 12", "mh-hsc-12", [])).toEqual([]);
  });

  it("slugs a bracketed subject name the way the papers page does", () => {
    const [s] = papersOnlySubjects([paper("Maharashtra State Board Class 10", "Marathi (First Language)")], "Maharashtra State Board Class 10", "mh-ssc-10", []);
    expect(s.papers.href).toBe("/question-papers/mh-ssc-10/marathi-first-language");
  });
});
