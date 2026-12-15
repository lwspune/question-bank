import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Chemistry, Amines (14 q, 2023-2026), re-cut for /notes into two pages: structure,
 * preparation and basicity; then the reactions of amines and diazonium salts. The three basicity
 * rows move by id out of "Chemical Reactions of Amines". Every key re-derived 2026-12-15: all 14
 * agree (81cb8233 prints H3PO4 for H3PO2, which does not change the answer).
 */
const plan: ReshapePlan = {
  subject: "Chemistry",
  chapter: "Amines",
  order: ["Amines: Structure, Preparation and Basicity", "Reactions of Amines and Diazonium Salts"],
  bySubtopic: {
    "Amines: Structure, Preparation and Basicity": ["Classification", "Preparation of Amines"],
    "Reactions of Amines and Diazonium Salts": [
      "Chemical Reactions of Amines",
      "Chemical Reactions of Diazonium Salts",
      "Importance of Diazonium Salts in Synthesis of Aromatic Compounds",
    ],
  },
  byPrefix: {
    "Amines: Structure, Preparation and Basicity": ["9f202112", "38b35c4e", "fdd810fe"],
  },
  expected: { "Amines: Structure, Preparation and Basicity": 6, "Reactions of Amines and Diazonium Salts": 8 },
  total: 14,
};
export default plan;
