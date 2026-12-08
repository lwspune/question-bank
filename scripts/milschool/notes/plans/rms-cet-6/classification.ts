/**
 * Reshape plan: RMS CET Class 6 "Classification" (15 q). Reshape plan: RMS CET Class 6 "Classification" (15 q). Every key re-solved and agreed; no notices. 6ac244c2 prints 'four are of a kind' for three; not featured. Words and pairs, then letters, numbers and figures.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Odd One Out: Words and Pairs",
  t1: "Odd One Out: Letters, Numbers and Figures",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-6",
  subject: "Intelligence",
  chapter: "Classification",
  order: [T.t0, T.t1],
  byPrefix: {
    [T.t0]: ["2f928b5a", "5d467ac9", "4a25af73", "f9947743", "5bb6d901", "3dcdea02", "8f48ba6b", "f7e30dce"],
    [T.t1]: ["6ac244c2", "abece782", "b8ef183d", "f3d5b28f", "a24c9bd9", "d1ab912f", "ecac372e"],
  },
  expected: { [T.t0]: 8, [T.t1]: 7 },
  total: 15,
};

export default plan;
