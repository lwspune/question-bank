/**
 * Reshape plan: SSC CHSL Tier I Quantitative Aptitude "Circles" (36 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 36 stems and solutions and the three figures (2026-12-22) and solved every key by hand.
 * The ingest filed the rows under seven subtopics, four of them with 1 to 3 rows (Intersecting Chords
 * and Power of a Point 3, Touching Circles 1, Circumcircle and Locus 2). CHSL has a fifth of CGL's
 * rows, so this cut is four pages, ordered so each uses only what came before: chords first (with
 * the circles-through-two-points row, a perpendicular-bisector fact); then tangents, where the three
 * product rules (chords crossing inside, a secant and a tangent from outside) join the tangent rows
 * because the tangent-secant rule needs the tangent; then angles, which takes the alternate-segment
 * row (it needs the tangent, already taught) and the circumradius of a 6-8-10 triangle (the angle in
 * a semicircle); and last the common tangents, with the one statement row on touching circles.
 * No row opens with a Note. 88c3b0de's key (17.5 m) is the rounded value of the square root of 306:
 * correct, but not featured. 8154713e asks for a "maximum" distance where the tangent length fixes
 * the distance exactly; the key stands.
 */
import type { ReshapePlan } from "../reshape";

const T = {
  chords: "Chords and Perpendiculars",
  tangents: "Tangents and Intersecting Chords",
  angles: "Angles in a Circle",
  common: "Common Tangents and Touching Circles",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  chapter: "Circles",
  subject: "Quantitative Aptitude",
  order: [T.chords, T.tangents, T.angles, T.common],
  byPrefix: {
    [T.chords]: [
      // the facts: longest chord, circles through two points
      "c83ee804", "bb76066e",
      // half-chord, distance and radius; a chord from its angle at the centre
      "c751961c", "bbe442cb", "bd01ad91",
      // two parallel chords
      "34f0b66c", "1a771913", "d9c091ab",
    ],
    [T.tangents]: [
      // tangent and radius at right angles
      "43cfdfb2", "88c3b0de", "df26d600",
      // the pair of tangents from one point, and the angle between them
      "e548e50b", "977c7530", "5047fac6",
      // products along chords and secants
      "7d0881b4", "0a507a30", "54c7785a",
    ],
    [T.angles]: [
      // centre and circumference
      "7a30fc31", "0305fd30", "fa36bc48", "d0d68684",
      // the angle in a semicircle
      "94b316cb", "27a934b4", "6e63b4bc",
      // tangent and chord
      "0a6c4907",
    ],
    [T.common]: [
      // how many common tangents
      "15e875a6", "6c8a8bc7",
      // direct common tangent
      "fad04103", "26895438", "67164eb6", "ac450cf6",
      // transverse common tangent
      "4959daa6", "b4f35ff7", "a8e41e30", "8154713e",
      // touching circles: the line of centres
      "97a76edb",
    ],
  },
  expected: {
    [T.chords]: 8,
    [T.tangents]: 9,
    [T.angles]: 8,
    [T.common]: 11,
  },
  total: 36,
};

export default plan;
