/**
 * Reshape plan: RRB NTPC Undergraduate "Heights and Distances" (17 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 17 stems and solutions (2026-12-22). The ingest filed them under four subtopics, two of
 * them with only two rows. Cut here into two pages by how many lines of sight the row needs:
 * one line of sight (a single right triangle: tan for height and ground distance, the angle from a
 * height-to-shadow ratio, an angle of depression read as the equal angle of elevation, and sin or cos
 * when a ladder is the slant side; ab91e85d moves here from Observer Above the Ground because it is
 * one triangle); and two angles (two points on the same side, two points on opposite sides or between
 * two poles, and two angles on one vertical line: a pole on a building, or a tower seen from a roof;
 * a2b638b6 and ff451a7e move here from Two Points of Observation, c6b8397f from Observer Above the
 * Ground). Every key checked; none disputed. 36b9b5f6 is flawed as printed (its Note says so).
 *
 * PRIVATE rows: the dump shows PUBLIC rows only. File any PRIVATE row by its old subtopic:
 * One Line of Sight, Observer Above the Ground -> single; Two Angles of Elevation or Depression,
 * Two Points of Observation, Towers on Plane Figures and Bearings -> pair.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  single: "One Line of Sight",
  pair: "Two Angles of Elevation or Depression",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Mathematics",
  chapter: "Heights and Distances",
  order: [T.single, T.pair],
  byPrefix: {
    [T.single]: ["73a26af4", "bcfb07a2", "c3b25da9", "ab91e85d", "3ed89852", "7870eeb1"],
    [T.pair]: [
      "23444153", "324a38cb", "5d7d6f98", "78528617", "7be58ee1", "a2b638b6",
      "a962d1a6", "ff451a7e",
      "36b9b5f6", "91b42af2", "c6b8397f",
    ],
  },
  expected: {
    [T.single]: 6,
    [T.pair]: 11,
  },
  total: 17,
};

export default plan;
