/**
 * Reshape plan: RMS CET Class 6 "Simplification" (13 q). Every key re-solved and agreed; no notices. BODMAS (and swapped signs), then sums, products, common factors and a square root.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Order of Operations (BODMAS)",
  t1: "Large Numbers and Shortcuts",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-6",
  subject: "Mathematics",
  chapter: "Simplification",
  order: [T.t0, T.t1],
  byPrefix: {
    [T.t0]: ["c09ceb59", "0d7e0de7", "82ed1a24", "7d135324", "f4a013c2"],
    [T.t1]: ["9fc27230", "79df2eac", "9d87b8b8", "bb4b0087", "db1b01f6", "6b9415fd", "72d5826d", "d22b7a2a"],
  },
  expected: { [T.t0]: 5, [T.t1]: 8 },
  total: 13,
};

export default plan;
