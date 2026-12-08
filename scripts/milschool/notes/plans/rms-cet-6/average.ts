/**
 * Reshape plan: RMS CET Class 6 "Average" (6 q, 2022-2025). Every key re-solved and agreed; one
 * page (finding an average, and working back from it to a total or a missing number).
 */
import type { ReshapePlan } from "../../../reshape";

const T = { total: "Average and Total" } as const;

const plan: ReshapePlan = {
  exam: "rms-cet-6",
  subject: "Mathematics",
  chapter: "Average",
  order: [T.total],
  byPrefix: { [T.total]: ["e6f7e934", "b6328f91", "d0618c42", "3b429434", "131cf37b", "b3382f6d"] },
  expected: { [T.total]: 6 },
  total: 6,
};

export default plan;
