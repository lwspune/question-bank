/**
 * Reshape plan: RMS CET Class 6 "Analogy" (24 q). Reshape plan: RMS CET Class 6 "Analogy" (24 q). Every key re-solved and agreed. 4f660652 was dropped from NIELIT's final key (cancelled note) and 898f1dfd carries a notice (misprinted example); neither featured. The figure question 77a7ed50 is not featured. Word, number, then letter and figure analogies.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Word Analogies",
  t1: "Number Analogies",
  t2: "Letter and Figure Analogies",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-6",
  subject: "Intelligence",
  chapter: "Analogy",
  order: [T.t0, T.t1, T.t2],
  byPrefix: {
    [T.t0]: ["6665769b", "9e071cae", "9f663b06", "a91b86c8", "d5fc0fa8", "8d30c7c0", "949cf7a8", "9a5e1bef", "4f660652", "581bb540", "a0198519"],
    [T.t1]: ["35753acf", "870c2bfe", "925cd918", "b9ad2cc7", "d0454ca8", "fb9b1ef6", "364f448f", "ecf1840a"],
    [T.t2]: ["991b94da", "738c6c64", "898f1dfd", "f39f4a31", "77a7ed50"],
  },
  expected: { [T.t0]: 11, [T.t1]: 8, [T.t2]: 5 },
  total: 24,
};

export default plan;
