import { describe, expect, it } from "vitest";
import { readFileSync } from "fs";
import { join } from "path";
import { EXAM_REGISTRY } from "@/lib/exam/examContext";
import { buildExamMenu } from "@/lib/nav/examMenuBuild";
import { orderMenuSubjects, orderSubjectNames } from "@/lib/nav/menuSubjects";
import { parseSubjectHash, subjectHash } from "@/lib/nav/subjectPick";
import { mineFirstItems } from "@/lib/pyqs/examMenu";
import { pyqsSideNav } from "@/lib/pyqs/pyqsNav";
import { mockMenuSubjects, mockSideNav } from "@/lib/mocks/mocksNav";
import { notesExamSideNav, notesReadingSideNav } from "@/lib/notes/notesNav";
import { homeworkSideNav } from "@/lib/homework/chapters";
import { boardSideNav } from "@/lib/board/boardNav";
import type { MockListItem } from "@/lib/mocks/query";

// Owner, 2026-12-29: the five bottom tabs opened four different menus. One
// builder now makes all five, so order, headings and folds cannot drift apart.

const ALL = EXAM_REGISTRY.map((e) => e.slug as string);
const plans = EXAM_REGISTRY.filter((e) => e.site !== "intl").map((e) => ({
  slug: `${e.slug}-x`, title: `${e.displayName} Physics`, examName: e.examName, subjectName: "Physics",
}));
const MENUS = {
  pyqs: pyqsSideNav(ALL, "nda"),
  asked: homeworkSideNav(plans, "NDA"),
  notes: notesExamSideNav("nda"),
  mocks: mockSideNav("nda"),
  board: boardSideNav("cbse-12"),
};

describe("the five tabs share one exam menu", () => {
  const reference = buildExamMenu({ allHref: "/", examHref: (s) => `/${s}`, examSlugs: ALL });
  const place = new Map(reference.map((i, n) => [i.slug, { n, i }]));

  for (const [tab, items] of Object.entries(MENUS)) {
    it(`${tab}: All exams first, then every exam in the shared order, stage and heading`, () => {
      expect(items[0].label).toBe("All exams");
      const exams = items.slice(1);
      expect(exams.length).toBeGreaterThan(5);
      let last = -1;
      for (const item of exams) {
        // A family shown as one link (Mocks' MPSC) stands where its first exam would.
        const spots = (item.members ?? [item.slug!]).map((s) => place.get(s)!).sort((a, b) => a.n - b.n);
        const ref = spots[0];
        expect(ref.n, item.label).toBeGreaterThan(last);
        last = ref.n;
        expect(item.group?.label, item.label).toBe(ref.i.group?.label);
        expect(item.group?.collapsible).toBe(true);
        expect(item.heading, item.label).toEqual(ref.i.heading);
      }
    });
  }

  it("marks the page's own exam, once", () => {
    for (const items of Object.values(MENUS)) expect(items.filter((i) => i.current)).toHaveLength(1);
  });

  it("lists the page's exam even when the tab holds nothing for it yet", () => {
    const nav = homeworkSideNav([plans[0]], "UPSC CAPF (AC)");
    expect(nav.find((i) => i.current)?.slug).toBe("capf-ac");
  });
});

describe("arranging the menu for the reader", () => {
  const nav = pyqsSideNav(["nda", "cds", "mht-cet", "cbse-10"], "nda");
  const view = (mine: string[]) => mineFirstItems(nav, mine).map((i) => [i.slug ?? null, i.group?.label ?? null, i.group?.eyebrow ?? null]);

  it("signed out: the page's exam under This exam, the stages under Choose another exam", () => {
    expect(view([])).toEqual([
      [null, null, null],
      ["nda", "This exam", null],
      ["cbse-10", "Class 4–10", "Choose another exam"],
      ["mht-cet", "Class 11–12 & droppers", "Choose another exam"],
      ["cds", "Graduation & after", "Choose another exam"],
    ]);
  });

  it("one of the student's own exams: first under Your exams", () => {
    expect(view(["mht-cet", "nda"]).slice(1, 3)).toEqual([["nda", "Your exams", null], ["mht-cet", "Your exams", null]]);
    expect(view(["mht-cet", "nda"])[3]).toEqual(["cbse-10", "Class 4–10", "Other exams"]);
  });

  it("an exam that is not theirs: This exam, then Your exams, each exam once", () => {
    const out = view(["cds"]);
    expect(out.slice(1, 3)).toEqual([["nda", "This exam", null], ["cds", "Your exams", null]]);
    expect(out.filter((r) => r[0] === "nda")).toHaveLength(1);
  });
});

