/**
 * Reshape plan: SSC CHSL Tier I General Awareness Polity "Government Structure — Parliament,
 * Judiciary and Constitutional Bodies" (25 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 25 rows and solutions (2026-12-22) and checked every key. The move filed them under
 * eight small subtopics. CHSL has a fraction of CGL's rows, so this cut is two pages: the Union
 * executive and Parliament first (9 rows: the President and Vice-President, ministers and a
 * Governor, sessions, Money Bills and a committee), then courts, commissions and new laws
 * (16 rows: High Court Articles, judgments and judges, the Election Commission and statutory
 * bodies, and the new criminal laws with other Acts), all read with one recall method.
 * No row is flawed as printed and no key is disputed.
 */
import type { ReshapePlan } from "../reshape";

const T = {
  executive: "Executive and Parliament",
  courts: "Courts, Commissions and New Laws",
} as const;

const plan: ReshapePlan = {
  lane: "chsl",
  subject: "Polity",
  chapter: "Government Structure — Parliament, Judiciary and Constitutional Bodies",
  order: [T.executive, T.courts],
  byPrefix: {
    [T.executive]: [
      "38158097", "ca28852d", "f6d9771c",
      "64365d7b", "20a165f3",
      "0b6445b0", "eff4643d", "f84760b7", "035ee815",
    ],
    [T.courts]: [
      "86b9481c", "92d2be6b",
      "32ef012b", "89f23c31", "d29d15ff", "02e5ff94",
      "60692728", "9d055bf8", "6652ee7c", "a0d522c2", "ea5d0fc9",
      "b4795b09", "e91feb59", "f0ec398f", "5149bee5", "c1e9d33a",
    ],
  },
  expected: {
    [T.executive]: 9,
    [T.courts]: 16,
  },
  total: 25,
};

export default plan;
