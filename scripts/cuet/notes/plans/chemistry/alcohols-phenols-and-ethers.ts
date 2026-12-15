import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Chemistry, Alcohols, Phenols and Ethers (19 q, 2023-2026), re-cut for /notes into three pages:
 * alcohols (classification, preparation, reactions), phenols (names, acidity, ring reactions), and
 * ethers. The ingestion filed alcohol and phenol rows together under "Alcohols and Phenols", so the
 * five alcohol rows move by id. Every key re-derived 2026-12-15: all 19 agree (e5d05386 is a
 * two-answer grace row).
 */
const plan: ReshapePlan = {
  subject: "Chemistry",
  chapter: "Alcohols, Phenols and Ethers",
  order: [
    "Alcohols: Classification, Preparation and Reactions",
    "Phenols: Names, Acidity and Ring Reactions",
    "Ethers: Preparation, Cleavage and Substitution",
  ],
  bySubtopic: {
    "Alcohols: Classification, Preparation and Reactions": ["Classification"],
    "Phenols: Names, Acidity and Ring Reactions": ["Alcohols and Phenols", "Nomenclature"],
    "Ethers: Preparation, Cleavage and Substitution": ["Ethers"],
  },
  byPrefix: {
    "Alcohols: Classification, Preparation and Reactions": ["744c989c", "d86402bd", "96da7246", "691d7e61", "3af66d4c"],
  },
  expected: {
    "Alcohols: Classification, Preparation and Reactions": 6,
    "Phenols: Names, Acidity and Ring Reactions": 5,
    "Ethers: Preparation, Cleavage and Substitution": 8,
  },
  total: 19,
};
export default plan;
