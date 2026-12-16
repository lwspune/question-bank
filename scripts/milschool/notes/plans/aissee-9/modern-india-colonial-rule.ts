/**
 * Reshape plan: AISSEE Class 9 "Modern India: Colonial Rule" (17 q, 2020-2026). Every key re-solved; one row
 * carries a notice (882f1835). Three pages: the Company takes over, the revolt of 1857, industry, education and art.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  company: "The Company Takes Over",
  revolt: "The Revolt of 1857",
  culture: "Industry, Education and Art",
} as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "Social Science",
  chapter: "Modern India: Colonial Rule",
  order: [T.company, T.revolt, T.culture],
  byPrefix: {
    [T.company]: ["39179318", "4f084feb", "6c544df4", "3a935e68", "552a2b81", "7ebfbc2b"],
    [T.revolt]: ["882f1835", "de7da12d", "8e23b5c6", "b1fe6902", "ceb7ed95", "8f4bca7e"],
    [T.culture]: ["f6a27dad", "3a9efa91", "53e5a1b3", "80b94613", "539e6219"],
  },
  expected: { [T.company]: 6, [T.revolt]: 6, [T.culture]: 5 },
  total: 17,
};

export default plan;
