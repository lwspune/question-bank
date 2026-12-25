/**
 * "Your exams first" in every Exams side menu (owner, 2026-12-04), not only
 * the PYQs pages': /mock, /notes/<exam>, /guide and /homework list exams too.
 * Each builder tags an exam's entry with its slug (a collapsed mock family
 * with its member exams), and each page turns `mineFirst` on. The first render
 * stays the plain list, so the cached pages are the same for everyone.
 */
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { mineFirstItems } from "@/lib/pyqs/examMenu";
import { mockSideNav } from "@/lib/mocks/mocksNav";
import { notesExamSideNav } from "@/lib/notes/notesNav";
import { buildGuideSideNav } from "@/lib/guide/guidesNav";
import { homeworkSideNav } from "@/lib/homework/chapters";
import { getExamBySlug } from "@/lib/exam/examContext";

describe("mineFirstItems with a family entry", () => {
  const items = [
    { href: "/mock", label: "All exams" },
    { href: "/mock/exam/nda", label: "NDA", slug: "nda" },
    { href: "/mock/exam/mpsc", label: "MPSC", slug: "mpsc", members: ["mpsc-group-b-c", "mpsc-state-services-prelims"] },
  ];

  it("lists the family under Your exams when the student's exam is one of its members", () => {
    expect(mineFirstItems(items, ["mpsc-group-b-c"]).map((i) => [i.label, i.group?.label ?? null])).toEqual([
      ["All exams", null],
      ["MPSC", "Your exams"],
      ["NDA", "Other exams"],
    ]);
  });

  it("lists a family once when the student has two of its members", () => {
    const out = mineFirstItems(items, ["mpsc-group-b-c", "mpsc-state-services-prelims", "nda"]);
    expect(out.map((i) => i.label)).toEqual(["All exams", "MPSC", "NDA"]);
    expect(out.filter((i) => i.group?.label === "Your exams").map((i) => i.label)).toEqual(["MPSC", "NDA"]);
  });
});

const exams = <T extends { label: string }>(items: T[]): T[] => items.filter((i) => i.label !== "All exams");

describe("the menu builders tag each exam", () => {
  it("/mock: an exam by its slug, a family by its members", () => {
    const items = mockSideNav();
    for (const i of exams(items)) {
      expect(i.slug, i.label).toBeTruthy();
      if (i.alsoActive) expect(i.members).toEqual(i.alsoActive.map((h) => h.replace("/mock/exam/", "")));
      else expect(getExamBySlug(i.slug!)?.displayName).toBe(i.label);
    }
    expect(items.some((i) => i.members && i.members.length > 1)).toBe(true);
  });

  it("/notes/<exam> and /guide: every exam by its slug", () => {
    for (const items of [notesExamSideNav("nda"), buildGuideSideNav()]) {
      for (const i of exams(items)) expect(getExamBySlug(i.slug ?? "")?.displayName, i.label).toBe(i.label);
    }
  });

  it("/homework: exams by slug at the top level only (inside an exam the menu lists subjects)", () => {
    const plans = [
      { slug: "nda-maths", title: "NDA Maths", examName: "NDA", subjectName: "Mathematics" },
      { slug: "nda-gat", title: "NDA GAT", examName: "NDA", subjectName: "GAT" },
    ];
    expect(exams(homeworkSideNav(plans)).map((i) => i.slug)).toEqual(["nda"]);
    expect(exams(homeworkSideNav(plans, "NDA")).every((i) => i.slug === undefined)).toBe(true);
  });
});

describe("pages with an Exams menu list the student's exams first", () => {
  const ROOT = join(__dirname, "..", "src/app");
  const PAGES = [
    "mock/page.tsx",
    "mock/exam/[examSlug]/page.tsx",
    "mock/exam/[examSlug]/[type]/page.tsx",
    "mock/exam/[examSlug]/download/page.tsx",
    "notes/_components/NotesExamHub.tsx",
    "guide/page.tsx",
    "guide/nda/page.tsx",
    "guide/cds/page.tsx",
    "guide/jee-mains/page.tsx",
    "guide/mht-cet/page.tsx",
    "guide/reports/page.tsx",
    "homework/page.tsx",
  ];
  for (const p of PAGES) {
    it(p, () => {
      const src = readFileSync(join(ROOT, p), "utf8");
      const shells = src.match(/<GuideShell\b/g)?.length ?? 0;
      expect(shells).toBeGreaterThan(0);
      expect(src.match(/\bmineFirst\b/g)?.length ?? 0).toBe(shells);
    });
  }
});
