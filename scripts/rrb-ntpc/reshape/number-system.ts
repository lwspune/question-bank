/**
 * Reshape plan: RRB NTPC (Graduate) Mathematics "Number System" (37 q), for
 * scripts/ssc-cgl/reshape.ts.
 *
 * Read all 37 stems and solutions (2026-12-22) and solved every key by hand, with a brute-force
 * search for the HCF/LCM puzzles: all 37 keys stand. One row carries a Note (ab41f526: the true
 * minimum, 186, is below every option; 222 is the paper's answer). The dump shows no PRIVATE row
 * (manifest 37 = dump 37). The ingest filed the rows under seven subtopics, three of them with one
 * to three rows. The re-cut is by technique, in teaching order: digit tests and the forms a number
 * can be written in, then prime factorisation with the HCF and LCM laws, then HCF and LCM puzzles
 * and word problems. Each page uses only what the pages before it teach.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  divisibility: "Number Forms and Divisibility Rules",
  factors: "Factorisation, HCF and LCM",
  applications: "HCF and LCM Applications",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  chapter: "Number System",
  subject: "Mathematics",
  order: [T.divisibility, T.factors, T.applications],
  byPrefix: {
    [T.divisibility]: [
      // digit-sum tests: 3, 6 and 9
      "136914d0", "2cc49066", "4fc7fa23", "5375b16f", "6cdd000d", "c7e5746a",
      // last-two-digits test for 4
      "8a3dad7f", "d8e85d2d", "d8efb57d", "3d7d8db8", "91c9ba60",
      // a recurring decimal as p/q
      "3e2ee7bf",
      // consecutive odd numbers
      "8e0cb902",
    ],
    [T.factors]: [
      // HCF lowest powers, LCM highest powers
      "129df099", "89dccc24",
      // HCF x LCM = product of the two numbers
      "32045203", "424b31d8", "638cab70", "68b1f821", "b8070a64", "8a247bd2",
      // two numbers written as H times co-prime parts
      "30708ced", "3be5b775", "7555c3e3", "bd7e84bf", "b8b2b781",
    ],
    [T.applications]: [
      // events that repeat together
      "57359097", "8a7462b7", "a21314b5", "ba91313e",
      // an unknown number from LCM and HCF conditions
      "aad26fbb", "f9b209b0",
      // three numbers from pairwise HCFs and LCMs
      "00e6e9f8", "66bc5aae", "7a4fadd9", "ab41f526", "7f256d0f",
    ],
  },
  expected: {
    [T.divisibility]: 13,
    [T.factors]: 13,
    [T.applications]: 11,
  },
  total: 37,
};

export default plan;
