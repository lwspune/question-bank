/**
 * Reshape plan: AISSEE Class 6 "Coding-Decoding" (6 q: 2020, 2022, 2025). Every key re-solved and
 * agreed. One page: letter codes (shift, reverse, rearrange), number codes and name swaps.
 */
import type { ReshapePlan } from "../../../reshape";

const T = { codes: "Letter, Number and Word Codes" } as const;

const plan: ReshapePlan = {
  exam: "aissee-6",
  subject: "Intelligence",
  chapter: "Coding-Decoding",
  order: [T.codes],
  byPrefix: {
    [T.codes]: ["2eaf087f", "7e9397f8", "8be4b205", "5e5c65d7", "b9835262", "68d5de63"],
  },
  expected: { [T.codes]: 6 },
  total: 6,
};

export default plan;
