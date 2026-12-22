/**
 * Reshape plan: RRB NTPC Undergraduate "Simple and Compound Interest" (64 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 64 stems and solutions (2026-12-22). The ingest filed 23 rows under "Finding the Rate, Time
 * or Principal", 20 under "Compound Interest", 16 under "Simple Interest" and one or two each under four
 * small subtopics. Cut here by the method that solves the row, into four pages: the simple interest
 * formula forwards (with months and the gap between two rates); simple interest backwards (principal,
 * rate, time, the sum from an amount, and two amounts or two periods compared); the compound growth
 * factor forwards (amount, interest, the two-year 21% rule against simple interest, and the sum from a
 * given compound interest); and compound interest backwards with shorter periods (the sum, rate or years
 * from an amount, consecutive amounts and multiples, half-yearly compounding and a part year).
 * Rows that find the sum from a compound interest (6692ffae) join the compound page; rows that find the
 * sum from a compound AMOUNT (403de9af, 94772811) join the last page. No row's solution opens with a
 * Note and no key is disputed.
 *
 * PRIVATE rows: the dump's 64 rows equal the manifest's count, so none is known. If the real dry run
 * names one, file it by its old subtopic: Simple Interest -> simple (unknowns if it asks for the sum,
 * rate or time); Finding the Rate, Time or Principal, Sums Lent at Two Rates and Interest as a Fraction
 * of the Sum -> unknowns when the interest is simple, periods when it is compound; Compound Interest and
 * Instalments and Difference of SI and CI -> compound; Doubling, Part Years and Instalments -> periods.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  simple: "Simple Interest",
  unknowns: "Finding the Rate, Time or Principal",
  compound: "Compound Interest",
  periods: "Compound Rate, Time and Half-Yearly Periods",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Mathematics",
  chapter: "Simple and Compound Interest",
  order: [T.simple, T.unknowns, T.compound, T.periods],
  byPrefix: {
    [T.simple]: [
      "7124f0d4", "82b8c745", "6bd7de80", "854771e1", "ce8817ac", "e30e87e9", "a32a33b0", "59ea7201",
      "3b3b0750", "87cc3474", "056b1185", "30ddb107",
    ],
    [T.unknowns]: [
      "2f89adbc", "3ac2047e", "3ec917b5", "40756b6e", "bb9217ed", "c618edf7", "c793b0f4", "df36d364",
      "73b56d4a", "77c78525", "7dea11a0", "cc5d30e4", "7cb89915", "857601af", "868eeb77", "e8132fab",
      "4ccaa288", "b84360d3", "62e40666", "2e20c840", "b26bf6d5", "afac3a4b",
    ],
    [T.compound]: [
      "159e9705", "37190395", "4a7cc7e7", "5d51e606", "7b935605", "8d92915e", "a4644830", "ab084153",
      "005f2441", "355b2ee1", "5b0eab03", "b1bc6340", "e1254e5b", "6b1489f9", "9d35eb79", "c1fc7e0a",
      "ec8519d2", "6692ffae",
    ],
    [T.periods]: [
      "403de9af", "8785061d", "94772811", "c3d6e1ba", "b758adef", "bf777606", "e0386327", "42560141",
      "c5be318b", "0b5cbfba", "0e479332", "2996b790",
    ],
  },
  expected: {
    [T.simple]: 12,
    [T.unknowns]: 22,
    [T.compound]: 18,
    [T.periods]: 12,
  },
  total: 64,
};

export default plan;
