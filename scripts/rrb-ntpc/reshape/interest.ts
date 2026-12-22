/**
 * Reshape plan: RRB NTPC (Graduate) Mathematics "Simple and Compound Interest" (47 q), for
 * scripts/ssc-cgl/reshape.ts.
 *
 * Read all 47 stems and solutions (2026-12-22) and re-solved every key by hand: every key agrees and
 * no row opens with a Note. The ingest filed the rows under four subtopics, one of them ("Doubling,
 * Part Years and Instalments") holding a simple-interest doubling row beside four compound ones, and
 * "Instalments and Difference of SI and CI" holding no instalment row at all. Cut here by the method
 * that solves the row: the simple interest formula (time from a given interest, and the rate at which
 * a sum becomes n times itself, 24 rows, one formula); compound interest (the amount, the doubling
 * time and the two-year CI minus SI difference, 10 rows); and one template of 13 rows, a sum split
 * between two sons so that their compound amounts match a year apart, solved by the ratio (1 + r) : 1.
 * 88e35a1d (doubles in 16 years at simple interest) moves to the simple interest page.
 * No PRIVATE row is known (the dump's 47 rows equal the manifest's count); if the dry run names one,
 * file it by its old subtopic: Finding the Rate, Time or Principal to Finding the Rate, Time or
 * Principal; Compound Interest to Dividing a Sum at Compound Interest when it splits a sum, else to
 * Compound Interest; the other two names to Compound Interest.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  simple: "Finding the Rate, Time or Principal",
  compound: "Compound Interest",
  sharing: "Dividing a Sum at Compound Interest",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "Mathematics",
  chapter: "Simple and Compound Interest",
  order: [T.simple, T.compound, T.sharing],
  byPrefix: {
    [T.simple]: [
      // time from a given interest
      "0f873377", "2847681e", "5ce96575", "755bfe89", "9c214cd0", "c11f7c8e",
      // a sum that becomes n times itself
      "0c397b92", "16f5ff56", "1ad4fe80", "32421042", "50495f99", "63c96ee4", "64c03ded", "7ce93d71",
      "88e35a1d", "be69dc9c", "c14a81cb", "cc8fbf55", "cf84e6e7", "d04d57fb", "ddd7e626", "e38d6fcb",
      "e77cce79", "ef4441fe",
    ],
    [T.compound]: [
      "d3e99d4f",
      "64ac0a9e", "b751c738", "e6ebff0f", "f834de50",
      "22958f3d", "6783ee7c", "7324b98f", "c99d9379", "cac0e8d4",
    ],
    [T.sharing]: [
      "13f4f14d", "23ec37c9", "4b4022da", "51b0f440", "52e77ff6", "5ee46b54", "789844ce", "aa30e88d",
      "b7eba889", "bfe032f3", "e4166afc", "e687d392", "fdf13e12",
    ],
  },
  expected: {
    [T.simple]: 24,
    [T.compound]: 10,
    [T.sharing]: 13,
  },
  total: 47,
};

export default plan;
