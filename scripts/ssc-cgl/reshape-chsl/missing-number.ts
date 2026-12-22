/**
 * Reshape plan: SSC CHSL Tier I Reasoning "Missing Number" (11 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 11 stems and solutions (2026-12-22) and solved every key; all 11 check. Every row comes from
 * the November 2025 shifts. The ingest split them into "Missing Number in Grids" (7: rows or columns of
 * three numbers whose product, doubled, plus 5 or minus 1, gives the fourth) and "Missing Number in
 * Figures" (4: three 2 by 2 boxes where two cells multiply and a third is added to give the fourth).
 * Both are one method (find the product, then the fixed change, prove it on a second line), and the
 * figure group is only 4 rows, so the chapter is one page under "Missing Number in Grids".
 * PRIVATE rows: the CHSL transcripts file exactly 11 rows here, all PUBLIC. No row is flawed, none
 * carries a Note, no key is disputed.
 */
import type { ReshapePlan } from "../reshape";

const T = {
  grids: "Missing Number in Grids",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  chapter: "Missing Number",
  subject: "Reasoning",
  order: [T.grids],
  byPrefix: {
    [T.grids]: [
      // rows and columns of three numbers
      "2a8bd44a", "481d778d", "6543c254", "7caf22a5", "bd873225", "d5d1dce3", "db9fcff7",
      // 2 by 2 boxes (ingest subtopic "Missing Number in Figures")
      "0c363066", "974f4bd6", "cc40eb95", "f634fa60",
    ],
  },
  expected: { [T.grids]: 11 },
  total: 11,
};

export default plan;
