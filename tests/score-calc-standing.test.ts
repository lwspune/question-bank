import { describe, expect, it } from "vitest";
import { STANDING_MIN, parseStanding, standingView } from "@/lib/scoreCalc/standing";

const shown = (below: number, bands: number[]) => ({
  students: bands.reduce((a, b) => a + b, 0),
  shown: true as const,
  below,
  bands,
});

describe("parseStanding", () => {
  it("reads what score_check_standing returns", () => {
    expect(parseStanding({ students: 12, shown: false })).toEqual({ students: 12, shown: false });
    const s = parseStanding({ students: 64, shown: true, below: 41, bands: [0, 1, 2, 5, 9, 14, 12, 11, 6, 4] });
    expect(s?.shown).toBe(true);
  });

  it("refuses anything else, so a broken read shows nothing rather than a wrong chart", () => {
    expect(parseStanding(null)).toBeNull();
    expect(parseStanding({ students: 64, shown: true, below: 41, bands: [1, 2] })).toBeNull();
    expect(parseStanding({ students: "64", shown: false })).toBeNull();
  });

  it("waits for 50 students, the owner's minimum for every calculator", () => {
    expect(STANDING_MIN).toBe(50);
  });
});

describe("standingView", () => {
  it("below the minimum: how many so far, and that the student is counted", () => {
    expect(standingView({ students: 23, shown: false }, 71, 100)).toEqual({ kind: "wait", students: 23, min: 50 });
  });

  it("says what share of students the score beats, rounded down so it never overstates", () => {
    // 41 of 64 = 64.06%
    const v = standingView(shown(41, [0, 1, 2, 5, 9, 14, 12, 11, 6, 4]), 71, 100);
    expect(v.kind).toBe("chart");
    if (v.kind !== "chart") return;
    expect(v.line).toBe("You scored more than 64% of the 64 signed-in students who checked here.");
    // 2 of 3 = 66.7% -> 66
    const w = standingView(shown(2, [0, 0, 0, 0, 0, 1, 1, 1, 0, 0]), 75, 100);
    expect(w.kind === "chart" && w.line).toBe("You scored more than 66% of the 3 signed-in students who checked here.");
  });

  it("never says 'more than 0%': the lowest score gets the count alone", () => {
    const v = standingView(shown(0, [10, 20, 20, 0, 0, 0, 0, 0, 0, 0]), 3, 100);
    expect(v.kind === "chart" && v.line).toBe("50 signed-in students have checked here.");
  });

  it("shows each band as a share of students and marks the student's own band", () => {
    const v = standingView(shown(41, [0, 1, 2, 5, 9, 14, 12, 11, 6, 4]), 71, 100);
    if (v.kind !== "chart") throw new Error("expected a chart");
    expect(v.bands.map((b) => b.pct)).toEqual([0, 2, 3, 8, 14, 22, 19, 17, 9, 6]);
    expect(v.bands.map((b) => b.you)).toEqual([false, false, false, false, false, false, false, true, false, false]);
    expect(v.bands.map((b) => b.label)).toEqual(["0", "10", "20", "30", "40", "50", "60", "70", "80", "90+"]);
  });

  it("labels bands in the paper's own marks, and puts a full or negative score in the end bands", () => {
    // JEE: 300 marks, bands of 30.
    const jee = standingView(shown(0, [1, 0, 0, 0, 0, 0, 0, 0, 0, 1]), 300, 300);
    if (jee.kind !== "chart") throw new Error("expected a chart");
    expect(jee.bands.map((b) => b.label)).toEqual(["0", "30", "60", "90", "120", "150", "180", "210", "240", "270+"]);
    expect(jee.bands[9].you).toBe(true);
    const negative = standingView(shown(0, [2, 0, 0, 0, 0, 0, 0, 0, 0, 0]), -12, 300);
    expect(negative.kind === "chart" && negative.bands[0].you).toBe(true);
  });
});
