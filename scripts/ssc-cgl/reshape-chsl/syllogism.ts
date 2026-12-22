/**
 * Reshape plan: SSC CHSL Tier I Reasoning "Syllogism" (15 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 15 stems and solutions (2026-12-22) and solved every key by hand: nine rows from the 2024
 * shifts, six from the 2025 shifts. The ingest filed them by statement count, "Two-Statement
 * Syllogism" (4) and "Three-Statement Syllogism" (11), which leaves a four-row page. The cut here is
 * by the rule a row needs instead. The first page holds the rows that only All and Some settle
 * (turning a statement round, joining along a chain, where a chain breaks); the second holds the rows
 * that need more: a No statement, a conclusion about what is possible, or the either-or question.
 * The transcripts carry exactly these 15 Syllogism rows, so no PRIVATE row is expected.
 * Never featured: d3cfb5e2 (its solution opens with a Note: SSC's provisional key says "Neither", the
 * complementary pair gives "Either").
 */
import type { ReshapePlan } from "../reshape";

const T = {
  chains: "All and Some Statements",
  negatives: "Negatives, Possibilities and Either-Or Pairs",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  chapter: "Syllogism",
  subject: "Reasoning",
  order: [T.chains, T.negatives],
  byPrefix: {
    [T.chains]: [
      "d3a65c28", "e653746b",
      "482329dc", "aa50f120",
      "7fc8ccaf", "8fee4b96",
    ],
    [T.negatives]: [
      "249d27b7", "3be74063", "f042a1a1", "26c375c8", "ab162933",
      "7123a3e8", "cdf80791",
      "f30afdb4", "d3cfb5e2",
    ],
  },
  expected: {
    [T.chains]: 6,
    [T.negatives]: 9,
  },
  total: 15,
};

export default plan;
