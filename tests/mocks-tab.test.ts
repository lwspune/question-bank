/**
 * The Mocks tab, a board exam's subject buttons and its chapter test names
 * (owner, 2026-12-30): the tab opens the exam the page is about, an exam with
 * chapter tests alone picks a subject on its own page, and on a phone a row
 * shows the chapter's name alone.
 */
import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { mocksTabHref } from "@/lib/mocks/tabHref";
import { chapterNames, chapterSubjects, chapterTestsOnly } from "@/lib/mocks/chapterTestHub";
import type { MockListItem } from "@/lib/mocks/query";
import MockHubSubjects from "@/app/mock/_components/MockHubSubjects";
import MockCatalogueList from "@/app/mock/_components/MockCatalogueList";
import { ChapterTitle } from "@/app/mock/_components/ChapterTitle";

const test = (subject: string, n: number, name: string, over: Partial<MockListItem> = {}) =>
  ({
    id: `${subject}-${n}`,
    slug: `mh-hsc-12-chapter-${subject.toLowerCase()}-${String(n).padStart(2, "0")}-x`,
    title: `MH HSC 12 ${name} — Chapter test`,
    examName: "Maharashtra HSC Class 12",
    paperCode: "chapter",
    pyqYear: null,
    pyqMonth: null,
    source: "pyq",
    scope: "sectional",
    durationSecs: 900,
    totalQuestions: 10,
    totalMarks: 10,
    sections: [{ key: "k", label: subject, count: 10 }],
    ...over,
  }) as MockListItem;

const HSC = [
  test("Biology", 1, "Inheritance and Variation"),
  test("Mathematics", 1, "Mathematical Logic"),
  ...["Rotational Dynamics", "Mechanical Properties of Fluids", "Thermodynamics", "Oscillations", "Wave Optics", "Electrostatics"].map(
    (name, i) => test("Physics", i + 1, name)
  ),
  test("Chemistry", 1, "Solid State"),
];

describe("mocksTabHref", () => {
  const tab = (path: string | null, examSlug: string | null = null, mockHref = "/mock") =>
    mocksTabHref({ mockHref, examSlug, path });

  it("opens the mocks of the exam the page is about", () => {
    expect(tab("/questions/mh-hsc-12")).toBe("/mock/exam/mh-hsc-12");
    expect(tab("/notes/nda-maths/statistics")).toBe("/mock/exam/nda");
    expect(tab("/mock/mht-cet-2026-may-19-s2-maths")).toBe("/mock/exam/mht-cet");
    expect(tab("/questions/ssc-cgl-tier-2")).toBe("/mock/exam/ssc-cgl-tier-2");
  });

  it("goes up from a list of tests to the exam, and from the exam page to every exam", () => {
    expect(tab("/mock/exam/nda/past-papers")).toBe("/mock/exam/nda");
    expect(tab("/mock/exam/nda")).toBe("/mock");
    expect(tab("/mock/exam/nda/")).toBe("/mock");
  });

  it("keeps the full list where the page names no exam, one with no mocks, or an intl one", () => {
    for (const p of ["/", "/mock", "/mock/exam/mpsc", "/board/bihar-12", "/questions/cbse-11", "/notes/imat"]) expect(tab(p), p).toBe("/mock");
    expect(tab(null)).toBe("/mock");
  });

  it("lets a saved exam win, with or without mocks", () => {
    expect(tab("/questions/mh-hsc-12", "nda", "/mock/exam/nda")).toBe("/mock/exam/nda");
    expect(tab("/questions/mh-hsc-12", "cbse-11", "/mock")).toBe("/mock");
  });
});

