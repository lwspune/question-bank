/**
 * Reshape plan: SSC CHSL Tier I General Awareness Physics "Astronomy and Space" (8 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 8 stems and solutions (2026-12-22) and checked every key: all 8 keys stand. Four rows are
 * from the 2024 shifts and four from the 2025 shifts. The ingest filed five under "Astronomy and
 * Space" and three under "The Universe and Satellites". Eight rows make one page, kept under the
 * existing name "The Universe and Satellites": stars, nebulae, constellations and Neptune first, then
 * how long light takes to cross space, then satellites, Lagrange points and India's missions.
 * Never featured: d6c5824d (its solution opens with a Note: Adams and Le Verrier both fit).
 * 818f2cfc says "light years" where it means light minutes; only one option fits, so it stands.
 *
 * PRIVATE rows: the dump carries PUBLIC rows only and this worktree has no database keys, so none
 * could be listed. The chapter is one page, so the main session files any PRIVATE row the dry run
 * names (from either old subtopic) on this page.
 */
import type { ReshapePlan } from "../reshape";

const T = {
  universe: "The Universe and Satellites",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  subject: "Physics",
  chapter: "Astronomy and Space",
  order: [T.universe],
  byPrefix: {
    [T.universe]: [
      "25d8c8be", "87a3e976", "c35987cb", "d6c5824d",
      "818f2cfc",
      "64feea45", "897706db", "a855b3b7",
    ],
  },
  expected: {
    [T.universe]: 8,
  },
  total: 8,
};

export default plan;
