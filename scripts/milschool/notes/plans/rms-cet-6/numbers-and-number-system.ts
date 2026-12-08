/**
 * Reshape plan: RMS CET Class 6 "Numbers and Number System" (55 q). Reshape plan: RMS CET Class 6 "Numbers and Number System" (55 q). Every key re-solved and agreed. 02fe859c carries a notice ('last' printed for 'least'); never featured, nor 45d07c30 (a word missing) or bad2838e (loosely worded). Place value, whole numbers and integers, primes and divisibility, then Roman numerals and patterns.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Place Value and Forming Numbers",
  t1: "Whole Numbers and Integers",
  t2: "Factors, Primes and Divisibility",
  t3: "Roman Numerals and Number Patterns",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-6",
  subject: "Mathematics",
  chapter: "Numbers and Number System",
  order: [T.t0, T.t1, T.t2, T.t3],
  byPrefix: {
    [T.t0]: ["e3354067", "7b19c230", "9f02616f", "b38e7a3c", "66d335fe", "a82a16c6", "f218c459", "a764e4cb", "44bc3fa4", "3ebbc52b", "4471c92e", "fe154f82", "c75da401", "bad2838e", "beebd64a", "9ec1f544"],
    [T.t1]: ["d9b79781", "6233b25c", "42c1b8dd", "a944109f", "e2c98465", "befddcfd", "b3b8707c", "30bbf32e", "e077a283", "2fba92d9", "b86415e6", "f8657b3d"],
    [T.t2]: ["5667f065", "6a02dd9f", "6e62152d", "f9c33e0b", "5921172d", "98bfbb39", "b6fd097c", "cf1d0875", "aa592081", "98a61ba3", "c7c2e620", "45d07c30", "7e3c2435", "fe128e81", "43211e45", "4d02d3c9", "02fe859c"],
    [T.t3]: ["8f355789", "912d835b", "65233389", "5b6ee8db", "6ab7fcb7", "f48c1440", "691fbf46", "861ae4fc", "7454e2c7", "2f0578e8"],
  },
  expected: { [T.t0]: 16, [T.t1]: 12, [T.t2]: 17, [T.t3]: 10 },
  total: 55,
};

export default plan;
