/**
 * Reshape plan: RRB NTPC (Graduate) Mathematics "Circles" (10 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 10 stems and solutions (2026-12-22) and re-solved every key by hand. Every key agrees; no
 * row opens with a Note. The ingest filed the rows under four subtopics (three, three, three and
 * one). Ten rows make two pages, cut by what the row asks for. A LENGTH (half-chord and radius,
 * the chord of the larger of two concentric circles, the radius from two tangents and their chord
 * of contact, and the chain of touching circles between two tangents) is Pythagoras or similar
 * triangles on a right angle at the centre's foot, so those five rows share one page. An ANGLE
 * (centre and circumference, the semicircle, the cyclic quadrilateral, the angle between two
 * tangents, the alternate segment) is the second page, which reuses the right angle between a
 * radius and a tangent that the first page teaches. Two tangent rows move: 9506daef (the angle
 * between two tangents) and d6e28720 (angle OBC) go to Angles; 0355ddfa (a radius from tangent
 * lengths) stays with the lengths.
 * No PRIVATE row is known (the dump's 10 rows equal the manifest's count); if the dry run names
 * one, file it by its old subtopic: Chords and Perpendiculars and Touching Circles to Chord and
 * Tangent Lengths, Angles in a Circle to Angles in a Circle, and Tangents from an External Point to
 * Chord and Tangent Lengths when it asks for a length, else to Angles in a Circle.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  lengths: "Chord and Tangent Lengths",
  angles: "Angles in a Circle",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "Mathematics",
  chapter: "Circles",
  order: [T.lengths, T.angles],
  byPrefix: {
    [T.lengths]: [
      // half-chord, distance and radius; concentric circles
      "0f595bb7", "4f45ac0d", "d53178e1",
      // radius from two tangents and the chord joining their points of contact
      "0355ddfa",
      // circles touching in a row between two tangents
      "7c86ea75",
    ],
    [T.angles]: [
      // centre and circumference, semicircle, cyclic quadrilateral
      "c58ce1c6", "82011879",
      // two tangents from one point
      "9506daef", "d6e28720",
      // alternate segment
      "fea8d3e5",
    ],
  },
  expected: {
    [T.lengths]: 5,
    [T.angles]: 5,
  },
  total: 10,
};

export default plan;
