import { describe, expect, it } from "vitest";
import { CHAPTER_MATRIX as M, SHIFT_PAPERS as MP } from "@/app/guide/mht-cet-maths/_data/matrix.generated";
import { CHAPTER_MATRIX as P, SHIFT_PAPERS as PP } from "@/app/guide/mht-cet-physics/_data/matrix.generated";
import { CHAPTER_MATRIX as C, SHIFT_PAPERS as CP } from "@/app/guide/mht-cet-chemistry/_data/matrix.generated";
import { yearlyChart, yearlyHistory, yearlyPoints } from "@/lib/lessons/yearlyHistory";
import { labelsThatDoNotFit } from "@/lib/lessons/pictures";

/** MHT-CET has many papers a year, so a chapter's history is questions a paper, year by year. */
const papers = [{ year: 2023 }, { year: 2023 }, { year: 2024 }, { year: 2024 }, { year: 2025 }];
const rows = [
  { chapter: "Big", counts: [5, 5, 6, 4, 5] },
  { chapter: "Up", counts: [1, 2, 3, 3, 4] },
  { chapter: "Rare", counts: [0, 1, 0, 0, 0] },
];

describe("a chapter's history by year", () => {
  const up = yearlyHistory(rows, papers, "Up");
  it("averages the papers of each year and ranks the chapter", () => {
    expect(up.years).toEqual([{ year: 2023, papers: 2, each: 1.5 }, { year: 2024, papers: 2, each: 3 }, { year: 2025, papers: 1, each: 4 }]);
    expect(up).toMatchObject({ total: 13, papers: 5, average: 2.6, rank: 2, of: 3, none: 0, most: 4 });
  });
  it("says it in short lines and never promises the next paper", () => {
    expect(yearlyPoints(up, 50)).toEqual([
      "13 questions in 5 papers, about 2.6 of the 50 in a paper.",
      "2nd of 3 chapters by number of questions.",
      "Every paper asked it. The most in one paper was 4.",
    ]);
    expect(yearlyPoints(yearlyHistory(rows, papers, "Big"), 50)[1]).toBe("The most asked of 3 chapters.");
  });
  it("counts a rare chapter by the papers that asked it", () => {
    expect(yearlyPoints(yearlyHistory(rows, papers, "Rare"), 50)).toEqual(["1 question in 5 papers. Each paper has 50.", "3rd of 3 chapters by number of questions.", "1 of the 5 papers asked it. The most in one paper was 1."]);
  });
  it("refuses a chapter the papers do not have", () => {
    expect(() => yearlyHistory(rows, papers, "None")).toThrow(/None/);
  });
  it("draws every CET chapter to one scale with labels that fit", () => {
    for (const [table, list] of [[M, MP], [P, PP], [C, CP]] as const) {
      for (const { chapter } of table) {
        const h = yearlyHistory(table, list, chapter);
        const picture = yearlyChart(h);
        expect(labelsThatDoNotFit(picture), chapter).toEqual([]);
        for (const p of yearlyPoints(h, 50)) expect(p.length, p).toBeLessThanOrEqual(130);
      }
    }
    const tall = yearlyChart(up).shapes.flatMap((s) => (s.type === "poly" ? [s.at[2][1] - s.at[0][1]] : []));
    expect(tall[2] / tall[0]).toBeCloseTo(4 / 1.5, 5);
  });
});
