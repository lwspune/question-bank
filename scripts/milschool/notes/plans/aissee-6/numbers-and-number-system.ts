/**
 * Reshape plan: AISSEE Class 6 "Numbers and Number System" (47 q, 2020 and 2022-2026). Six pages:
 * place value, greatest and smallest numbers, large numbers and rounding, Roman numerals,
 * divisibility, and primes (which use the divisibility tests). 7e9caa8d has no correct option as
 * printed and 3aa9e8c6 carries a notice; both are placed but never featured.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  place: "Place Value",
  digits: "Greatest and Smallest Numbers",
  rounding: "Large Numbers and Rounding",
  roman: "Roman Numerals",
  divisibility: "Divisibility",
  primes: "Prime and Composite Numbers",
} as const;

const plan: ReshapePlan = {
  exam: "aissee-6",
  subject: "Mathematics",
  chapter: "Numbers and Number System",
  order: [T.place, T.digits, T.rounding, T.roman, T.divisibility, T.primes],
  byPrefix: {
    [T.place]: ["605a554a", "66d21a6d", "813eec66", "91275b8e", "a7a7c08f", "7e9caa8d", "d04fb4bf", "4e5d284c"],
    [T.digits]: ["7ecc9e92", "ed1a6394", "4cb29a3e", "7d3de690", "d39c411d", "8f9a855f", "d584ee3e"],
    [T.rounding]: ["b261b51d", "e3982d27", "ef0bf20f", "e93916b7", "7722149b", "432de64d"],
    [T.roman]: ["dc5b654c", "ccb9f1c0", "42fc7200", "46df13c4", "4caee1bc", "890330c9", "35c840ff", "8c3544c9", "4b46f0f0", "8a4e0b6d"],
    [T.divisibility]: ["af76bfe8", "3aa9e8c6", "de05e15b", "80bf0910", "96d1b66d", "fc13f321"],
    [T.primes]: ["7864cfa0", "f39607ea", "58fa011b", "d44fa60c", "5b8a98b5", "682310dd", "ba0d40e7", "d963a3bf", "593fdf62", "6af65d27"],
  },
  expected: { [T.place]: 8, [T.digits]: 7, [T.rounding]: 6, [T.roman]: 10, [T.divisibility]: 6, [T.primes]: 10 },
  total: 47,
};

export default plan;
