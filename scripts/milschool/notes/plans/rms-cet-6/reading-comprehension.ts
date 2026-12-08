/**
 * Reshape plan: RMS CET Class 6 "Reading Comprehension" (25 q). Every key re-solved and agreed; no notices. One page: stated facts, inference, word meaning.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Reading a Passage",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-6",
  subject: "English",
  chapter: "Reading Comprehension",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["5d0f7d23", "fc8d1925", "dae76622", "6131f93b", "55ea456f", "a8b2e0dd", "e015d092", "82bf0237", "cdd21b53", "664c3e5e", "2bba3beb", "8856ce50", "bb6d24c9", "77c4b123", "bde735ee", "9f02f005", "e526a94a", "f3c02ffb", "f4c468ca", "db3dac64", "d6ea7004", "5fd152d7", "61cb89d5", "cd2b37e1", "43c52ef2"],
  },
  expected: { [T.t0]: 25 },
  total: 25,
};

export default plan;
