/**
 * Reshape plan: AISSEE Class 9 "Force and Pressure" (8 q, 2020, 2021, 2022, 2024, 2025). Every key re-solved and agreed.
 * Not featured: 78aa72f6 (normal atmospheric pressure: notice on the row, 101325 Pa and 76 cm of mercury are both right).
 * One page: kinds of force and net force, pressure as force over area, and air and liquid pressure.
 */
import type { ReshapePlan } from "../../../reshape";

const T = { pressure: "Forces, Pressure and Air" } as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "General Science",
  chapter: "Force and Pressure",
  order: [T.pressure],
  byPrefix: {
    [T.pressure]: ["4a523792", "c5878726", "78aa72f6", "6868ea25", "91546995", "a76ce5eb", "acb875ed", "4207b2ec"],
  },
  expected: { [T.pressure]: 8 },
  total: 8,
};

export default plan;
