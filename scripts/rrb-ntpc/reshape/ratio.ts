/**
 * Reshape plan: RRB NTPC (Graduate) "Ratio, Proportion and Variation" (82 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 82 stems and solutions (2026-12-22); every key re-derived, none disputed, no row flawed.
 * The ingest filed them under eight subtopics. "Ratio and Proportion" (15 rows) mixed two methods: the
 * ratio unit (coins, articles bought at fixed prices, salaries of two groups, a percentage condition,
 * parts with fractions) and the a : b :: c : x proportion that finds a fourth term. The unit rows join
 * Ratio Basics, with the two "Equal Ratios and Proportion Algebra" rows (put a = 2k, b = 3k; add the pair
 * sums), so one page teaches the ratio unit in all its uses; the proportion rows join the proportionals.
 * Six pages, in teaching order: the ratio unit; fourth, third and mean proportionals; direct and inverse
 * variation (the unitary method); joining ratios through a common term and a ratio after a change;
 * income, savings and ages; partnership (capital alone, then capital times months). Salil's and Raghav's
 * yearly savings (15018eaf, 69ea9366) are plain arithmetic, filed with savings. There is no mixture or
 * alligation row in this chapter. The bank holds no PRIVATE row of this chapter (all 24 shifts PUBLIC).
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  basics: "Ratio Basics",
  proportionals: "Fourth, Third and Mean Proportionals",
  variation: "Direct and Inverse Variation",
  changing: "Combining and Changing Ratios",
  income: "Ratios in Income, Savings and Ages",
  partnership: "Partnership",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "Mathematics",
  chapter: "Ratio, Proportion and Variation",
  order: [T.basics, T.proportionals, T.variation, T.changing, T.income, T.partnership],
  byPrefix: {
    [T.basics]: [
      "01778822", "f9995fef", "eb005dc7", "d75655d9", "47ce373a",
      "7542ae6c", "b0b667bb", "f3ecb4be",
      "37b4bc7a", "42ff5506", "de4d9d2d", "a12f02cc", "5a611446", "66d38c80",
      "3c243a67", "66494188", "a4f01eeb", "aef689cb", "c48df71f", "eeb05992", "f02c49ec",
    ],
    [T.proportionals]: [
      "00a63044", "06713c4a", "71f4f4f0", "ca3ef6f3", "42885508", "794b5d64", "d380c277",
      "8dad5bf1", "7c6d8336",
      "3330d728", "348f8ff1", "62174dc5", "7536edbc", "96d01e39", "a1878ce3", "c2211fbe", "c8521e19",
      "de573cb4", "11b48f78",
    ],
    [T.variation]: [
      "5818eb90", "7a897b4e", "873fc26c", "a874b875", "b48a19ca", "c64c4149", "d426daac", "dd8ca4bd",
      "50e6610a",
    ],
    [T.changing]: [
      "1897e678", "242296d7", "3c3f9795", "962ce136", "c2640c84", "ce4bcf9d", "ced14f67",
      "07d1df1f", "ebf14961",
    ],
    [T.income]: [
      "1790d2e2", "23bc023f", "3775b832", "686a0031", "96074776", "15018eaf", "69ea9366",
      "6125cf44", "8abee09d",
    ],
    [T.partnership]: [
      "31116e7e", "52119a28", "8a0d5de2", "a1b2775d", "aa1cb579", "b6f51ce1", "8ad6ecfe",
      "38ab7b25", "411f43b2", "539b0d9d", "631c6534", "a8c10035", "acadbd3a", "c0cc0f21", "fa95815c",
    ],
  },
  expected: {
    [T.basics]: 21,
    [T.proportionals]: 19,
    [T.variation]: 9,
    [T.changing]: 9,
    [T.income]: 9,
    [T.partnership]: 15,
  },
  total: 82,
};

export default plan;
