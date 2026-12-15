import type { ReshapePlan } from "../../../reshape";

/**
 * UCEED Analytical and Logical Reasoning, Logical Deduction (35 q), three /notes pages:
 * statements and syllogisms; arrangements and ordering; counting puzzles. Every key read against
 * its stem and solution 2026-12-16: all agree with IIT Bombay's key.
 */
const plan: ReshapePlan = {
  subject: "Analytical and Logical Reasoning",
  chapter: "Logical Deduction",
  order: ["Statements and Syllogisms", "Arrangements and Ordering", "Counting Puzzles"],
  bySubtopic: {
    "Statements and Syllogisms": [
      "Syllogisms",
      "Logical Deduction",
      "Logical fallacies",
      "Truth and lies",
      "Conditional rules",
      "Venn diagrams",
      "Odd one out",
      "Classification and hierarchy",
      "Letter codes",
      "Sequencing steps",
    ],
    "Arrangements and Ordering": [
      "Arrangements",
      "Arrangement puzzles",
      "Arrangements and grouping",
      "Logical deduction",
      "Assigning with rules",
      "Grid placement",
      "Tiling with shapes",
      "Ordering and ranking",
      "Ordering",
      "Ranking and comparison",
      "Directions",
    ],
    "Counting Puzzles": [
      "Tracing paths",
      "Counting arguments",
      "Ratio and proportion",
      "Data interpretation",
      "Worst case counting",
      "Number patterns",
    ],
  },
  expected: {
    "Statements and Syllogisms": 12,
    "Arrangements and Ordering": 15,
    "Counting Puzzles": 8,
  },
  total: 35,
};
export default plan;
