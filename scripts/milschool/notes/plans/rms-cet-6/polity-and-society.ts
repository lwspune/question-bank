/**
 * Reshape plan: RMS CET Class 6 "Polity and Society" (12 q). Every key re-solved and agreed; no notices. c9000f57 (the present Lok Sabha, 2022) is right for its year and not featured. Two pages: how India is governed, then the Constitution and national symbols.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "How India Is Governed",
  t1: "Constitution and National Symbols",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-6",
  subject: "General Knowledge",
  chapter: "Polity and Society",
  order: [T.t0, T.t1],
  byPrefix: {
    [T.t0]: ["c9000f57", "f7c97bbd", "389a32b7", "3e849d5f", "5cbb27a0", "a1d28e82"],
    [T.t1]: ["d9d1ea60", "797afdc9", "3f1f974b", "de778a47", "ca721001", "f6e95ede"],
  },
  expected: { [T.t0]: 6, [T.t1]: 6 },
  total: 12,
};

export default plan;
