/**
 * Reshape plan: RMS CET Class 6 "Measurement and Units" (22 q). Every key re-solved and agreed; no notices. Not featured: 581c572f (its options write 5 h 35 min as 5.35 hrs). Units, money, then time and temperature.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Units of Length, Weight and Capacity",
  t1: "Money",
  t2: "Time, Clocks and Temperature",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-6",
  subject: "Mathematics",
  chapter: "Measurement and Units",
  order: [T.t0, T.t1, T.t2],
  byPrefix: {
    [T.t0]: ["975f8996", "b0ddc203", "39e7a3a5", "a578beea", "f428a5f4", "3ab5df3c", "40d4c4c2", "6e9eedfb", "98395bea", "a98073bb", "a9a043d1"],
    [T.t1]: ["4ca2ee46", "7e633b7d", "82ca17e9", "4150e248", "5d496f66", "aee18cf4"],
    [T.t2]: ["581c572f", "090672b2", "8a3948af", "7e6911ee", "06ebe070"],
  },
  expected: { [T.t0]: 11, [T.t1]: 6, [T.t2]: 5 },
  total: 22,
};

export default plan;