describe("chapter tests by subject", () => {
  it("is for an exam with chapter tests alone, in two subjects or more", () => {
    expect(chapterTestsOnly(HSC)).toBe(true);
    expect(chapterTestsOnly([...HSC, test("Physics", 9, "Paper", { scope: "full" })])).toBe(false);
    expect(chapterTestsOnly(HSC.filter((m) => m.sections[0]?.label === "Physics"))).toBe(false);
    expect(chapterTestsOnly([])).toBe(false);
  });

  it("puts the science subjects first, then A to Z, with every test once in book order", () => {
    const groups = chapterSubjects(HSC);
    expect(groups.map((g) => g.key)).toEqual(["Physics", "Chemistry", "Mathematics", "Biology"]);
    expect(groups[0].items[1].title).toContain("Mechanical Properties of Fluids");
    expect(groups.flatMap((g) => g.items)).toHaveLength(HSC.length);
    const ssc = chapterSubjects([test("History", 1, "A"), test("Algebra", 1, "B"), test("Geometry", 1, "C")]);
    expect(ssc.map((g) => g.key)).toEqual(["Algebra", "Geometry", "History"]);
  });
});

describe("chapterNames", () => {
  const names = (titles: string[]) => [...chapterNames(titles.map((title, i) => ({ id: String(i), title }))).values()];

  it("drops the words every test repeats", () => {
    expect(names(["MH HSC 12 Solid State — Chapter test", "MH HSC 12 Thermodynamics — Chapter test"])).toEqual(["Solid State", "Thermodynamics"]);
    expect(names(["MPSC Group B & C Biology — Chapter test", "MPSC Group B & C Indian Economy — Chapter test"])).toEqual(["Biology", "Indian Economy"]);
  });

  it("keeps a dash inside a name, never empties one, and leaves papers alone", () => {
    expect(names(["CDS Indian Geography — Physical Features — Chapter test", "CDS Vocabulary — Chapter test"])).toEqual(["Indian Geography · Physical Features", "Vocabulary"]);
    expect(names(["NDA Biology — Chapter test", "NDA Biology Basics — Chapter test"])).toEqual(["Biology", "Biology Basics"]);
    expect(names(["NDA 2026 (II) — Paper I", "NDA 2026 (I) — Paper I"])).toEqual([]);
    expect(names(["NDA Vocabulary — Chapter test"])).toEqual([]);
  });
});

describe("the pages", () => {
  const html = renderToStaticMarkup(createElement(MockHubSubjects, { examSlug: "mh-hsc-12", mocks: HSC, href: "/mock/exam/mh-hsc-12/sectional" }));

  it("opens on Physics and keeps every subject's tests in the HTML", () => {
    expect(html).toMatch(/aria-pressed="true"[^>]*>Physics/);
    expect(html).toContain(">Maths");
    expect(html).toContain("mh-hsc-12-chapter-biology-01-x");
    expect(html).toContain("mh-hsc-12-chapter-chemistry-01-x");
  });

  it("keeps the buttons on one line on a phone, however many subjects", () => {
    expect(html).toContain("max-sm:flex-nowrap");
    expect(html).toContain("max-sm:overflow-x-auto");
  });

  it("lists five and sends Show all to the same subject", () => {
    expect(html).toContain("Show all 6 Physics tests");
    expect(html).toContain('href="/mock/exam/mh-hsc-12/sectional#subject=Physics"');
    expect(html).not.toContain("Show all 1 ");
    expect(html).not.toContain("chapter-physics-06");
  });

  it("hides the repeated words on phones only, so they stay in the HTML", () => {
    const row = renderToStaticMarkup(createElement(ChapterTitle, { title: "MH HSC 12 Solid State · Chapter test", name: "Solid State" }));
    expect(row).toBe('<span class="max-sm:hidden">MH HSC 12 </span>Solid State<span class="max-sm:hidden"> · Chapter test</span>');
    expect(renderToStaticMarkup(createElement(ChapterTitle, { title: "2026 (II)" }))).toBe("2026 (II)");
  });

  it("does the same on the Show all page", () => {
    const list = renderToStaticMarkup(createElement(MockCatalogueList, { groups: chapterSubjects(HSC), subjectFilterExam: "mh-hsc-12" }));
    expect(list).toContain('<span class="max-sm:hidden">MH HSC 12 </span>Solid State');
    expect(list).toMatch(/aria-pressed="true"[^>]*>Physics/);
  });
});
