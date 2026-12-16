/**
 * Reshape plan: AISSEE Class 6 "Sentence Arrangement" (5 q, 2020 and 2022). Every key re-solved and agreed;
 * one page (everyday sentences and well-known sayings from jumbled pieces).
 */
import type { ReshapePlan } from "../../../reshape";

const T = { jumbled: "Arranging Jumbled Words" } as const;

const plan: ReshapePlan = {
  exam: "aissee-6",
  subject: "English",
  chapter: "Sentence Arrangement",
  order: [T.jumbled],
  byPrefix: {
    [T.jumbled]: ["d7aa66a3", "b4b256f4", "b5a19765", "9ac984c3", "dcec2b9e"],
  },
  expected: { [T.jumbled]: 5 },
  total: 5,
};

export default plan;
