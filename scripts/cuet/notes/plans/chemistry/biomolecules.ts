import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Chemistry, Biomolecules (16 q, 2023-2026), re-cut for /notes into three pages:
 * carbohydrates; amino acids, peptides and proteins; and enzymes, vitamins and hormones. The cut
 * follows the ingestion's subtopics, renamed. Every key re-derived 2026-12-15: all 16 agree.
 */
const plan: ReshapePlan = {
  subject: "Chemistry",
  chapter: "Biomolecules",
  order: [
    "Carbohydrates: Glucose, Fructose and Starch",
    "Amino Acids, Peptides and Proteins",
    "Enzymes, Vitamins and Hormones",
  ],
  bySubtopic: {
    "Carbohydrates: Glucose, Fructose and Starch": ["Carbohydrates"],
    "Amino Acids, Peptides and Proteins": ["Proteins"],
    "Enzymes, Vitamins and Hormones": ["Enzymes", "Hormones"],
  },
  expected: {
    "Carbohydrates: Glucose, Fructose and Starch": 5,
    "Amino Acids, Peptides and Proteins": 8,
    "Enzymes, Vitamins and Hormones": 3,
  },
  total: 16,
};
export default plan;
