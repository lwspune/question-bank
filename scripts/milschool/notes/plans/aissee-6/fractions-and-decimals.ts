/**
 * Reshape plan: AISSEE Class 6 "Fractions and Decimals" (37 q, 2020 and 2022-2026). Every key re-solved
 * and agreed. Five pages in teaching order: what a fraction is, comparing fractions, operations on
 * fractions, decimals and fractions, and operations on decimals.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  fractions: "Fractions and Equivalent Fractions",
  compare: "Comparing Fractions",
  operations: "Operations on Fractions",
  decimals: "Decimals and Fractions",
  calculation: "Operations on Decimals",
} as const;

const plan: ReshapePlan = {
  exam: "aissee-6",
  subject: "Mathematics",
  chapter: "Fractions and Decimals",
  order: [T.fractions, T.compare, T.operations, T.decimals, T.calculation],
  byPrefix: {
    [T.fractions]: ["5012e879", "d1c3c7bf", "d398e78f", "f71e183a"],
    [T.compare]: ["43fe3c39", "df4483c6", "c9ec12dd", "b0d625e0", "b78d34f7", "e96a3db7", "980dbd4e", "dd243b5d", "7b5c392d", "85fd0283", "7e132800"],
    [T.operations]: ["ca089ae3", "d59d92e7", "0bd57f6a", "e8d7f771", "9ff35f17", "ae3a4913", "be52f4bd", "f726e803", "f9d70496"],
    [T.decimals]: ["6fbc56ef", "c8934e53", "473d0dae", "8f166e86", "f3f5cdb5"],
    [T.calculation]: ["769e7273", "640be27d", "7b2478aa", "d5cb4810", "d6d4d4ef", "43a19ad6", "b325e922", "840587a3"],
  },
  expected: { [T.fractions]: 4, [T.compare]: 11, [T.operations]: 9, [T.decimals]: 5, [T.calculation]: 8 },
  total: 37,
};

export default plan;
