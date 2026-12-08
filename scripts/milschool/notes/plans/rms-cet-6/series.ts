/**
 * Reshape plan: RMS CET Class 6 "Series" (29 q). Reshape plan: RMS CET Class 6 "Series" (29 q). Every key re-solved and agreed; no notices. Number series, then letter and figure series.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Number Series",
  t1: "Letter and Figure Series",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-6",
  subject: "Intelligence",
  chapter: "Series",
  order: [T.t0, T.t1],
  byPrefix: {
    [T.t0]: ["775fc04a", "e7002a97", "502b1574", "5b8afdd6", "f0b2e0cb", "a7bd030f", "acba36c5", "a331998c", "449f26c9", "da9fd37a", "8dc64532", "5d84072e", "3518009a", "b8efc750"],
    [T.t1]: ["3d5f0066", "a68aa6bc", "fa87cd17", "41fb2919", "81054481", "578707f0", "9b5769b1", "9e545ba4", "fcfd7eec", "88710825", "ede66714", "c0441846", "68237985", "3f172f76", "46292718"],
  },
  expected: { [T.t0]: 14, [T.t1]: 15 },
  total: 29,
};

export default plan;
