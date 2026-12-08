/**
 * Reshape plan: RMS CET Class 6 "Current Affairs" (23 q). Every key re-solved and agreed; no notices. Three pages: sports and awards, India's schemes and posts, world leaders and events.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Sports and Awards",
  t1: "India: Schemes, Posts and News",
  t2: "World: Leaders and Events",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-6",
  subject: "General Knowledge",
  chapter: "Current Affairs",
  order: [T.t0, T.t1, T.t2],
  byPrefix: {
    [T.t0]: ["bf404d01", "f3bbcd36", "473edf05", "3c23c72b", "3bdf9862", "802e2328", "8ddbb6c6"],
    [T.t1]: ["b2bebe44", "56138582", "829a31c6", "e67fbf4a", "eb010da3", "803ef2c9", "836cdb5d"],
    [T.t2]: ["451632c5", "5709e36d", "fde8bdea", "73490f16", "ab8f88b3", "7de75b6c", "b676fa91", "f66ba8cf", "d201ab23"],
  },
  expected: { [T.t0]: 7, [T.t1]: 7, [T.t2]: 9 },
  total: 23,
};

export default plan;
