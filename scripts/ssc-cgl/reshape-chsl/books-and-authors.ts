/**
 * Reshape plan: SSC CHSL Tier I Static GK "Books and Authors" (14 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 14 stems and solutions (2026-12-22) and checked every key. All 14 come from the 2025
 * shifts and sit under one subtopic, Books and Authors. Ten are fiction and four non-fiction, so a
 * second page would hold four rows: one page, keeping the current name, with the method concept
 * (place the authors in the options) first, then Indian novels, prize winners and diaspora writers,
 * and non-fiction. The chapter has no PRIVATE rows (checked 2026-12-22: 14 rows, all PUBLIC).
 * No row is flawed as printed and no key is disputed.
 */
import type { ReshapePlan } from "../reshape";

const T = {
  authors: "Books and Authors",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  chapter: "Books and Authors",
  subject: "Static GK",
  order: [T.authors],
  byPrefix: {
    [T.authors]: [
      // method: the NOT question
      "d2c5e371",
      // Indian novels
      "0691ab99", "53584acf", "86c55019", "d0664865", "daa51886",
      // prize winners and diaspora writers
      "43a5b4eb", "d9781f66", "77e1482b", "9759845f",
      // non-fiction
      "365ff5f2", "79ce5813", "96b5e681", "dcbc9f13",
    ],
  },
  expected: {
    [T.authors]: 14,
  },
  total: 14,
};

export default plan;