describe("subjects under the page's exam", () => {
  it("come in one order on every tab: the core four, then A to Z", () => {
    const names = ["Static GK", "Biology", "English", "Chemistry", "Mathematics", "Physics"];
    expect(orderMenuSubjects(names.map((label) => ({ key: label, label, href: "#" }))).map((s) => s.label)).toEqual([
      "Mathematics", "Physics", "Chemistry", "Biology", "English", "Static GK",
    ]);
  });

  it("the past papers page lists subject names in that same order", () => {
    expect(orderSubjectNames(["Biology", "Chemistry", "Computer Science", "English", "Mathematics", "Physics"])).toEqual([
      "Mathematics", "Physics", "Chemistry", "Biology", "Computer Science", "English",
    ]);
  });

  it("Notes and Most Asked open the subject's own page, named the same way", () => {
    const notes = notesExamSideNav("nda").find((i) => i.current)!.subjects!;
    expect(notes[0]).toMatchObject({ label: "Mathematics", href: "/notes/nda-maths" });
    expect(notes.map((s) => s.label)).toContain("Physics");
    const asked = homeworkSideNav([{ slug: "nda-maths", title: "NDA Maths", examName: "NDA", subjectName: "Mathematics" }], "NDA");
    expect(asked.find((i) => i.current)!.subjects).toEqual([{ key: "nda-maths", label: "Mathematics", href: "/homework/nda-maths" }]);
  });

  it("PYQs opens the exam page on that subject, and marks a chapter page's own", () => {
    const nav = pyqsSideNav(["nda"], "nda", [{ slug: "physics", name: "Physics" }, { slug: "mathematics", name: "Mathematics" }], "physics");
    expect(nav.find((i) => i.current)!.subjects).toEqual([
      { key: "mathematics", label: "Mathematics", href: "/questions/nda#subject=mathematics" },
      { key: "physics", label: "Physics", href: "/questions/nda#subject=physics", current: true },
    ]);
  });

  const mock = (o: Partial<MockListItem>) => ({ source: "pyq", scope: "full", examName: "NDA", paperCode: "maths", sections: [], ...o }) as MockListItem;
  it("Mocks: an exam's papers when it has two, else the subjects of its chapter tests, else none", () => {
    expect(mockMenuSubjects("nda", [mock({ paperCode: "gat" }), mock({}), mock({})])).toEqual([
      { key: "mathematics", label: "Mathematics", href: "/mock/exam/nda#subject=mathematics" },
      { key: "gat", label: "GAT", href: "/mock/exam/nda#subject=gat" },
    ]);
    const chapter = (label: string) => mock({ examName: "CBSE Class 12", paperCode: "chapter-mcq", scope: "sectional", sections: [{ label }] as never });
    expect(mockMenuSubjects("cbse-12", [chapter("Physics"), chapter("Biology"), chapter("Physics")])).toEqual([
      { key: "Physics", label: "Physics", href: "/mock/exam/cbse-12/sectional#subject=Physics" },
      { key: "Biology", label: "Biology", href: "/mock/exam/cbse-12/sectional#subject=Biology" },
    ]);
    expect(mockMenuSubjects("neet", [mock({ examName: "NEET" })])).toEqual([]);
  });

  it("the subject in an address survives spaces and symbols, and junk reads as none", () => {
    expect(parseSubjectHash(subjectHash("Physics & Chemistry"))).toBe("Physics & Chemistry");
    for (const h of ["", "#top", "#subject=", "#subject=%E0%A4%A"]) expect(parseSubjectHash(h)).toBeNull();
  });
});

describe("inside a notes chapter the topics stay, under a short exam and subject menu", () => {
  it("All exams, the exam with its subjects folded, then the page's own list", () => {
    const nav = notesReadingSideNav("NDA", "This chapter", [{ href: "/notes/nda-maths/sets", label: "Chapter overview" }]);
    expect(nav.map((i) => [i.label, i.group?.label ?? null])).toEqual([["All exams", null], ["NDA", null], ["Chapter overview", "This chapter"]]);
    expect(nav[1].subjectsClosed).toBe(true);
    expect(nav[1].subjects!.length).toBeGreaterThan(2);
  });
});

describe("every tab's button and title match", () => {
  const read = (p: string) => readFileSync(join(__dirname, "..", "src/app", p), "utf8");
  for (const p of [
    "questions/[examSlug]/page.tsx", "questions/[examSlug]/[subjectSlug]/[chapterSlug]/page.tsx",
    "homework/page.tsx", "homework/exam/[examSlug]/page.tsx", "homework/[planSlug]/page.tsx", "homework/[planSlug]/days/page.tsx",
    "notes/page.tsx", "notes/_components/NotesExamHub.tsx", "notes/_components/NotesSubjectLanding.tsx",
    "mock/page.tsx", "mock/exam/[examSlug]/page.tsx", "mock/exam/[examSlug]/[type]/page.tsx", "mock/exam/[examSlug]/download/page.tsx",
  ]) {
    it(p, () => {
      const src = read(p);
      const shells = src.match(/<GuideShell\b/g)!.length;
      expect(src.match(/sideNavLabel="Exams"/g)?.length).toBe(shells);
      expect(src.match(/\bmineFirst\b/g)?.length).toBe(shells);
    });
  }
  for (const p of ["board/page.tsx", "board/[examSlug]/page.tsx", "board/[examSlug]/[subjectRoute]/[chapterSlug]/page.tsx"]) {
    it(p, () => expect(read(p)).toContain("<BoardExamsButton"));
  }
});
