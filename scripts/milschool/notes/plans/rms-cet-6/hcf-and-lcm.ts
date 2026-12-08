/**
 * Reshape plan: RMS CET Class 6 "HCF and LCM" (16 q). Every key re-solved and agreed. Never featured: 3c2626fc (HCF 45 cannot divide 175; notice + grace). dc60f1fa says Ajay once for Amit (harmless).
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Finding the HCF",
  t1: "Finding the LCM",
  t2: "HCF, LCM and the Product of Two Numbers",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-6",
  subject: "Mathematics",
  chapter: "HCF and LCM",
  order: [T.t0, T.t1, T.t2],
  byPrefix: {
    [T.t0]: ["552c8beb", "76785003", "bbfae78b", "b86994bb"],
    [T.t1]: ["46f2bac7", "68eef27a", "db4fa2a7", "7bcfd98b", "c69a797b", "dc60f1fa", "f8fa07f7", "4657e7dc"],
    [T.t2]: ["53617eb9", "c66b6136", "c9784906", "3c2626fc"],
  },
  expected: { [T.t0]: 4, [T.t1]: 8, [T.t2]: 4 },
  total: 16,
};

export default plan;
