/**
 * Reshape plan: AISSEE Class 9 "Calendar and Clock" (8 q, all six papers). Every key re-solved and
 * agreed. af376313 (2020) and c5ac45db (2022) are the same question printed in two papers. One page:
 * the day of a date, yesterday and tomorrow, and the angle between the hands.
 */
import type { ReshapePlan } from "../../../reshape";

const T = { days: "Days, Dates and Clock Angles" } as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "Intelligence",
  chapter: "Calendar and Clock",
  order: [T.days],
  byPrefix: {
    [T.days]: ["435d3c0d", "af376313", "47493170", "c5ac45db", "a1d6763c", "c5aaf430", "bc68af1c", "b3465d17"],
  },
  expected: { [T.days]: 8 },
  total: 8,
};

export default plan;
