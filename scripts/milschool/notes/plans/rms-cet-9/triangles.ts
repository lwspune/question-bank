/**
 * Reshape plan: RMS CET Class 9 "Triangles" (7 q). Every key re-solved and agreed; a01915c2's figure viewed (RO and TO bisect angles R and T). One page.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Triangles",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-9",
  subject: "Mathematics",
  chapter: "Triangles",
  order: [T.t0],
  byPrefix: {
    [T.t0]: ["57e34630", "dc1a9bd8", "9d9d9726", "519fb357", "a01915c2", "b9848cee", "e115a285"],
  },
  expected: { [T.t0]: 7 },
  total: 7,
};

export default plan;
