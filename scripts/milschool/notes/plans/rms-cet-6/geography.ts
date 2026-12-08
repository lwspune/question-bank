/**
 * Reshape plan: RMS CET Class 6 "Geography" (33 q). Every key re-solved and agreed. d1638ebf (largest river) carries a notice and is not featured. Three pages: land, states and places, the world and maps.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Mountains, Rivers, Soils and Forests",
  t1: "States, Cities and Places",
  t2: "The World and Maps",
} as const;

const plan: ReshapePlan = {
  exam: "rms-cet-6",
  subject: "General Knowledge",
  chapter: "Geography",
  order: [T.t0, T.t1, T.t2],
  byPrefix: {
    [T.t0]: ["7d680ece", "43556b2b", "df21ce47", "3e4cac8c", "8bd9c925", "f8e13251", "bd3428e0", "df4f1494", "9eb9d208"],
    [T.t1]: ["8699a196", "1bd8e81e", "d7c0fca7", "7ce9d2fd", "6ecfeafc", "4640f8a2", "4b766be1", "dbf8dcc8", "dda18fc3", "de53e6fe", "42e60ef3", "629b4f7e", "84eec21c", "a930bc12", "e2871799", "a6505ba8"],
    [T.t2]: ["6afeca5a", "89c69e72", "81c4486b", "a7f39953", "d1638ebf", "b521bb1c", "e3a138c6", "a84f2988"],
  },
  expected: { [T.t0]: 9, [T.t1]: 16, [T.t2]: 8 },
  total: 33,
};

export default plan;
