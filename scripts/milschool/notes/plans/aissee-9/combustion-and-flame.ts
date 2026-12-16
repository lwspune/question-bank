/**
 * Reshape plan: AISSEE Class 9 "Combustion and Flame" (7 q, 2020, 2022, 2024, 2025). Every key re-solved and agreed.
 * Not featured: 3eb29c41 (zones of a flame: notice on the row; the stored key C, (ii), (iii) and (iv), differs from the
 * published key, which includes "yellow flames are ideal for heating").
 * One page: combustion and ignition temperature, and the flame and fuels (calorific value).
 */
import type { ReshapePlan } from "../../../reshape";

const T = { burning: "Burning, Flames and Fuels" } as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "General Science",
  chapter: "Combustion and Flame",
  order: [T.burning],
  byPrefix: {
    [T.burning]: ["4b8004dc", "3eb29c41", "82847dc9", "c46ec127", "e62d5efd", "5d0768e3", "72c6b90c"],
  },
  expected: { [T.burning]: 7 },
  total: 7,
};

export default plan;
