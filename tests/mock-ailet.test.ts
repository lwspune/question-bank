import { describe, expect, it } from "vitest";
import { AILET_PAPER, AILET_PAPER_2018, ailetPaper, getBlueprint, totalMarks, totalQuestions } from "@/lib/mocks/blueprints";
import { ailetSittings, AILET_MOCK_YEARS } from "../scripts/mocks/ailetSittings";

/**
 * AILET mocks: one per year, NLU Delhi's paper whole. 150 questions, +1 / -0.25.
 * Five sections to 2021 (English, GK, Legal Aptitude, Logical Reasoning,
 * Mathematics), three since 2022 (English, Current Affairs, Logical Reasoning),
 * so the two patterns are two blueprints. 90 minutes to AILET 2023, 120 since.
 */
describe("AILET blueprints", () => {
  it("is the current pattern by default: 150 questions in three sections, 2 hours, +1 / -0.25", () => {
    expect(totalQuestions(AILET_PAPER)).toBe(150);
    expect(totalMarks(AILET_PAPER)).toBe(150);
    expect(AILET_PAPER.durationSecs).toBe(120 * 60);
    expect(AILET_PAPER.marking).toEqual({ correct: 1, wrong: -0.25 });
    expect(AILET_PAPER.sections.map((s) => [s.subjects.join(), s.count])).toEqual([
      ["English", 50],
      ["Current Affairs and General Knowledge", 30],
      ["Logical Reasoning", 70],
    ]);
  });

  it("has the 2018-2021 pattern as its own code: five sections, 90 minutes", () => {
    expect(AILET_PAPER_2018.code).not.toBe(AILET_PAPER.code);
    expect(AILET_PAPER_2018.durationSecs).toBe(90 * 60);
    expect(AILET_PAPER_2018.sections.map((s) => [s.subjects.join(), s.count])).toEqual([
      ["English", 35],
      ["Current Affairs and General Knowledge", 35],
      ["Legal Aptitude", 35],
      ["Logical Reasoning", 35],
      ["Mathematics", 10],
    ]);
  });

  it("picks the pattern from a year's own counts", () => {
    expect(ailetPaper({ English: 35, "Current Affairs and General Knowledge": 35, "Legal Aptitude": 35, "Logical Reasoning": 35, Mathematics: 10 }).code).toBe(AILET_PAPER_2018.code);
    expect(ailetPaper({ English: 50, "Current Affairs and General Knowledge": 30, "Logical Reasoning": 70 }).code).toBe(AILET_PAPER.code);
  });

  it("resolves both through getBlueprint", () => {
    expect(getBlueprint("ailet", AILET_PAPER.code)).toBe(AILET_PAPER);
    expect(getBlueprint("ailet", AILET_PAPER_2018.code)).toBe(AILET_PAPER_2018);
  });
});

describe("AILET sittings: one mock per whole paper", () => {
  it("skips 2020, whose file lacks 25 questions", () => {
    expect(AILET_MOCK_YEARS).toEqual([2018, 2019, 2021, 2022, 2023, 2024, 2025, 2026, 2027]);
  });

  it("names a year's paper by its source file, slug and title", () => {
    const s = ailetSittings().find((x) => x.year === 2023)!;
    expect(s).toMatchObject({ key: "2023", sourceFile: "AILET 2023 (sat Dec 2022)", slug: "ailet-2023", title: "AILET 2023" });
  });

  it("reads each year's section counts and minutes from years.json", () => {
    const by = new Map(ailetSittings().map((s) => [s.year, s]));
    expect(by.get(2018)?.counts).toEqual({ English: 35, "Current Affairs and General Knowledge": 35, "Legal Aptitude": 35, "Logical Reasoning": 35, Mathematics: 10 });
    // 2023 prints English and Logical Reasoning in alternating runs; the counts are summed.
    expect(by.get(2023)?.counts).toEqual({ English: 50, "Current Affairs and General Knowledge": 30, "Logical Reasoning": 70 });
    expect(by.get(2023)?.minutes).toBe(90);
    expect(by.get(2024)?.minutes).toBe(120);
    for (const s of by.values()) expect(totalQuestions(ailetPaper(s.counts)), String(s.year)).toBe(150);
  });
});
