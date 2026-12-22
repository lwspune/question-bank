/**
 * Reshape plan: RRB NTPC Undergraduate Mathematics "Number System" (99 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 99 stems and solutions (2026-12-22) and re-solved every key by hand. Every key agrees and
 * no row opens with a Note. The ingest filed the rows under eleven subtopics, four of them one or
 * two rows each. Cut here by the method that solves the row, in teaching order: primes, the prime 2
 * and co-primes; the divisibility tests and topping a number up to a multiple; a missing digit from
 * one test or two; the division algorithm and two-digit place value; HCF and LCM by prime powers,
 * the product rule and decimals; HCF and LCM from a ratio (14 of its 20 rows are one template:
 * three numbers in a ratio, the LCM given, the HCF asked); and the word problems (bells and trains,
 * equal pieces, the largest four-digit number leaving a fixed remainder).
 * Moves: the two ratio rows filed under Applications (72b067c0, bb4c5c78) go to the ratio page; the
 * co-prime rows filed under Factorisation go to the primes page; d749cdf3 and 842b017b stay with the
 * missing digits; 7f82a7c9 and eceabfe2 join the place-value rows on the division page.
 * No PRIVATE row is known (the dump's 99 rows equal the manifest's count); if the dry run names one,
 * file it by its old subtopic: Prime Numbers and Primality and Perfect Squares, Cubes and Difference
 * of Squares to Primes and Co-primes; Factorisation, HCF and LCM to the ratio page if it gives a
 * ratio, to Primes and Co-primes if it asks about co-primes, else to HCF and LCM Laws and Fractions;
 * HCF and LCM Laws and Fractions and HCF and LCM Applications and Remainder Recipes to their own
 * page unless the row gives a ratio (then the ratio page); Divisibility Tests and Divisibility by
 * Factorisation to Divisibility Tests; Divisibility Rules and Missing Digits and Missing Digits to
 * Missing Digits (to Divisibility Tests if no digit is missing); Division Algorithm and Multiples
 * and Place Value and Digit Problems to Division Algorithm and Place Value.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  primes: "Primes and Co-primes",
  tests: "Divisibility Tests",
  digits: "Missing Digits",
  division: "Division Algorithm and Place Value",
  laws: "HCF and LCM Laws and Fractions",
  ratio: "HCF and LCM from a Ratio",
  apply: "HCF and LCM Applications and Remainder Recipes",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Mathematics",
  chapter: "Number System",
  order: [T.primes, T.tests, T.digits, T.division, T.laws, T.ratio, T.apply],
  byPrefix: {
    [T.primes]: [
      "035006ca", "27ab7bfd", "2800e4f3", "7a4e6636", "ab70b56c", "55413eb9", "3d94918b", "8bd0191b",
      "a6f649b4", "76e1b29b", "48bd2c5a",
    ],
    [T.tests]: [
      "5c357380", "c7cd7a0e", "24d34554", "3f215c1c", "8d797fb5", "a4a69eff", "677945c9", "902b7589",
      "412b7722", "77ebcd0c", "b67283f3", "83108ac4",
    ],
    [T.digits]: [
      "cf6d02a7", "97b70cb8", "6ea12261", "842b017b", "1b9f556a", "28b3be38", "6ae8d1f1", "b9065043",
      "bfdfd344", "f6e29a46", "70e96a05", "d749cdf3", "eb6086d0",
    ],
    [T.division]: [
      "31921908", "37d7c41d", "961fc02a", "dca93f16", "7f82a7c9", "eceabfe2", "9f26474a", "a98a45f3",
      "aad65d43", "ac9d4374", "eb4a7bc2",
    ],
    [T.laws]: [
      "8d0ef411", "e9b602d2", "0d0f6f31", "56ecc635", "70883029", "ea0be55a", "6afd6895", "28743e42",
      "87da4698", "9d3fffb6", "b70aaa19", "f1df6bf1",
    ],
    [T.ratio]: [
      "0726ab07", "094953e4", "4d36eb39", "6682fc83", "6fc1461e", "700ff3dc", "aff33642", "1908784a",
      "a1898b6e", "ac2dcff9", "cbbdd485", "d7188bef", "72b067c0", "bb4c5c78", "3d360ea9", "b1260905",
      "bf6f48a5", "dfe5cdb1", "42ef45e1", "a9976386",
    ],
    [T.apply]: [
      "1affc702", "62b8141a", "78bdcf74", "8961f397", "9c5db485", "e4a0faf5", "a270636b", "19325bfe",
      "38957e22", "3ef4b8cc", "61f96d2d", "72a9de2d", "8410d3a7", "b9b6e1c9", "e1cf290b", "f2bbe5a9",
      "287880ec", "e62470c1", "ab690c71", "1d10de25",
    ],
  },
  expected: {
    [T.primes]: 11,
    [T.tests]: 12,
    [T.digits]: 13,
    [T.division]: 11,
    [T.laws]: 12,
    [T.ratio]: 20,
    [T.apply]: 20,
  },
  total: 99,
};

export default plan;
