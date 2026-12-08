/**
 * Reshape plan: RMS CET Class 6 "Percentage" (10 q, 2022-2025), for scripts/milschool/reshape.ts.
 * The model chapter of the RMS notes (2026-12-08).
 *
 * Every key re-solved and agreed. Cut by what a question asks: find a percent of a quantity or
 * write one quantity as a percent of another, then work back to the whole from a part or follow a
 * percentage change. No row carries a notice.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  of: "Percent of a Quantity",
  whole: "Finding the Whole and Percentage Change",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-6",
  subject: "Mathematics",
  chapter: "Percentage",
  order: [T.of, T.whole],
  byPrefix: {
    [T.of]: ["4b4eced6", "7c6e03b9", "b437051f", "67cad094", "ec4b8434", "b967b1fc"],
    [T.whole]: ["16cecd2f", "7ebec21c", "7e4c4048", "d00b4d4d"],
  },
  expected: { [T.of]: 6, [T.whole]: 4 },
  total: 10,
};

export default plan;
