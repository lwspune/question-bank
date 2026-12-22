/**
 * Reshape plan: SSC CHSL Tier I Reasoning "Non-Verbal Series and Analogy" (22 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 22 stems, figures and solutions (2026-12-22) and checked every key against the pictures: all 22
 * agree with SSC's key, and no row opens with a Note. The ingest filed them under five subtopics (Figure
 * Series 11, Symbol Grids 4, Figure Analogy 4, Figure Classification 2, Moving Round the Box 1). CHSL has
 * about a seventh of CGL's rows, so this cut has two pages: series whose rule follows one part at a time
 * (a count that grows, a turn, a step round the box, one part changing), then figures where many symbols
 * are rearranged at once (symbol grids with two moves taking turns, figure analogies and the odd pair).
 */
import type { ReshapePlan } from "../reshape";

const T = {
  series: "Figure Series",
  grids: "Symbol Grids and Figure Analogy",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  chapter: "Non-Verbal Series and Analogy",
  subject: "Reasoning",
  order: [T.series, T.grids],
  byPrefix: {
    [T.series]: [
      "28f6af36", "35dff11f", "5ed84718", "e89869c6",
      "d295844a", "4db356f4", "64eb1651", "9aa47dcc", "c073ff5c",
      "db607486", "db88dc4b",
    ],
    [T.grids]: [
      "02b1f523", "2239de7f", "606c47f7", "614cacd7", "96c3e1ae",
      "c12a7525", "c3d25034", "db0fd322", "21ff04bc",
      "35f8d58f", "edb57af8",
    ],
  },
  expected: { [T.series]: 11, [T.grids]: 11 },
  total: 22,
};

export default plan;
