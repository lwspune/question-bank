/**
 * Reshape plan: AISSEE Class 9 "Ancient and Medieval India" (13 q, 2021-2026). Every key re-solved and agreed.
 * Two pages: ancient India (dates, Harappan and Vedic times, Mauryas and Guptas), medieval India.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  ancient: "Ancient India",
  medieval: "Medieval India",
} as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "Social Science",
  chapter: "Ancient and Medieval India",
  order: [T.ancient, T.medieval],
  byPrefix: {
    [T.ancient]: ["bea5f307", "c538354a", "cbc0aff8", "c688bafa", "c67ffcb0", "834187cd", "964eb73e"],
    [T.medieval]: ["9dbe44b8", "50a3cbc9", "7c4102e6", "7635dc2e", "8f17a42e", "f42d7c4a"],
  },
  expected: { [T.ancient]: 7, [T.medieval]: 6 },
  total: 13,
};

export default plan;
