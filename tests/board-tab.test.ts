/**
 * The Board tab, the order of a class's subjects, and the way on from the end
 * of a chapter (owner, 2026-12-30).
 */
import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { boardTabHref } from "@/lib/board/tabHref";
import { nextBoardChapter, orderBoardSubjects } from "@/lib/board/hub";
import ChapterEndNav from "@/app/board/_components/ChapterEndNav";

describe("boardTabHref", () => {
  const tab = (path: string | null, examSlug: string | null = null, targetExams: string[] = []) =>
    boardTabHref({ examSlug, targetExams, path });

  it("opens the class the page is about", () => {
    expect(tab("/questions/mh-hsc-12")).toBe("/board/mh-hsc-12");
    expect(tab("/notes/cbse-12-physics/electrostatics")).toBe("/board/cbse-12");
    expect(tab("/board/bihar-12/physics/wave-optics")).toBe("/board/bihar-12");
  });

  it("goes from the class page up to every class", () => {
    expect(tab("/board/mh-hsc-12")).toBe("/board");
    expect(tab("/board/mh-hsc-12/")).toBe("/board");
    expect(tab("/board/mh-hsc-12", null, ["mh-hsc-12"])).toBe("/board");
  });

  it("keeps the full list where the page has no board book, and before the saved exam is read", () => {
    for (const p of ["/", "/board", "/questions/mht-cet", "/notes/imat"]) expect(tab(p), p).toBe("/board");
    expect(tab(null, null, ["mh-hsc-12"])).toBe("/board");
  });

  it("opens the one board class a student chose, whatever the page", () => {
    expect(tab("/questions/mht-cet", null, ["mht-cet", "mh-hsc-12"])).toBe("/board/mh-hsc-12");
    expect(tab("/questions/cbse-12", null, ["mh-hsc-12"])).toBe("/board/mh-hsc-12");
    expect(tab("/questions/cbse-12", null, ["mh-hsc-12", "cbse-12"])).toBe("/board");
  });

  it("lets a saved board class win; a saved exam with no board book does not hide the class", () => {
    expect(tab("/questions/cbse-12", "mh-hsc-12", ["cbse-12"])).toBe("/board/mh-hsc-12");
    expect(tab(null, "mh-hsc-12")).toBe("/board/mh-hsc-12");
    expect(tab("/questions/mht-cet", "mht-cet", ["mht-cet", "mh-hsc-12"])).toBe("/board/mh-hsc-12");
    expect(tab("/questions/mht-cet", "mht-cet", ["mht-cet"])).toBe("/board");
  });
});

describe("orderBoardSubjects", () => {
  const order = (...names: string[]) => orderBoardSubjects(names.map((subjectName) => ({ subjectName }))).map((s) => s.subjectName);

  it("puts Physics, Chemistry, Maths and Biology first in Class 11 and 12", () => {
    expect(order("Chemistry", "Mathematics", "Biology", "Geography", "Physics", "Information Technology")).toEqual([
      "Physics", "Chemistry", "Mathematics", "Biology", "Geography", "Information Technology",
    ]);
    expect(order("Zoology", "Mathematics", "Botany", "Physics", "Chemistry")).toEqual(["Physics", "Chemistry", "Mathematics", "Botany", "Zoology"]);
  });

  it("puts science, maths, social science, then languages in Class 9 and 10", () => {
    expect(order("Social Science", "Mathematics", "Science")).toEqual(["Science", "Mathematics", "Social Science"]);
    expect(
      order("Hindi", "Sanskrit", "Geometry", "Algebra", "Geography", "Hindi (Composite)", "Science and Technology II", "History", "Political Science", "Science and Technology I", "Sanskrit (Composite)")
    ).toEqual([
      "Science and Technology I", "Science and Technology II", "Algebra", "Geometry", "History", "Political Science", "Geography",
      "Hindi", "Hindi (Composite)", "Sanskrit", "Sanskrit (Composite)",
    ]);
  });
});

describe("the end of a chapter", () => {
  const list = [
    { name: "Rotational Dynamics", chapterSlug: "rotational-dynamics" },
    { name: "Mechanical Properties of Fluids", chapterSlug: "mechanical-properties-of-fluids" },
  ];

  it("names the chapter after this one, and none after the last or for one not listed", () => {
    expect(nextBoardChapter(list, "rotational-dynamics")).toEqual(list[1]);
    expect(nextBoardChapter(list, "mechanical-properties-of-fluids")).toBeNull();
    expect(nextBoardChapter(list, "elsewhere")).toBeNull();
    expect(nextBoardChapter([], "rotational-dynamics")).toBeNull();
  });

  it("links the next chapter, and the class page on this subject", () => {
    const html = renderToStaticMarkup(
      createElement(ChapterEndNav, { examSlug: "mh-hsc-12", subjectRoute: "physics", subjectName: "Physics", next: list[1] })
    );
    expect(html).toContain('href="/board/mh-hsc-12/physics/mechanical-properties-of-fluids"');
    expect(html).toContain("Next chapter");
    expect(html).toContain('href="/board/mh-hsc-12#subject=physics"');
    expect(html).toContain("All Physics chapters");
  });

  it("keeps only the way back on the last chapter", () => {
    const html = renderToStaticMarkup(
      createElement(ChapterEndNav, { examSlug: "mh-hsc-12", subjectRoute: "physics", subjectName: "Physics", next: null })
    );
    expect(html).not.toContain("Next chapter");
    expect(html).toContain("All Physics chapters");
  });
});
