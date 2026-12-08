/**
 * Reshape plan: RMS CET Class 6 "Order and Ranking" (18 q). Reshape plan: RMS CET Class 6 "Order and Ranking" (18 q). Every key re-solved and agreed; no notices. 86acdfa0 (economics order) and 8718ec31 (tehsil and block) are arguable and not featured. Logical order of words, then ranking and arrangement.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Logical Order of Words",
  t1: "Ranking and Arrangement",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-6",
  subject: "Intelligence",
  chapter: "Order and Ranking",
  order: [T.t0, T.t1],
  byPrefix: {
    [T.t0]: ["1b94f8b3", "746aa53c", "86acdfa0", "8718ec31", "f9e45cbd", "fed0e797", "9a522f29", "e9bb9159"],
    [T.t1]: ["6a25b21e", "db5010b9", "5b27b732", "8dad7b60", "b1386268", "ff74e5b4", "0a838b10", "258a01e0", "58141950", "5e239638"],
  },
  expected: { [T.t0]: 8, [T.t1]: 10 },
  total: 18,
};

export default plan;
