/**
 * Reshape plan: AISSEE Class 9 "Cubes and Cube Roots" (13 q, 2020-2022 and 2024-2026). Every key re-solved
 * and agreed. Two pages: perfect cubes (facts about cubes, making a perfect cube), then cube roots (finding
 * a cube root, simplifying with roots).
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  cubes: "Perfect Cubes",
  roots: "Cube Roots",
} as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "Mathematics",
  chapter: "Cubes and Cube Roots",
  order: [T.cubes, T.roots],
  byPrefix: {
    [T.cubes]: ["40b769bc", "35838553", "f25cf629", "f3b25809", "a2eb5cf7", "73400d01"],
    [T.roots]: ["dfe12163", "4e78f225", "d2fe3924", "bf763c56", "f3775bcf", "cb23aabe", "ca30a38c"],
  },
  expected: { [T.cubes]: 6, [T.roots]: 7 },
  total: 13,
};

export default plan;
