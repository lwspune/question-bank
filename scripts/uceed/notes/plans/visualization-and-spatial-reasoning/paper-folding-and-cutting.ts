import type { ReshapePlan } from "../../../reshape";

/**
 * UCEED Visualization and Spatial Reasoning, Paper Folding and Cutting (46 q), three /notes pages:
 * nets and developments; folding and cutting sheets; everyday folds and transparent sheets.
 * "Cutting and folding" held all three kinds, so the nets and everyday folds move by id. Every key
 * read against its stem and solution 2026-12-16: all agree with IIT Bombay's key (3 grace rows keep
 * their notices and are never featured).
 */
const plan: ReshapePlan = {
  subject: "Visualization and Spatial Reasoning",
  chapter: "Paper Folding and Cutting",
  order: ["Nets and Developments", "Folding and Cutting Sheets", "Everyday Folds and Transparent Sheets"],
  bySubtopic: {
    "Nets and Developments": ["Nets of solids", "Cube nets", "Unrolling surfaces"],
    "Folding and Cutting Sheets": ["Cutting and folding"],
    "Everyday Folds and Transparent Sheets": ["Folding transparent sheets", "Folding letters"],
  },
  byPrefix: {
    "Nets and Developments": [
      "ec08bf36",
      "cc49f5a0",
      "d92ac94a",
      "6b28c65b",
      "b195775f",
      "a609a780",
      "df5180d2",
      "fb74ea75",
      "103c6034",
      "5766dc87",
      "f25a30c6",
      "3378fd4d",
      "cffbef97",
      "81ce6ba1",
      "8259ff73",
      "497bf4ed",
      "ed02e935",
    ],
    "Everyday Folds and Transparent Sheets": [
      "6b0873c6",
      "cbd79170",
      "20c17d15",
      "53a3ac3a",
      "e0766134",
      "81d1313d",
      "1b77eadf",
      "c44b146f",
    ],
  },
  expected: {
    "Nets and Developments": 20,
    "Folding and Cutting Sheets": 14,
    "Everyday Folds and Transparent Sheets": 12,
  },
  total: 46,
};
export default plan;
