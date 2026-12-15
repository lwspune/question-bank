import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Mathematics, Probability (20 q, 2023-2026), re-cut for /notes into two pages: conditional
 * probability, independence and Bayes' theorem; and random variables with their mean and
 * variance. Every key re-derived 2026-12-16: all 20 agree. 2025 Q13 (find a, then a probability
 * from a distribution table) moves to the random variables page.
 */
const plan: ReshapePlan = {
  subject: "Mathematics",
  chapter: "Probability",
  order: ["Conditional Probability, Independence and Bayes' Theorem", "Random Variables, Mean and Variance"],
  bySubtopic: {
    "Conditional Probability, Independence and Bayes' Theorem": [
      "Classical Probability",
      "Conditional Probability",
      "Independent Events",
      "Bayes' Theorem",
    ],
    "Random Variables, Mean and Variance": ["Random Variables and Probability Distributions"],
  },
  byPrefix: {
    "Random Variables, Mean and Variance": ["7a9303ff"],
  },
  expected: {
    "Conditional Probability, Independence and Bayes' Theorem": 13,
    "Random Variables, Mean and Variance": 7,
  },
  total: 20,
};
export default plan;
