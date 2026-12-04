/**
 * The Homework tab (2026-11-04): where it leads, how a plan's chapters are listed
 * for their Top 10 PYQs, and how plans are grouped by exam. Pure.
 */
import { describe, expect, it } from "vitest";
import {
  HOMEWORK_HUB,
  examHomeworkPageHref,
  groupHref,
  topChapterHref,
  topListHref,
} from "@/lib/homework/links";
import { chapterNeighbours, groupItems, groupHeading, groupPlansByExam, homeworkExamLabel, homeworkSideNav, planChapters, wwwPlans } from "@/lib/homework/chapters";

describe("homework addresses", () => {
  it("gives every exam its own homework page, and the hub lists every plan", () => {
    expect(HOMEWORK_HUB).toBe("/homework");
    expect(examHomeworkPageHref("mh-hsc-12")).toBe("/homework/exam/mh-hsc-12");
  });

  it("numbers a plan's groups from 1 in their address", () => {
    expect(groupHref("nda-maths", 12)).toBe("/homework/nda-maths/group/12");
  });

  // Since 2026-11-24 the Top 10 list IS the plan's front page.
  it("puts a plan's Top 10 list on the plan's own address, each chapter's under it", () => {
    expect(topListHref("cbse-12-mathematics")).toBe("/homework/cbse-12-mathematics");
    expect(topChapterHref("cbse-12-mathematics", "integrals")).toBe("/homework/cbse-12-mathematics/top/integrals");
  });
});

describe("planChapters", () => {
  const row = (id: string, name: string, orderIndex: number | null) => ({ id, name, orderIndex });

  it("lists each chapter once, in book order, with its address slug", () => {
    const out = planChapters([
      row("c7", "Integrals", 7),
      row("c3", "Matrices", 3),
      row("c7", "Integrals", 7),
      row("c13", "Probability", 13),
      row("c3", "Matrices", 3),
    ]);
    expect(out).toEqual([
      { id: "c3", name: "Matrices", slug: "matrices" },
      { id: "c7", name: "Integrals", slug: "integrals" },
      { id: "c13", name: "Probability", slug: "probability" },
    ]);
  });

  it("puts a chapter with no book position after the rest, by name", () => {
    const out = planChapters([row("b", "Vectors", null), row("a", "Algebra", null), row("c", "Limits", 2)]);
    expect(out.map((c) => c.name)).toEqual(["Limits", "Algebra", "Vectors"]);
  });

  it("never gives two chapters the same address", () => {
    // Two names that slug alike would make the second unreachable; it is
    // dropped rather than shadowed, and every slug stays unique.
    const out = planChapters([row("a", "Sets & Relations", 1), row("b", "Sets Relations", 2)]);
    expect(out.map((c) => c.slug)).toEqual(["sets-relations"]);
  });

  it("skips a row with no chapter name", () => {
    expect(planChapters([row("a", "", 1)])).toEqual([]);
  });
});

describe("chapterNeighbours", () => {
  const list = [
    { id: "1", name: "A", slug: "a" },
    { id: "2", name: "B", slug: "b" },
    { id: "3", name: "C", slug: "c" },
  ];

  it("names the chapters either side, none past the ends", () => {
    expect(chapterNeighbours(list, "b")).toEqual({ prev: list[0], next: list[2] });
    expect(chapterNeighbours(list, "a")).toEqual({ prev: null, next: list[1] });
    expect(chapterNeighbours(list, "c")).toEqual({ prev: list[1], next: null });
    expect(chapterNeighbours(list, "missing")).toEqual({ prev: null, next: null });
  });
});

describe("groupPlansByExam", () => {
  it("groups plans under their exam, exams in the order they first appear", () => {
    const plans = [
      { slug: "x1", examName: "CBSE Class 12" },
      { slug: "n1", examName: "NDA" },
      { slug: "x2", examName: "CBSE Class 12" },
    ];
    expect(groupPlansByExam(plans)).toEqual([
      { examName: "CBSE Class 12", plans: [plans[0], plans[2]] },
      { examName: "NDA", plans: [plans[1]] },
    ]);
  });
});

