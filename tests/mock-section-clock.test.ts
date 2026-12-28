/**
 * A timer per subject (SSC, from the 2026 exams): 15 minutes each in Tier I,
 * 30 / 30 / 40 / 20 in CGL Tier II Paper 1. The open subject depends only on
 * the time left on the attempt, so the server and the runner cannot disagree.
 */
import { describe, it, expect } from "vitest";
import {
  canSaveInSection,
  openSection,
  sectionTimeLine,
  SECTION_SAVE_GRACE_SECS,
} from "@/lib/mocks/sectionClock";
import { sectionTimingFor, secsForAttempt } from "@/lib/mocks/sectionTiming";
import { ALL_BLUEPRINTS } from "@/lib/mocks/blueprints";
import { crossedTimeWarning, SECTION_TIME_WARNINGS } from "@/lib/mocks/runner";

const Q = [900, 900, 900, 900];
const T2 = [1800, 1800, 2400, 1200];

describe("openSection", () => {
  it("opens the first subject with its whole time", () => {
    expect(openSection(Q, 3600)).toEqual({ index: 0, secsLeft: 900 });
  });
  it("moves on exactly when a subject's time ends", () => {
    expect(openSection(Q, 2701)).toEqual({ index: 0, secsLeft: 1 });
    expect(openSection(Q, 2700)).toEqual({ index: 1, secsLeft: 900 });
    expect(openSection(Q, 900)).toEqual({ index: 3, secsLeft: 900 });
  });
  it("follows subjects of different lengths", () => {
    expect(openSection(T2, 3600)).toEqual({ index: 2, secsLeft: 2400 });
    expect(openSection(T2, 1200)).toEqual({ index: 3, secsLeft: 1200 });
  });
  it("stays on the last subject at zero, and on the first when a clock reads more than the paper", () => {
    expect(openSection(Q, 0)).toEqual({ index: 3, secsLeft: 0 });
    expect(openSection(Q, 3605)).toEqual({ index: 0, secsLeft: 900 });
  });
});

describe("canSaveInSection", () => {
  it("takes an answer in the open subject, never in one that has not opened", () => {
    expect(canSaveInSection(Q, 2000, 1)).toBe(true);
    expect(canSaveInSection(Q, 2000, 2)).toBe(false);
    expect(canSaveInSection(Q, 2000, -1)).toBe(false);
  });
  it("takes a late save for a short while after the subject closes, for a slow network", () => {
    expect(canSaveInSection(Q, 2700 - SECTION_SAVE_GRACE_SECS, 0)).toBe(true);
    expect(canSaveInSection(Q, 2700 - SECTION_SAVE_GRACE_SECS - 1, 0)).toBe(false);
    expect(canSaveInSection(Q, 1700, 0)).toBe(false);
  });
});

const paper = (examSlug: string, paperCode: string, pyqYear: number | null, over = {}) =>
  sectionTimingFor({ examSlug, paperCode, pyqYear, source: "pyq", scope: "full", sectionCount: 4, ...over });

describe("sectionTimingFor", () => {
  it("is fixed on a 2026 CGL paper and a choice on an older one", () => {
    expect(paper("ssc-cgl", "tier-1", 2026)).toEqual({ secs: Q, fixed: true, fromYear: 2026 });
    expect(paper("ssc-cgl", "tier-1", 2025)).toEqual({ secs: Q, fixed: false, fromYear: 2026 });
    expect(paper("ssc-chsl", "tier-1", 2025)).toEqual({ secs: Q, fixed: false, fromYear: 2026 });
    expect(paper("ssc-cgl-tier-2", "tier-2-paper-1", 2025)).toEqual({ secs: T2, fixed: false, fromYear: 2026 });
  });
  it("is null where no rule is known, and on anything that is not the whole past paper", () => {
    expect(paper("ssc-cpo", "paper-1", 2025)).toBeNull();
    expect(paper("nda", "maths", 2026)).toBeNull();
    expect(paper("ssc-cgl", "tier-1", null, { scope: "custom", source: "practice" })).toBeNull();
    expect(paper("ssc-cgl", "tier-1", 2025, { scope: "sectional" })).toBeNull();
    expect(paper("ssc-cgl", "tier-1", 2025, { sectionCount: 3 })).toBeNull();
    expect(sectionTimingFor({ examSlug: null, paperCode: "x", pyqYear: 2026, source: "pyq", scope: "full", sectionCount: 4 })).toBeNull();
  });
  it("gives every timed blueprint one time per section, adding up to the paper", () => {
    const timed = ALL_BLUEPRINTS.filter((b) => b.sectionTiming);
    expect(timed).toHaveLength(3);
    for (const b of timed) {
      expect(b.sectionTiming!.secs).toHaveLength(b.sections.length);
      expect(b.sectionTiming!.secs.reduce((a, s) => a + s, 0)).toBe(b.durationSecs);
    }
  });
});

describe("secsForAttempt", () => {
  it("always times a 2026 paper by subject, whatever the page asked", () => {
    expect(secsForAttempt({ secs: Q, fixed: true, fromYear: 2026 }, false)).toEqual(Q);
  });
  it("times an older one by subject only when asked", () => {
    expect(secsForAttempt({ secs: Q, fixed: false, fromYear: 2026 }, true)).toEqual(Q);
    expect(secsForAttempt({ secs: Q, fixed: false, fromYear: 2026 }, false)).toBeNull();
    expect(secsForAttempt(null, true)).toBeNull();
  });
});

describe("copy and warnings", () => {
  it("says the times in a line", () => {
    expect(sectionTimeLine(Q, ["A", "B", "C", "D"])).toBe("15 minutes for each subject");
    expect(sectionTimeLine(T2, ["Maths", "Reasoning", "English", "GA"])).toBe(
      "Maths 30 minutes, Reasoning 30, English 40, GA 20"
    );
  });
  it("warns at 5 and 1 minutes of a subject, not at 10", () => {
    expect(crossedTimeWarning(601, 600, SECTION_TIME_WARNINGS)).toBeNull();
    expect(crossedTimeWarning(301, 300, SECTION_TIME_WARNINGS)).toBe(300);
    expect(crossedTimeWarning(1, 900, SECTION_TIME_WARNINGS)).toBeNull();
  });
});
