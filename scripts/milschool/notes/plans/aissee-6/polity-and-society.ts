/**
 * Reshape plan: AISSEE Class 6 "Polity and Society" (7 q, 2020, 2022-2026). Every key re-solved.
 * One page: national symbols and festivals, and the Constitution and government.
 */
import type { ReshapePlan } from "../../../reshape";

const T = { nation: "National Symbols and the Constitution" } as const;

const plan: ReshapePlan = {
  exam: "aissee-6",
  subject: "General Knowledge",
  chapter: "Polity and Society",
  order: [T.nation],
  byPrefix: {
    [T.nation]: ["c3e934bd", "c0d7be76", "384e054b", "f61ea1b7", "5dedd76e", "4096e331", "5e80b301"],
  },
  expected: { [T.nation]: 7 },
  total: 7,
};

export default plan;
