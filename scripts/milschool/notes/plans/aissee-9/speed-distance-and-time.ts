/**
 * Reshape plan: AISSEE Class 9 "Speed, Distance and Time" (6 q, 2020, 2022, 2024 and 2025). Every key
 * re-solved and agreed. One page: speed, distance and time, average speed over a two-way trip, and trains
 * crossing a platform or each other.
 */
import type { ReshapePlan } from "../../../reshape";

const T = { speed: "Speed and Relative Speed" } as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "Mathematics",
  chapter: "Speed, Distance and Time",
  order: [T.speed],
  byPrefix: {
    [T.speed]: ["3deaf719", "f8a15400", "734fdf1a", "f1554f99", "5de85343", "7cfcce4b"],
  },
  expected: { [T.speed]: 6 },
  total: 6,
};

export default plan;
