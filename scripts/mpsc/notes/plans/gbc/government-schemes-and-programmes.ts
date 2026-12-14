/**
 * Reshape plan: MPSC Group B & C Prelims "Government Schemes and Programmes" (24 q). Every key re-solved.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/ggs.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Inclusion, Welfare and Mission Schemes",
  t1: "Employment, Rural and Farm Schemes",
} as const;

const plan: ReshapePlan = {
  exam: "gbc",
  subject: "Economics",
  chapter: "Government Schemes and Programmes",
  order: [T.t0, T.t1],
  byPrefix: {
    [T.t0]: ["7e2b9592", "e063d5a5", "45cf5200", "5e49f950", "709a4fec", "9e7b2d0c", "a06bb1e7", "1a9ddd9c", "5b49223d", "a3b2fbd4", "ec8781fe", "8896d661", "885166c3", "500361b4"],
    [T.t1]: ["fa40f4f4", "1db34f1b", "2d587c3b", "f1ba5b5b", "931c3988", "c82d7ea0", "d8572dd6", "b74ff086", "c0e346af", "ada1380f"],
  },
  expected: { [T.t0]: 14, [T.t1]: 10 },
  total: 24,
};

export default plan;
