/**
 * Reshape plan: RRB NTPC Undergraduate CBT 1 Physics "Sound" (10 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 10 PUBLIC rows (2026-12-22, draft agent). The three current subtopics hold 3, 4 and 3 rows,
 * each too small for a page, and all ten are one-step recall on one model of sound (a longitudinal wave,
 * its characteristics, its speed in a medium, what it does at a surface), so the chapter is one page.
 * Keys all check out; no row is held back from featuring. The PUBLIC dump shows no PRIVATE rows; any
 * PRIVATE row of this chapter belongs on this one page whatever its old subtopic.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  waves: "Sound Waves, Speed and Echo",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Physics",
  chapter: "Sound",
  order: [T.waves],
  byPrefix: {
    [T.waves]: [
      "f7b8cdbe", "47c0e7fd", "c57b0d3b", "1dc3dc15", "0aa9d931",
      "c9bc8fef", "9c115c24", "075db070", "9f057953", "f3fdd32b",
    ],
  },
  expected: {
    [T.waves]: 10,
  },
  total: 10,
};

export default plan;
