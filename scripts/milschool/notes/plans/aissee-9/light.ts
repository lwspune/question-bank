/**
 * Reshape plan: AISSEE Class 9 "Light" (11 q, 2020, 2021, 2022, 2024, 2025, 2026). Every key re-solved and agreed.
 * Not featured: 9633f8f1 (perpendicular ray on a plane mirror: notice on the row, the angle of reflection is 0 degrees, not an option).
 * One page: the plane mirror, concave and convex mirrors and lenses, and the eye and how objects let light through.
 */
import type { ReshapePlan } from "../../../reshape";

const T = { reflection: "Mirrors, Lenses and the Eye" } as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "General Science",
  chapter: "Light",
  order: [T.reflection],
  byPrefix: {
    [T.reflection]: ["4ae4eeb2", "5a13e5d6", "9633f8f1", "5df44e2c", "7a7720c9", "c6d87a1e", "a98d7679", "8a89d442", "3ea6eca2", "4123451a", "f2ef3ab5"],
  },
  expected: { [T.reflection]: 11 },
  total: 11,
};

export default plan;
