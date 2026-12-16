/**
 * Reshape plan: AISSEE Class 6 "Volume" (10 q, 2020 and 2022-2026). Every key re-solved and agreed;
 * one page (volume of a cube and a cuboid, joining and cutting cubes, melting one solid into another).
 */
import type { ReshapePlan } from "../../../reshape";

const T = { cubes: "Cubes and Cuboids" } as const;

const plan: ReshapePlan = {
  exam: "aissee-6",
  subject: "Mathematics",
  chapter: "Volume",
  order: [T.cubes],
  byPrefix: {
    [T.cubes]: ["fe0b83ed", "7a36d216", "37475e5c", "5b3676ac", "a9c4cdfc", "f1ecec27", "0a659a4f", "5ae747c9", "363e3304", "a06e8211"],
  },
  expected: { [T.cubes]: 10 },
  total: 10,
};

export default plan;
