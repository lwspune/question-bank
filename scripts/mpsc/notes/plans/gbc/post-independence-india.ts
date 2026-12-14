/**
 * Reshape plan: MPSC Group B & C "Post-Independence India" (20 q). Every key re-solved: 18 agree.
 * 6dce112d has no key in the bank (the 1 May 1960 ceremony was inaugurated by Jawaharlal Nehru,
 * who is not an option), and 9a9f02fc dates Rajagopalachari's appointment to 5 March 1948 (he took
 * office on 21 June 1948); neither is featured. 66648625 ("Earn and Learn", Radhakrishnan
 * Commission per MPSC's key) is not taught as a fact.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Building the Republic, 1947 to 1960",
  t1: "Leaders, Parties and Governments",
  t2: "People's Movements, Science and Culture",
} as const;

const plan: ReshapePlan = {
  exam: "gbc",
  subject: "History",
  chapter: "Post-Independence India",
  order: [T.t0, T.t1, T.t2],
  byPrefix: {
    [T.t0]: ["bf1c9f76", "9a9f02fc", "8174a166", "f63c861e", "047df191", "66648625", "27aea5b2", "6dce112d", "74911f15"],
    [T.t1]: ["1219815e", "1aa5635f", "6c18cd86", "0635af70", "0dca6763"],
    [T.t2]: ["7f6b5eed", "82a443d6", "b3238695", "5da5e457", "992e2eb7", "415ccabb"],
  },
  expected: { [T.t0]: 9, [T.t1]: 5, [T.t2]: 6 },
  total: 20,
};

export default plan;
