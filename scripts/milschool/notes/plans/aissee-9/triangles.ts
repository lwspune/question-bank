/**
 * Reshape plan: AISSEE Class 9 "Triangles" (14 q, 2020-2022 and 2024-2026). Every key re-solved and agreed.
 * Two pages: angles of a triangle (angle sum, angles in a figure, the exterior angle), then Pythagoras'
 * theorem (finding a side, testing for a right angle, heights).
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  angles: "Angles of a Triangle",
  pythagoras: "Pythagoras Theorem",
} as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "Mathematics",
  chapter: "Triangles",
  order: [T.angles, T.pythagoras],
  byPrefix: {
    [T.angles]: ["ec9de1c1", "9a36b719", "febece01", "36402708", "8655f58a", "f1af86cf", "e2af2e98", "6b19b863"],
    [T.pythagoras]: ["3f42fe52", "447e24bc", "b210b6fc", "faf44a30", "97d292b9", "f55b550b"],
  },
  expected: { [T.angles]: 8, [T.pythagoras]: 6 },
  total: 14,
};

export default plan;
