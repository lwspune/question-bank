/**
 * Reshape plan: RMS CET Class 9 "Mensuration" (21 q). Every key re-solved and agreed (Heron 1344; Euler F = 10). 85ba688f and 4e9aa1b3 are the same question (2022, 2023). Two pages: plane figures, solids.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Area of Plane Figures",
  t1: "Surface Area and Volume of Solids",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-9",
  subject: "Mathematics",
  chapter: "Mensuration",
  order: [T.t0, T.t1],
  byPrefix: {
    [T.t0]: ["85ba688f", "c7fbc353", "dec4218c", "e137c7ea", "e6a45d71", "4e9aa1b3", "4ced012a", "7c17f04b", "ba8abe74"],
    [T.t1]: ["43b2fa25", "50a8a051", "65bffbb5", "962e2459", "d991c117", "76144424", "ec15c19f", "a7618a0a", "c3265505", "cb3594b9", "d1cb0ead", "f12f7b4a"],
  },
  expected: { [T.t0]: 9, [T.t1]: 12 },
  total: 21,
};

export default plan;
