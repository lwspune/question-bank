/**
 * Reshape plan: SSC CHSL Tier I Quantitative Aptitude "Trigonometric Ratios and Identities" (28 q),
 * for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 28 stems and solutions (2026-12-22) and solved every key by hand. The ingest filed the
 * rows under eight subtopics, five of them with 1 to 4 rows (Eliminating θ 1, Compound and Multiple
 * Angles 1, Degree, Radian and Standard Values 3, Trigonometric Equations 3, Complementary and Allied
 * Angles 4). CHSL has under a tenth of CGL's rows, so this cut is three pages, in teaching order:
 * first the standard values, radians and every ratio from one ratio (a right triangle); then the
 * identities, which take the simplifying rows, the squared and cubed sums and the two substitution
 * chains, since all of them run on sin²θ + cos²θ = 1 and tan θ cot θ = 1; last the angle rules
 * (complementary pairs, angles past 90°, the one compound-angle row) with the three equations, which
 * need the values of page one and the identities of page two.
 * 215be0fe opens with a Note (no acute angle has sin θ + cos θ = √3/2): tagged, never featured.
 * ebf3c577 ("find tan A") has two acute roots, reciprocals of each other; only one is offered, so the
 * key stands.
 */
import type { ReshapePlan } from "../reshape";

const T = {
  ratios: "Ratios and Standard Values",
  identities: "Identities and Given Sums",
  angles: "Angle Rules and Equations",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  chapter: "Trigonometric Ratios and Identities",
  subject: "Quantitative Aptitude",
  order: [T.ratios, T.identities, T.angles],
  byPrefix: {
    [T.ratios]: [
      // radians and the table of values
      "5bcff616", "e8177968", "74d584c1",
      // every ratio from one ratio: the right triangle
      "49825d22", "1eeab908", "170a8e42", "3319b822", "fe785f32", "140ff88b",
    ],
    [T.identities]: [
      // simplifying with the Pythagorean and quotient identities
      "37649e38", "75232dee", "b2cf7144", "ff05def8",
      // squared and cubed sums
      "ab24b115", "1a94518d", "f43efb52", "215be0fe", "ebf3c577",
      // substitution chains
      "7675c8c2", "696db53e",
    ],
    [T.angles]: [
      // complementary pairs
      "07d50f32", "6ddc9d0b", "ec71ca57",
      // angles past 90 degrees and the compound-angle formulas
      "b22727d9", "b583173c",
      // equations
      "43100f6e", "a8fbd6a0", "c9d2d197",
    ],
  },
  expected: {
    [T.ratios]: 9,
    [T.identities]: 11,
    [T.angles]: 8,
  },
  total: 28,
};

export default plan;
