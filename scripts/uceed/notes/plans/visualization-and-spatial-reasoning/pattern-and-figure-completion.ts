import type { ReshapePlan } from "../../../reshape";

/**
 * UCEED Visualization and Spatial Reasoning, Pattern and Figure Completion (45 q), four /notes pages:
 * figure series; grid and row rules; completing patterns; tiles and repeating units.
 * "Figure series" and "Transforming a pattern" each held two kinds (a sequence vs a rule across a
 * grid; a step-by-step change vs a repeating unit), so those rows move by id. Every key read against
 * its stem and solution 2026-12-16: all agree with IIT Bombay's key (2 grace rows keep their notices
 * and are never featured).
 */
const plan: ReshapePlan = {
  subject: "Visualization and Spatial Reasoning",
  chapter: "Pattern and Figure Completion",
  order: ["Figure Series", "Grid and Row Rules", "Completing Patterns", "Tiles and Repeating Units"],
  bySubtopic: {
    "Figure Series": ["Figure series", "Motion and animation"],
    "Grid and Row Rules": ["Combining grids", "Overlapping shapes"],
    "Completing Patterns": ["Completing a shape", "Matching a part to the whole", "Rotational symmetry"],
    "Tiles and Repeating Units": ["Transforming a pattern", "Tiling with shapes"],
  },
  byPrefix: {
    "Figure Series": ["7352b98c"],
    "Grid and Row Rules": [
      "5e9e7fe5",
      "bd7b780a",
      "b9841098",
      "15654a64",
      "9ea60eae",
      "3d2510a0",
      "6c3ea785",
      "aa08d15a",
      "d2010757",
      "ae1bd9b2",
    ],
    "Tiles and Repeating Units": ["1c91ebb8"],
  },
  expected: {
    "Figure Series": 14,
    "Grid and Row Rules": 12,
    "Completing Patterns": 9,
    "Tiles and Repeating Units": 10,
  },
  total: 45,
};
export default plan;
