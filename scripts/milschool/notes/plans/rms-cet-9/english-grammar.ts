/**
 * Reshape plan: RMS CET Class 9 "Grammar" (28 q). Every key re-solved and agreed. Two pages.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Voice and Speech",
  t1: "Words and Sentences",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-9",
  subject: "English",
  chapter: "Grammar",
  order: [T.t0, T.t1],
  byPrefix: {
    [T.t0]: ["05b26f24", "2ff7c5a6", "36566a1f", "5055e637", "53789bbf", "6c53372b", "6fd481bd", "762c4deb", "8148a415", "8e2db1f4", "9e3d6292", "b23e4a0f", "c39eeb54", "c947455a", "d3abb3e4", "d94d5fa9", "e85736fe"],
    [T.t1]: ["4dd2ec2a", "502c910a", "5f7f7aae", "64cd73ed", "6b34763d", "8247a884", "9510fa4f", "b17dfd16", "c57e46e3", "cd83f6af", "d17d1f52"],
  },
  expected: { [T.t0]: 17, [T.t1]: 11 },
  total: 28,
};

export default plan;
