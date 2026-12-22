/**
 * Reshape plan: SSC CHSL Tier I Biology "Plant Biology" (5 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 5 rows and solutions (2026-12-22) and checked every key. Two come from the 2024 shifts
 * (July 2024) and three from the 2025 shifts (November 2025). One page, since 5 rows cannot fill two:
 * one row on xylem and phloem, two on water in the plant (turgor, guttation) and two on how a plant
 * answers a touch (tendril, touch-me-not). PRIVATE rows: the CHSL transcripts file exactly 5 rows
 * here, all PUBLIC, none held.
 * Never featured: 1dfc2974 (its solution opens with a Note: pressure potential and turgor pressure
 * name the same wall pressure, so A and D are both right as printed). No key is disputed.
 */
import type { ReshapePlan } from "../reshape";

const T = {
  plants: "Plant Tissues, Water and Movement",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  subject: "Biology",
  chapter: "Plant Biology",
  order: [T.plants],
  byPrefix: {
    [T.plants]: ["32c5b0a9", "1dfc2974", "b1ab2458", "2a10dffe", "46a4fcea"],
  },
  expected: {
    [T.plants]: 5,
  },
  total: 5,
};

export default plan;
