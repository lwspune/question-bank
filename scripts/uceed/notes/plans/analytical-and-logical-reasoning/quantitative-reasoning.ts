import type { ReshapePlan } from "../../../reshape";

/**
 * UCEED Analytical and Logical Reasoning, Quantitative Reasoning (91 q), five /notes pages:
 * polygons and pieces; circles and curved areas; volume and capacity; ratio, speed and time;
 * numbers, charts and chance. "Area and geometry" splits by id into the first two pages, and the
 * clock and age rows filed under "Number patterns" move to the ratio page. Every key read against
 * its stem and solution 2026-12-16: all agree with IIT Bombay's key (5 grace rows and one dropped
 * row keep their notices and are never featured).
 */
const plan: ReshapePlan = {
  subject: "Analytical and Logical Reasoning",
  chapter: "Quantitative Reasoning",
  order: [
    "Polygons, Lengths and Pieces",
    "Circles and Curved Areas",
    "Volume and Capacity",
    "Ratio, Speed and Time",
    "Numbers, Charts and Chance",
  ],
  bySubtopic: {
    "Polygons, Lengths and Pieces": ["Area and geometry", "Tiling with shapes", "Assembling pieces"],
    "Volume and Capacity": ["Volume and capacity", "Measuring with containers"],
    "Ratio, Speed and Time": [
      "Ratio and proportion",
      "Clocks",
      "Relative speed",
      "Time and fractions",
      "Ages and dates",
      "Motion and animation",
    ],
    "Numbers, Charts and Chance": [
      "Number patterns",
      "Probability",
      "Probability and counting",
      "Reading charts",
      "Reading graphs",
      "Digit sums",
      "Maximising a calculation",
      "Optimisation puzzles",
    ],
  },
  byPrefix: {
    "Circles and Curved Areas": [
      "27bae01c",
      "85cc6522",
      "1103da4e",
      "7f3c9360",
      "a99f6380",
      "ef5bb2f4",
      "1d10421e",
      "2316188d",
      "5df367da",
      "b96991d0",
      "dc5b2c7d",
      "165dbaaa",
      "fbda4844",
      "6e2309a7",
      "63e9379b",
      "1067a270",
    ],
    "Ratio, Speed and Time": ["e81aeaa7", "77750a63", "8e60ff60"],
  },
  expected: {
    "Polygons, Lengths and Pieces": 18,
    "Circles and Curved Areas": 16,
    "Volume and Capacity": 14,
    "Ratio, Speed and Time": 25,
    "Numbers, Charts and Chance": 18,
  },
  total: 91,
};
export default plan;
