/**
 * Reshape plan: AISSEE Class 6 "HCF and LCM" (12 q, 2020 and 2022-2026). Every key re-solved and agreed;
 * 8a3b2e5b's data cannot exist (HCF 36 does not divide LCM 112): reported, kept, never featured.
 * Two pages (finding the HCF and LCM, with word problems; then HCF × LCM = product of the numbers).
 */
import type { ReshapePlan } from "../../../reshape";

const T = { find: "Finding HCF and LCM", product: "Product of HCF and LCM" } as const;

const plan: ReshapePlan = {
  exam: "aissee-6",
  subject: "Mathematics",
  chapter: "HCF and LCM",
  order: [T.find, T.product],
  byPrefix: {
    [T.find]: ["69cc5ff6", "baf2e7b3", "e3b45dc4", "fc6c2ffe", "bdee5378", "b185876c", "b4200d3a"],
    [T.product]: ["21577963", "8a3b2e5b", "bf259a60", "a000d3db", "003d1b19"],
  },
  expected: { [T.find]: 7, [T.product]: 5 },
  total: 12,
};

export default plan;
