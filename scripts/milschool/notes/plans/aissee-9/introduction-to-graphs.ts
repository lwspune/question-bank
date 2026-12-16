/**
 * Reshape plan: AISSEE Class 9 "Introduction to Graphs" (7 q, 2020-2022, 2024 and 2025). Every key
 * re-solved and agreed, the figure row against its figure. One page: coordinates and the axes, distance and
 * area on the grid, and reading a line graph.
 */
import type { ReshapePlan } from "../../../reshape";

const T = { coordinates: "Coordinates and Graphs" } as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "Mathematics",
  chapter: "Introduction to Graphs",
  order: [T.coordinates],
  byPrefix: {
    [T.coordinates]: ["a7d75be3", "ff479951", "a5ba611f", "fda48d08", "a29c7a31", "903d969c", "3f8fff7e"],
  },
  expected: { [T.coordinates]: 7 },
  total: 7,
};

export default plan;
