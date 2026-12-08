/**
 * Reshape plan: RMS CET Class 9 "Resources and Development" (18 q). Every key re-solved and agreed. Two pages.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Resources, Land and Farming",
  t1: "Minerals, Industry and People",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-9",
  subject: "Social Science",
  chapter: "Resources and Development",
  order: [T.t0, T.t1],
  byPrefix: {
    [T.t0]: ["3b63306c", "d0281f1d", "8f0dd69c", "c6101cde", "3fd15052", "a196cad7", "658772eb", "af1101c6"],
    [T.t1]: ["6e6a874b", "38fd2445", "d7ac8f67", "44738544", "5f97e510", "79f3cd4e", "5f1db9da", "8e129c09", "eafb7a08", "f760e7a0"],
  },
  expected: { [T.t0]: 8, [T.t1]: 10 },
  total: 18,
};

export default plan;
