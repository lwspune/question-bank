import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Chemistry, Aldehydes, Ketones and Carboxylic Acids (25 q, 2023-2026), re-cut for /notes into
 * three pages: making aldehydes and ketones with their boiling points and nucleophilic addition;
 * their reductions, tests and alpha-carbon reactions; and carboxylic acids. The three
 * nucleophilic-addition rows move by id out of "Chemical Reactions of Aldehydes and Ketones".
 * Every key re-derived 2026-12-15: all 25 agree.
 */
const plan: ReshapePlan = {
  subject: "Chemistry",
  chapter: "Aldehydes, Ketones and Carboxylic Acids",
  order: [
    "Aldehydes and Ketones: Preparation, Boiling Points and Nucleophilic Addition",
    "Aldehydes and Ketones: Reductions, Tests and the Alpha Carbon",
    "Carboxylic Acids: Preparation, Acidity and Reactions",
  ],
  bySubtopic: {
    "Aldehydes and Ketones: Preparation, Boiling Points and Nucleophilic Addition": [
      "Preparation of Aldehydes and Ketones",
      "Physical Properties of Aldehydes and Ketones",
    ],
    "Aldehydes and Ketones: Reductions, Tests and the Alpha Carbon": ["Chemical Reactions of Aldehydes and Ketones"],
    "Carboxylic Acids: Preparation, Acidity and Reactions": [
      "Methods of Preparation of Carboxylic Acids",
      "Chemical Reactions of Carboxylic Acids",
    ],
  },
  byPrefix: {
    "Aldehydes and Ketones: Preparation, Boiling Points and Nucleophilic Addition": ["d61067a5", "4733a518", "4ce239d6"],
  },
  expected: {
    "Aldehydes and Ketones: Preparation, Boiling Points and Nucleophilic Addition": 7,
    "Aldehydes and Ketones: Reductions, Tests and the Alpha Carbon": 7,
    "Carboxylic Acids: Preparation, Acidity and Reactions": 11,
  },
  total: 25,
};
export default plan;
