/**
 * Reshape plan: SSC CHSL Tier I "Time, Speed and Distance" (28 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 28 stems and solutions (2026-12-22) and solved every key by hand: all 28 keys stand and
 * no row is flawed as printed. The ingest filed them under eight subtopics, five of them with one to
 * four rows. CHSL has about a sixth of CGL's rows, so the cut is three broad pages, in teaching order:
 * one route at one speed (distance equals speed times time, the unit change, two speeds on the same
 * route read as an inverse ratio, and the early-or-late time gap equation, which is the old "Speed
 * Changes and Equations" rows folded in); then average speed (total over total, and the equal
 * distance mean); and last two movers at once (closing a gap, trains with their lengths, the one boat
 * row, and the race and circular track rows, which are the same relative speed idea on a lap).
 */
import type { ReshapePlan } from "../reshape";

const T = {
  basics: "Speed, Time and Distance Basics",
  average: "Average Speed",
  relative: "Relative Speed",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  chapter: "Time, Speed and Distance",
  subject: "Quantitative Aptitude",
  order: [T.basics, T.average, T.relative],
  byPrefix: {
    [T.basics]: [
      "21c03779", "9a5ef758", "ef2b3787", "9d571a95",
      "65c39478", "cccb8adb", "a8db9520", "8df3532f",
      "aab88576", "d3f8fb08", "519f2f55",
    ],
    [T.average]: [
      "0da4a648", "b8bcc299", "25281762", "6c316c2d",
      "4aa4fad8", "d54a9b7d",
    ],
    [T.relative]: [
      "1e2f5a20", "852337ca", "e9c8844e", "e2eca8c2",
      "4ef0b40d", "8f885593", "cae3f4f8",
      "5b2d20c9",
      "e23684e2", "4c4f278a", "82da8cd7",
    ],
  },
  expected: {
    [T.basics]: 11,
    [T.average]: 6,
    [T.relative]: 11,
  },
  total: 28,
};

export default plan;
