/**
 * Reshape plan: SSC CHSL Tier I "Number System" (24 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 24 stems and solutions (2026-12-22) and solved every key by hand: all 24 keys stand as
 * SSC printed them, except that one row is flawed as printed and already carries a Note (9e6ccb57:
 * no option is irrational, between 2 and 3 AND has an irrational square; SSC's key meets only the
 * first two). The ingest filed the rows under eight subtopics, five of them with one to four rows.
 * CHSL has about a fifth of CGL's rows, so the cut is three pages, in teaching order: what kind of
 * number something is (the families, decimal expansions), the divisibility tests with the
 * place-value idea behind them (a missing digit, a test for 11, a composite divisor, a reversed
 * two-digit number), then division with remainders, counting multiples or squares in a range and
 * prime factorisation (divisor counts, perfect squares). The squares sit on the last page because
 * two of their three rows are a count in a range and a prime-power test, the methods taught there.
 */
import type { ReshapePlan } from "../reshape";

const T = {
  types: "Rational and Irrational Numbers",
  tests: "Divisibility Tests",
  division: "Remainders, Factors and Perfect Squares",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  chapter: "Number System",
  subject: "Quantitative Aptitude",
  order: [T.types, T.tests, T.division],
  byPrefix: {
    [T.types]: [
      "2bbd867d", "39131bc5", "4c30500b", "5520e5c3", "c118f97c", "9e6ccb57",
      "22bc09dd", "9e124e35",
    ],
    [T.tests]: [
      "01a32cce", "6e41848b", "137cd2ff",
      "2608b0b9", "c9c50cc7", "f931225f",
      "d9878c8e",
    ],
    [T.division]: [
      "cc09675f", "e5c06c65", "ced5b050",
      "6a699021", "f10cf189", "9e3f95ed",
      "23267f19", "47a1ae8c", "1b6921f9",
    ],
  },
  expected: {
    [T.types]: 8,
    [T.tests]: 7,
    [T.division]: 9,
  },
  total: 24,
};

export default plan;
