/**
 * Reshape plan: AISSEE Class 9 "Direction Sense" (7 q, 2020, 2021, 2022, 2024, 2026). Every key
 * re-solved and agreed. 69f253fc's "rotated by 10 degrees" plays no part in the working (the hands keep
 * their quarter-turn gap); the key stands. One page: walks and where you end up, left and right turns,
 * and directions read off a clock face.
 */
import type { ReshapePlan } from "../../../reshape";

const T = { paths: "Directions, Turns and Distances" } as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "Intelligence",
  chapter: "Direction Sense",
  order: [T.paths],
  byPrefix: {
    [T.paths]: ["07bbf738", "69f253fc", "d91f436c", "ff4a1b9f", "843eda03", "9b82a314", "f00383d6"],
  },
  expected: { [T.paths]: 7 },
  total: 7,
};

export default plan;
