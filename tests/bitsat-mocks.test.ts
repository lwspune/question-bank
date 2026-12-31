import { describe, expect, it } from "vitest";
import { BITSAT_PAPER, getBlueprint, totalQuestions } from "../src/lib/mocks/blueprints";
import { BITSAT_MOCK_YEARS, bitsatSittings } from "../scripts/mocks/bitsatSittings";
import { BITSAT_PAPERS, CHAPTERS, subjectOf } from "../scripts/inst/config";

describe("BITSAT blueprint", () => {
  it("is the 130-question paper in its printed order, +3/-1 (390 marks), 3 hours", () => {
    expect(BITSAT_PAPER).toMatchObject({ examName: "BITSAT", examSlug: "bitsat", durationSecs: 180 * 60, marking: { correct: 3, wrong: -1 } });
    expect(BITSAT_PAPER.sections.map((s) => [s.label, s.count])).toEqual([
      ["Chemistry", 30],
      ["English Proficiency", 10],
      ["Logical Reasoning", 20],
      ["Mathematics", 40],
      ["Physics", 30],
    ]);
    expect(totalQuestions(BITSAT_PAPER)).toBe(130);
    expect(getBlueprint("bitsat", BITSAT_PAPER.code)).toBe(BITSAT_PAPER);
  });
});

describe("BITSAT papers", () => {
  it("give every question number a subject whose chapters are known, matching the mock's sections", () => {
    for (const p of BITSAT_PAPERS) {
      const count = new Map<string, number>();
      for (let n = 1; n <= 130; n++) count.set(subjectOf(p)(n), (count.get(subjectOf(p)(n)) ?? 0) + 1);
      expect([...count]).toEqual(BITSAT_PAPER.sections.map((s) => [s.subjects[0], s.count]));
      for (const s of count.keys()) expect(CHAPTERS[s]?.length).toBeGreaterThan(0);
    }
  });
});

describe("BITSAT sittings", () => {
  it("is one mock a year, newest first, from the source file the commit writes", () => {
    expect([...BITSAT_MOCK_YEARS]).toEqual([2026, 2025, 2024, 2023, 2022]);
    expect(bitsatSittings().map((s) => [s.key, s.slug, s.title, s.sourceFile])[0]).toEqual(["2026", "bitsat-2026", "BITSAT 2026", "BITSAT 2026"]);
    const files = new Set(BITSAT_PAPERS.map((p) => p.sourceFile));
    for (const s of bitsatSittings()) expect(files.has(s.sourceFile)).toBe(true);
  });
  it("serves a re-asked question at this paper's own number, never two at one number", () => {
    for (const s of bitsatSittings()) {
      expect(new Set(s.repeats.map((r) => r.number)).size).toBe(s.repeats.length);
      for (const r of s.repeats) expect(r.questionId).toMatch(/^[0-9a-f-]{36}$/);
    }
  });
});
