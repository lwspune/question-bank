/**
 * Reshape plan: AISSEE Class 9 "Electricity and Magnetism" (12 q, 2020, 2021, 2022, 2024, 2025, 2026). Every key re-solved and agreed.
 * Not featured: 45bd567f (conditions for good electroplating: notice on the row, no single option fully right).
 * One page: current through solutions, electroplating, and cells, LEDs and magnets.
 */
import type { ReshapePlan } from "../../../reshape";

const T = { current: "Current, Cells and Magnets" } as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "General Science",
  chapter: "Electricity and Magnetism",
  order: [T.current],
  byPrefix: {
    [T.current]: ["9a0b6acd", "f331e194", "45bd567f", "781a3433", "dcdef0f4", "e0996e22", "1607ef2e", "497e1ace", "7b4a4821", "f8e20fa4", "3cb67641", "7e7fb32c"],
  },
  expected: { [T.current]: 12 },
  total: 12,
};

export default plan;
