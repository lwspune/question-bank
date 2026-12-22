/**
 * Reshape plan: SSC CHSL Tier I "Simple and Compound Interest" (35 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 35 stems and solutions (2026-12-22) and solved every key by hand: all 35 keys stand and
 * no row is flawed as printed. The ingest filed them under seven subtopics, four of them with two to
 * six rows. CHSL has about a fifth of CGL's rows, so the cut is three broad pages, in teaching order:
 * simple interest itself (the formula, the amount, present worth, and finding the rate, time or
 * principal, with the two one-month instalment rows, which are plain SI on the unpaid balance); then
 * simple interest read as a percent of the sum (sums that become n times themselves, a change of
 * rate, different rates in different years, one sum split between two rates); and last compound
 * interest (the yearly factor, half-yearly and changing rates, interest year by year, CI against SI
 * and a part repayment).
 */
import type { ReshapePlan } from "../reshape";

const T = {
  simple: "Simple Interest",
  fraction: "Interest as a Fraction of the Sum",
  compound: "Compound Interest",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  chapter: "Simple and Compound Interest",
  subject: "Quantitative Aptitude",
  order: [T.simple, T.fraction, T.compound],
  byPrefix: {
    [T.simple]: [
      "1c6f57e3", "937d7d8d", "c517c354", "96450f01",
      "48a8ff2a", "4d704cc5", "8789bd87", "4c0a5a17", "8333c35a", "ac8ab8e1", "c154b6e4",
      "d929222c", "c6e9ff05", "46e6b962",
    ],
    [T.fraction]: [
      "82cde546", "2a71407c", "3a52a102", "9b97299e", "fcaf1bdd",
      "372ba29c", "bc697cb2",
      "91053586", "7159419e",
    ],
    [T.compound]: [
      "359efae6", "087214da", "754a8271",
      "067802b8", "4fa7eb85",
      "0ee021e6", "932dfa26", "b0c97080", "c76ba943", "ff6d65ba",
      "3b937f0d", "e8b012ad",
    ],
  },
  expected: {
    [T.simple]: 14,
    [T.fraction]: 9,
    [T.compound]: 12,
  },
  total: 35,
};

export default plan;
