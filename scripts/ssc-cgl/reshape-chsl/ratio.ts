/**
 * Reshape plan: SSC CHSL Tier I "Ratio, Proportion and Variation" (67 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 67 stems and solutions (2026-12-22) and solved every key by hand. The ingest filed the rows
 * under ten subtopics, five of them with one or two rows (proportionals 1, variation 1, pair sums 1,
 * savings and ages 2, "Ratio and Proportion" 2). CHSL has about a quarter of CGL's rows, so the cut is
 * broader: one ratio-unit page takes converting, sharing, coins, ages, the fourth proportional and
 * direct variation (all are one unknown unit found once); joining ratios, terms changed by a
 * percentage (924189f2, boys and girls who pass) and the pair-sums row share the changing page;
 * partnership stays whole; the quantity pages take the unchanged-part rows (e8762dec water then milk
 * added) and the equal-weights alloy (f549a2b0), since both are bookkeeping of litres, not alligation;
 * the mean-price and alligation rows close the chapter. Never featured: 16411007 (its solution opens
 * with a Note: SSC's provisional key gives 20 litres, the working gives 12).
 */
import type { ReshapePlan } from "../reshape";

const T = {
  basics: "Ratio Basics",
  changing: "Combining and Changing Ratios",
  partnership: "Partnership",
  mixtures: "Mixture Quantities and Replacement",
  alligation: "Mixtures and Alligation",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  chapter: "Ratio, Proportion and Variation",
  subject: "Quantitative Aptitude",
  order: [T.basics, T.changing, T.partnership, T.mixtures, T.alligation],
  byPrefix: {
    [T.basics]: [
      "10483c3e", "7c525e05", "e75200ad", "f8849d10",
      "f41396db", "e7f1fc2d", "4d46ff94", "62f0ee92", "d3532687",
      "17a4fbee", "3c6a2fc8", "a29bd006",
      "9cb2b14c", "5232f49a",
    ],
    [T.changing]: [
      "a0380fa2", "075aa26a", "6edf1d5a", "ca73b0f9", "cbb41aee",
      "e167c42f", "924189f2",
      "5f148ee0",
    ],
    [T.partnership]: [
      "11bfcfc6", "212873c6", "2457ac48", "24cbceed", "3a332065", "465b826d", "4df87a8b", "9bf495f2",
      "a5708e19", "c43a655d", "d184bf25", "d86efe0a", "e46bd12c", "f61acfbe",
      "30abfbd8", "4ba351f3", "55ac883f", "5c2ccbb6", "801334b4", "d5d9b783", "d850ca7f",
      "097af98c", "c455fae2",
    ],
    [T.mixtures]: [
      "16411007", "d6ec9e93", "de3101ab", "e8762dec",
      "f549a2b0", "ca49ff8e",
      "562c9c45", "7142c58b", "d3533ed6",
      "a0705055", "bbd0ae9f",
    ],
    [T.alligation]: [
      "afd97931", "b15b2170", "c1b0132e", "e2c51196", "6d965fd2",
      "14a87c00", "4ea241a8",
      "864abb6b", "5d7fb668", "0ceb97df", "65790bf2",
    ],
  },
  expected: {
    [T.basics]: 14,
    [T.changing]: 8,
    [T.partnership]: 23,
    [T.mixtures]: 11,
    [T.alligation]: 11,
  },
  total: 67,
};

export default plan;
