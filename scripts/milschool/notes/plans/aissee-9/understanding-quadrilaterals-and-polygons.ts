/**
 * Reshape plan: AISSEE Class 9 "Understanding Quadrilaterals and Polygons" (16 q, 2020-2022 and 2024-2026).
 * Every key re-solved and agreed; the four figure rows read from their figures. Two pages (angle sums of
 * polygons, then the kinds of quadrilaterals), the bank's own two subtopics.
 */
import type { ReshapePlan } from "../../../reshape";

const T = { polygons: "Polygons and Angle Sums", kinds: "Kinds of Quadrilaterals" } as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "Mathematics",
  chapter: "Understanding Quadrilaterals and Polygons",
  order: [T.polygons, T.kinds],
  byPrefix: {
    [T.polygons]: ["37e53aba", "7633f11d", "81a99b25", "c45178a5", "42676d02", "a89d232e", "b46270be", "803ba36d"],
    [T.kinds]: ["cb3ee62b", "69b4dc8f", "e612939d", "dc1a5a9a", "3ddbd82c", "a772db38", "98b9c2e1", "ddc9e637"],
  },
  expected: { [T.polygons]: 8, [T.kinds]: 8 },
  total: 16,
};

export default plan;
