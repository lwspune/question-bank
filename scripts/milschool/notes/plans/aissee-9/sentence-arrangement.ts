/**
 * Reshape plan: AISSEE Class 9 "Sentence Arrangement" (7 q, 2020, 2021, 2022, 2025). Every key re-solved;
 * 94842a73 is not featured (option A uses the same words and also makes a good sentence).
 * One page: subject-verb order, and pieces that stick together with lettered or numbered options.
 */
import type { ReshapePlan } from "../../../reshape";

const T = { arrange: "Arranging Jumbled Sentences" } as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "English",
  chapter: "Sentence Arrangement",
  order: [T.arrange],
  byPrefix: {
    [T.arrange]: ["6fabf575", "7e2b4b7d", "94842a73", "585e626b", "eb4a1d13", "27ba7e05", "e2d99f17"],
  },
  expected: { [T.arrange]: 7 },
  total: 7,
};

export default plan;
