/**
 * Reshape plan: RMS CET Class 9 "The Constitution and Government" (25 q). Every key re-solved and agreed. Two pages.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Constitution and Rights",
  t1: "Parliament and Courts",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-9",
  subject: "Social Science",
  chapter: "The Constitution and Government",
  order: [T.t0, T.t1],
  byPrefix: {
    [T.t0]: ["2391e8da", "5d6fec55", "7156bdaf", "50132d93", "db392ad2", "1544e1c6", "656d7ea2", "246fec8f", "39cd6826", "4c690e13"],
    [T.t1]: ["4fea7002", "b76b7b3b", "0ac17db7", "4d97bfb9", "91f03f99", "f0a914e5", "fcc84306", "30e26382", "c08712dd", "d1f3aa81", "3cb2b1bc", "be4ffd89", "2a24571a", "7fc79548", "f6a9bc7d"],
  },
  expected: { [T.t0]: 10, [T.t1]: 15 },
  total: 25,
};

export default plan;
