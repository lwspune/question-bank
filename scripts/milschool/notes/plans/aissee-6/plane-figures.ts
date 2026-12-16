/**
 * Reshape plan: AISSEE Class 6 "Plane Figures" (22 q, 2020 and 2022-2026). Every key re-solved and
 * agreed (all eight figures opened); three pages (triangles and quadrilaterals, circles, then symmetry,
 * figure patterns and counting triangles). The four pattern rows read as Intelligence: reported.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  triangles: "Triangles and Quadrilaterals",
  circles: "Circles",
  patterns: "Symmetry and Figure Patterns",
} as const;

const plan: ReshapePlan = {
  exam: "aissee-6",
  subject: "Mathematics",
  chapter: "Plane Figures",
  order: [T.triangles, T.circles, T.patterns],
  byPrefix: {
    [T.triangles]: ["e1ea2a91", "49ae00e2", "e958db98", "cb5d9b41", "cfcba75d", "f1583126", "cc2ab601", "ee6ea226", "932503be"],
    [T.circles]: ["87801c6a", "e0b0af36", "69d0ea06", "58db1a5e", "594f1a06", "d689d0af", "71b4ef93", "96bdce62"],
    [T.patterns]: ["d1215d9a", "6fcac8c8", "3bcfdee5", "42b727e8", "6767c739"],
  },
  expected: { [T.triangles]: 9, [T.circles]: 8, [T.patterns]: 5 },
  total: 22,
};

export default plan;
