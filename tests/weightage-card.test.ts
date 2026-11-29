/**
 * The share image's numbers (2026-11-29): the top chapters of a trends report,
 * as questions per paper in its recent window, and a headline that adds up.
 *
 * The headline sums the ROUNDED values the bars print, so a reader who adds the
 * bars gets the headline's number, never one 0.1 off.
 */
import { describe, expect, it } from "vitest";
import { weightageCard } from "@/lib/guide/weightageCard";
import type { InsightInput } from "@/lib/guide/trendsInsights";
import { WEIGHTAGE_SUBJECTS, weightageImagePath, weightageSubject } from "@/lib/guide/weightageSubjects";

const input = (chapters: [string, number][]): InsightInput => ({
  exam: "JEE Mains",
  subject: "Maths",
  early: "2021–2022",
  recent: "2025–2026",
  questions: 3556,
  firstYear: 2021,
  lastYear: 2026,
  chapters: chapters.map(([chapter, recent]) => ({ chapter, early: 1, recent })),
});

describe("weightageCard", () => {
  it("takes the heaviest chapters in the recent window, heaviest first", () => {
    const card = weightageCard(input([["A", 1.2], ["B", 2.96], ["C", 0.5], ["D", 1.74]]), 25, 3);
    expect(card.rows.map((r) => [r.chapter, r.value])).toEqual([["B", "3.0"], ["D", "1.7"], ["A", "1.2"]]);
  });

  it("adds the printed values, not the raw ones", () => {
    // raw 1.04 + 1.04 + 1.04 = 3.12 -> "3.1"; printed 1.0 + 1.0 + 1.0 = "3.0"
    const card = weightageCard(input([["A", 1.04], ["B", 1.04], ["C", 1.04]]), 25, 3);
    expect(card.headline).toBe("3 chapters gave 3.0 of every 25 questions");
  });

  it("scales each bar to the heaviest", () => {
    const card = weightageCard(input([["A", 2], ["B", 1]]), 25, 5);
    expect(card.rows.map((r) => r.fraction)).toEqual([1, 0.5]);
  });

  it("leaves out chapters with no recent questions, and breaks ties by name", () => {
    const card = weightageCard(input([["Zeta", 1], ["Alpha", 1], ["Gone", 0]]), 25, 5);
    expect(card.rows.map((r) => r.chapter)).toEqual(["Alpha", "Zeta"]);
    expect(card.headline.startsWith("2 chapters")).toBe(true);
  });

  it("names the exam, subject and window, and where the numbers come from", () => {
    const card = weightageCard(input([["A", 1]]), 25, 5);
    expect(card.kicker).toBe("JEE Mains Maths · 2025–2026");
    expect(card.foot).toBe("Questions per paper in 2025–2026, counted from 3,556 past questions");
  });
});

describe("weightage subjects", () => {
  it("covers the seven trends reports with a per-paper grid", () => {
    expect(WEIGHTAGE_SUBJECTS.map((s) => s.slug).sort()).toEqual([
      "cds-maths",
      "jee-mains-chemistry",
      "jee-mains-maths",
      "jee-mains-physics",
      "mht-cet-chemistry",
      "mht-cet-maths",
      "mht-cet-physics",
    ]);
  });

  it.each(WEIGHTAGE_SUBJECTS.map((s) => [s.slug, s]))("%s has a full card", (_slug, s) => {
    const card = weightageCard(s.insights, s.paperQuestions);
    expect(card.rows).toHaveLength(5);
    expect(Number(card.headline.match(/gave ([\d.]+) of/)![1])).toBeLessThan(s.paperQuestions);
  });

  it("finds a subject by slug and gives its image path", () => {
    expect(weightageSubject("jee-mains-maths")?.paperQuestions).toBe(25);
    expect(weightageSubject("nda-maths")).toBeUndefined();
    expect(weightageImagePath("jee-mains-maths")).toBe("/guide/reports/weightage/jee-mains-maths.png");
  });
});
