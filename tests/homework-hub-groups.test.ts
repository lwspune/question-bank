import { describe, it, expect } from "vitest";
import { hubExamGroups, orderHubGroups } from "@/lib/homework/hub";

/**
 * The Most Asked hub on a phone (UI audit wave 1, 2026-12-23): 176 subject
 * cards in one list became one closed row per exam, the viewer's own exams
 * first and open, each subject named without its exam ("Biology", not
 * "CAPF (AC) Biology", the side menu's rule).
 */
const plan = (slug: string, examName: string, title: string, subjectName = title) => ({
  slug, examName, title, subjectName, questions: 10, perDay: 5, chapters: 2,
});

describe("hubExamGroups", () => {
  it("groups by exam with the exam's short name, its slug and short subject labels", () => {
    const groups = hubExamGroups([
      plan("nda-maths", "NDA", "NDA Mathematics", "Mathematics"),
      plan("nda-gat", "NDA", "NDA General Ability", "General Ability"),
      plan("cds-eng", "CDS", "CDS English", "English"),
    ]);
    expect(groups.map((g) => [g.label, g.slug, g.rows.map((r) => r.label)])).toEqual([
      ["NDA", "nda", ["Mathematics", "General Ability"]],
      ["CDS", "cds", ["English"]],
    ]);
  });
});

describe("orderHubGroups", () => {
  const groups = hubExamGroups([plan("a", "CDS", "CDS English"), plan("b", "NDA", "NDA Maths"), plan("c", "NEET", "NEET Biology")]);

  it("puts the viewer's exams first, open; the rest closed, in their order", () => {
    expect(orderHubGroups(groups, ["neet"]).map((g) => [g.label, g.open])).toEqual([
      ["NEET", true],
      ["CDS", false],
      ["NDA", false],
    ]);
  });

  it("with no exams known, keeps the order with every group closed", () => {
    expect(orderHubGroups(groups, []).map((g) => [g.label, g.open])).toEqual([
      ["CDS", false],
      ["NDA", false],
      ["NEET", false],
    ]);
  });
});
