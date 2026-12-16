/**
 * Reshape plan: AISSEE Class 6 "Perimeter and Area" (17 q, 2020 and 2022-2026). Every key re-solved and
 * agreed (all eight figures opened); two pages (perimeter, rounds and fencing; then area of rectangles,
 * triangles, cut-out and cross shapes, and one circle).
 */
import type { ReshapePlan } from "../../../reshape";

const T = { perimeter: "Perimeter", area: "Area" } as const;

const plan: ReshapePlan = {
  exam: "aissee-6",
  subject: "Mathematics",
  chapter: "Perimeter and Area",
  order: [T.perimeter, T.area],
  byPrefix: {
    [T.perimeter]: ["cfc31122", "18ea01dc", "d945d85f", "881dc685", "617010fc", "c2561af2", "e7bf1949", "b91a765f"],
    [T.area]: ["3577e542", "df1b4ff6", "b03cd895", "c5d67d76", "77d82a89", "672164aa", "bd7044fa", "9c963ab9", "7293c7c3"],
  },
  expected: { [T.perimeter]: 8, [T.area]: 9 },
  total: 17,
};

export default plan;
