/**
 * Reshape plan: RRB NTPC Undergraduate "Ratio, Proportion and Variation" (106 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 106 stems and solutions (2026-12-22). The ingest filed them under ten subtopics, five of
 * them with one to six rows. Cut here by the method that solves the row, in teaching order:
 * ratio units (sharing a total, one part from a difference, fraction ratios, shares after a deduction,
 * comparing ratios); proportion and the unitary method (a : b = c : d, recipe scaling, the four direct
 * variation rows and the unit-price row c7d9bfe0); the fourth, third and mean proportionals (44 rows,
 * one rule); combining and changing ratios (joining through a common term, transfers and additions,
 * ages and income, which are a changed ratio with the same number added to both, and the three mixing
 * rows); and partnership. 333d1438 ((a + 2) : (b - 2) = (c + 4) : (d - 4)) sits with proportion,
 * 3479fea2 (1.2x = 0.5y) with ratio units, f680f0e1 (a 1 : 2 recipe) with proportion.
 * Never featured: e4b1ee7e (its solution opens with a Note: as printed A and B both claim 1/8) and
 * 8efaee9e (the stem says "fourth proportional" of two numbers; only the third proportional fits).
 *
 * PRIVATE rows: the dump shows PUBLIC rows only. File any PRIVATE row by its old subtopic:
 * Ratio Basics, Ratio and Proportion (sharing), Equal Ratios and Proportion Algebra -> basics;
 * Ratio and Proportion (scaling), Direct and Inverse Variation -> proportion; Fourth, Third and Mean
 * Proportionals -> proportionals; Combining and Changing Ratios, Ratios in Income, Savings and Ages,
 * Mixtures and Alligation, Mixture Quantities and Replacement -> changing; Partnership -> partnership.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  basics: "Ratio Basics",
  proportion: "Ratio and Proportion",
  proportionals: "Fourth, Third and Mean Proportionals",
  changing: "Combining and Changing Ratios",
  partnership: "Partnership",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Mathematics",
  chapter: "Ratio, Proportion and Variation",
  order: [T.basics, T.proportion, T.proportionals, T.changing, T.partnership],
  byPrefix: {
    [T.basics]: [
      "24a7c635", "641f06ce", "64ca81a1", "7d339345", "a1d6343f", "2199e9a0", "1f8b062f", "9a2596b1",
      "e60c33e5", "3479fea2", "3373a827",
      "1e07451e", "51e7b927", "b9341e90",
      "31648bc2", "8338abf0", "8879588f", "e7ba1c3d", "fd9e5913",
    ],
    [T.proportion]: [
      "33b2f6ae", "534639a9", "e55d6513", "f680f0e1", "333d1438",
      "c7d9bfe0", "5e91e001", "642d7237", "6612c429", "68a71778",
    ],
    [T.proportionals]: [
      "24a2364c", "7b7d7b67", "7c669d05", "7f8eb17c", "c136c01f", "ec819ad7", "2418e1b3",
      "0ebf2b40", "1e07a91a", "46e02815", "63407b9a", "695fee91", "7016fb89", "7a67c586", "840e1f03",
      "9983c0ef", "9ba901ae", "b0ca77eb", "b5bbd5a1", "ca9d2959", "f20628f7", "f5d1de0b", "8efaee9e",
      "0bc7c9fd", "2f5445b2", "50ac2d05", "51a1f3b6", "66acc6cb", "723ce003", "82658e34", "83521e34",
      "a7d47985", "ba684263", "be16fc11", "ca6f75b0", "d82757d7", "fce51853", "fdb1a437", "b681d9d2",
      "15756c5b", "7d09f097", "9a0fca13", "bba7974d", "626f2dc4",
    ],
    [T.changing]: [
      "090c2461", "9311f9bd", "dae74373", "f2c815f3", "02a8fc1c",
      "34b6285b", "6e1df3c8", "b155a5af", "f9174493", "7d7595ad",
      "98d18b0b", "bac22eb4", "d2607ab9", "e8b2ae46", "3125137b", "9851812c",
      "fa262417", "328cc475", "5cd5e987",
    ],
    [T.partnership]: [
      "04c973f5", "105a4d76", "2ef6bfe6", "4237a4bc", "66aaebcf", "76205b01", "bd7fb324", "e751b446",
      "1141cda0", "28e5bc87", "a4a323ef", "b98ef877", "e4b1ee7e", "eceb0182",
    ],
  },
  expected: {
    [T.basics]: 19,
    [T.proportion]: 10,
    [T.proportionals]: 44,
    [T.changing]: 19,
    [T.partnership]: 14,
  },
  total: 106,
};

export default plan;