describe("homeworkSideNav", () => {
  // The notes menu's pattern (owner, 2026-11-04): one level at a time. The
  // hub lists exams; inside an exam, that exam's plans and a way back.
  const plan = (slug: string, title: string, examName: string, subjectName: string) => ({ slug, title, examName, subjectName });
  const plans = [
    plan("cbse-12-chemistry", "CBSE Class 12 Chemistry", "CBSE Class 12", "Chemistry"),
    plan("cbse-12-mathematics", "CBSE Class 12 Maths", "CBSE Class 12", "Mathematics"),
    plan("nda-maths", "NDA Maths", "NDA", "Mathematics"),
    plan("cbse-12-physics", "CBSE Class 12 Physics", "CBSE Class 12", "Physics"),
  ];

  it("lists only exams on the hub, each opening its homework page", () => {
    expect(homeworkSideNav(plans)).toEqual([
      { href: "/homework", label: "All exams" },
      { href: "/homework/exam/cbse-12", label: "CBSE Class 12", slug: "cbse-12" },
      { href: "/homework/exam/nda", label: "NDA", slug: "nda" },
    ]);
  });

  it("lists only the current exam's plans inside it, by subject, under the exam", () => {
    const group = { label: "CBSE Class 12", href: "/homework/exam/cbse-12" };
    expect(homeworkSideNav(plans, "CBSE Class 12")).toEqual([
      { href: "/homework", label: "All exams" },
      { href: "/homework/cbse-12-chemistry", label: "Chemistry", group },
      { href: "/homework/cbse-12-mathematics", label: "Maths", group },
      { href: "/homework/cbse-12-physics", label: "Physics", group },
    ]);
  });

  it("names a single plan by its subject too", () => {
    expect(homeworkSideNav(plans, "NDA")[1]).toEqual({
      href: "/homework/nda-maths",
      label: "Maths",
      group: { label: "NDA", href: "/homework/exam/nda" },
    });
  });

  it("links the exam's own page when it has no plans yet", () => {
    expect(homeworkSideNav(plans, "JEE Mains")).toEqual([
      { href: "/homework", label: "All exams" },
      { href: "/homework/exam/jee-mains", label: "JEE Mains" },
    ]);
  });

  it("falls back to the subject's name, and to the exam's own name and no link off the registry", () => {
    const nav = homeworkSideNav([plan("x", "Odd title", "Some Board", "Botany")], "Some Board");
    expect(nav[1]).toEqual({ href: "/homework/x", label: "Botany", group: { label: "Some Board" } });
  });
});

describe("homeworkSideNav on intl (2026-11-17)", () => {
  // An intl plan's menu holds the international exams alone, and a www
  // menu never lists an intl exam (the owner's rule: each site shows its own).
  const plan = (slug: string, title: string, examName: string, subjectName: string) => ({ slug, title, examName, subjectName });
  const plans = [
    plan("nda-maths", "NDA Maths", "NDA", "Mathematics"),
    plan("imat-biology", "IMAT Biology", "IMAT", "Biology"),
    plan("imat-chemistry", "IMAT Chemistry", "IMAT", "Chemistry"),
  ];

  it("leaves IMAT out of the www hub menu", () => {
    expect(homeworkSideNav(plans)).toEqual([
      { href: "/homework", label: "All exams" },
      { href: "/homework/exam/nda", label: "NDA", slug: "nda" },
    ]);
  });

  it("lists IMAT's plans inside IMAT, linked to its own homework page", () => {
    const group = { label: "IMAT", href: "/homework/exam/imat" };
    expect(homeworkSideNav(plans, "IMAT")).toEqual([
      { href: "/homework", label: "All exams" },
      { href: "/homework/imat-biology", label: "Biology", group },
      { href: "/homework/imat-chemistry", label: "Chemistry", group },
    ]);
  });

  it("names an intl exam by its registry name", () => {
    expect(homeworkExamLabel("IMAT")).toBe("IMAT");
  });
});

describe("wwwPlans", () => {
  it("keeps www exams' plans and drops the international ones", () => {
    const plans = [{ examName: "NDA" }, { examName: "IMAT" }, { examName: "CBSE Class 12" }];
    expect(wwwPlans(plans).map((p) => p.examName)).toEqual(["NDA", "CBSE Class 12"]);
  });
});

describe("homeworkExamLabel", () => {
  it("is the site's short exam name, or the database name off the registry", () => {
    expect(homeworkExamLabel("Maharashtra State Board Class 10")).toBe("MH SSC 10");
    expect(homeworkExamLabel("Some Board")).toBe("Some Board");
  });
});

describe("groupItems", () => {
  it("makes one slot per question of a group, headed by its paper, a case study's parts together", () => {
    expect(
      groupItems([
        { position: 1, sub: 1, questionId: "a", sitting: "NDA 1 2017" },
        { position: 2, sub: 1, questionId: "b", sitting: "NDA 2 2019" },
        { position: 2, sub: 2, questionId: "b2", sitting: "NDA 2 2019" },
      ])
    ).toEqual([
      { position: 1, sub: 1, questionId: "a", chapter: "", note: "NDA 1 2017", group: null },
      { position: 2, sub: 1, questionId: "b", chapter: "", note: "NDA 2 2019", group: null },
      { position: 2, sub: 2, questionId: "b2", chapter: "", note: "NDA 2 2019", group: null },
    ]);
  });
});

describe("groupHeading", () => {
  it("says what the page lists: one question asked again, or one type of question", () => {
    expect(groupHeading({ tier: "repeat", sittings: ["NDA 2 2022", "NDA 2 2024*"] }, 2)).toBe(
      "The same question, asked 2 times: NDA 2 2022, NDA 2 2024*. Every wording below, oldest first."
    );
    expect(groupHeading({ tier: "type", sittings: ["NDA 1 2017", "NDA 2 2024"] }, 2)).toBe(
      "This type of question, asked 2 times: NDA 1 2017, NDA 2 2024. All 2 questions below, oldest first."
    );
  });
});
