/**
 * Reshape plan: AISSEE Class 9 "Friction" (5 q, 2022, 2024, 2025, 2026). Every key re-solved and agreed.
 * Not featured: c7b1d097 (order of static, sliding and rolling friction: notice on the row, two options accepted).
 * One page: what friction depends on and fluid friction, and static, sliding and rolling friction.
 */
import type { ReshapePlan } from "../../../reshape";

const T = { kinds: "Friction and Its Kinds" } as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "General Science",
  chapter: "Friction",
  order: [T.kinds],
  byPrefix: {
    [T.kinds]: ["42bc6f25", "82d73bc3", "c0761328", "6e172de7", "c7b1d097"],
  },
  expected: { [T.kinds]: 5 },
  total: 5,
};

export default plan;
