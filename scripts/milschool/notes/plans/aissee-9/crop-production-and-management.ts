/**
 * Reshape plan: AISSEE Class 9 "Crop Production and Management" (7 q, 2021, 2022, 2024, 2025). Every key re-solved and agreed.
 * Solution slip (key stands): cb92976b says "pea (gram)"; pea and gram are different rabi crops.
 * One page: kharif and rabi crops, and the farming practices (sowing, manure, crop rotation).
 */
import type { ReshapePlan } from "../../../reshape";

const T = { crops: "Crops and Farming Practices" } as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "General Science",
  chapter: "Crop Production and Management",
  order: [T.crops],
  byPrefix: {
    [T.crops]: ["c53fc21d", "296a54f8", "3a93fce2", "65b832f2", "cb92976b", "3f0918df", "8ea15a1b"],
  },
  expected: { [T.crops]: 7 },
  total: 7,
};

export default plan;
