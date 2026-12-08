/**
 * Reshape plan: RMS CET Class 6 "Coding-Decoding" (23 q). Reshape plan: RMS CET Class 6 "Coding-Decoding" (23 q). Every key re-solved and agreed; no notices. Letter coding, number coding, then word codes.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Letter Coding",
  t1: "Number Coding",
  t2: "Word Codes",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-6",
  subject: "Intelligence",
  chapter: "Coding-Decoding",
  order: [T.t0, T.t1, T.t2],
  byPrefix: {
    [T.t0]: ["83ca90b1", "abd695a4", "aeedc7b5", "accba316", "9ed80f8b", "ce8d3727"],
    [T.t1]: ["3baff2db", "4a0f93a7", "9fd6f818", "c9357ccf", "d3834b5d", "f0186509", "48cc8f07", "976d2564", "e379e097", "1a5af35a", "0099d550"],
    [T.t2]: ["584d1607", "89c9282a", "9c43e5d8", "d0cad36c", "9e540896", "d99faa7e"],
  },
  expected: { [T.t0]: 6, [T.t1]: 11, [T.t2]: 6 },
  total: 23,
};

export default plan;
