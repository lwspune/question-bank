/**
 * Reshape plan: RRB NTPC Undergraduate "Trigonometric Ratios and Identities" (15 q), for
 * scripts/ssc-cgl/reshape.ts.
 *
 * Read all 15 stems and solutions (2026-12-22). The ingest filed them under six subtopics, four of
 * them with one to three rows. Cut here into two pages by what the student must know first:
 * the ratios and their standard values (one given ratio gives the other five; the table at 0°, 30°,
 * 45°, 60° and 90°; an equation reduced to one ratio and read off the table: 88b39bdb, 0dd39aed and
 * ce39d416 move here), then the identities and angle rules that lean on those values (the
 * Pythagorean identities, rewriting in sin and cos, and complementary and allied angles; b41d4cbc
 * moves here from Compound and Multiple Angles because it is tan + cot rewritten in sin and cos).
 * Every key checked; none disputed. No row carries a Note.
 *
 * PRIVATE rows: the dump shows PUBLIC rows only. File any PRIVATE row by its old subtopic:
 * Ratios in a Right Triangle, Standard Values and Simple Equations, Degree, Radian and Standard
 * Values, Trigonometric Equations -> values; Simplifying and Proving Identities, Compound and
 * Multiple Angles, Complementary and Allied Angles, Reciprocal Pairs and Given Sums -> identities.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  values: "Ratios and Standard Values",
  identities: "Identities and Complementary Angles",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Mathematics",
  chapter: "Trigonometric Ratios and Identities",
  order: [T.values, T.identities],
  byPrefix: {
    [T.values]: ["04284362", "3d0d919a", "99f2efc1", "88b39bdb", "0dd39aed", "ce39d416"],
    [T.identities]: [
      "33117ae2", "472d670b", "702c9b82", "712dc4d1", "c974edf5", "b41d4cbc",
      "84c72fde", "585aa971", "fae32b52",
    ],
  },
  expected: {
    [T.values]: 6,
    [T.identities]: 9,
  },
  total: 15,
};

export default plan;
