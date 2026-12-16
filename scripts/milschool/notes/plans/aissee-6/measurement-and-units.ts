/**
 * Reshape plan: AISSEE Class 6 "Measurement and Units" (25 q, 2020 and 2022-2026). Three pages:
 * length, mass and capacity; time and money; temperature (which uses fractions and decimals).
 * e186e0bd (37°C in Fahrenheit) has no correct option as printed; placed, never featured.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  units: "Length, Mass and Capacity",
  timemoney: "Time and Money",
  temperature: "Temperature",
} as const;

const plan: ReshapePlan = {
  exam: "aissee-6",
  subject: "Mathematics",
  chapter: "Measurement and Units",
  order: [T.units, T.timemoney, T.temperature],
  byPrefix: {
    [T.units]: ["56c1922a", "35ba0fd2", "6787e35c", "8690daac", "408b280a", "8063ad81", "c95e42bc", "7033ee75", "d66fd7b9"],
    [T.timemoney]: ["9b403ad9", "8c950e37", "94c6bebd", "cc7b9ee1", "cb8e1b0c", "3f86766d", "ed695779", "e3d85a74", "37eb224d"],
    [T.temperature]: ["ab509599", "e186e0bd", "97a9d6ce", "e721beec", "ec14cdd9", "44cf1bb8", "4d3b313f"],
  },
  expected: { [T.units]: 9, [T.timemoney]: 9, [T.temperature]: 7 },
  total: 25,
};

export default plan;
