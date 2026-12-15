import type { ReshapePlan } from "../../../reshape";

/**
 * UCEED Visualization and Spatial Reasoning, Puzzles and Assembly (56 q), four /notes pages:
 * assembling flat pieces; numbers and pictures from pieces; assembling solids; tiling and packing.
 * "Assembling pieces" held flat jigsaws, digit puzzles and solid blocks, so the digit puzzles and
 * solids move by id. Every key read against its stem and solution 2026-12-16: all agree with IIT
 * Bombay's key (2 grace rows and 1 cancelled row keep their notices and are never featured).
 */
const plan: ReshapePlan = {
  subject: "Visualization and Spatial Reasoning",
  chapter: "Puzzles and Assembly",
  order: ["Assembling Flat Pieces", "Numbers and Pictures from Pieces", "Assembling Solids", "Tiling and Packing"],
  bySubtopic: {
    "Assembling Flat Pieces": ["Assembling pieces", "Matching a part to the whole", "Completing a shape", "Matching pairs"],
    "Numbers and Pictures from Pieces": ["Letters in a composition"],
    "Assembling Solids": ["Packing spheres", "Sequencing frames"],
    "Tiling and Packing": ["Tiling with shapes"],
  },
  byPrefix: {
    "Numbers and Pictures from Pieces": ["6dff608b", "19ea0a7c", "87748b73", "c95ccbe0", "6e67a079", "e712aca3"],
    "Assembling Solids": ["0e74ef97", "fbe68a35", "abbd3c78", "f475a108", "9f35ef40", "0e78fb41", "ff76305f", "8f669f6a"],
    "Tiling and Packing": ["e1ea1b0c"],
  },
  expected: {
    "Assembling Flat Pieces": 23,
    "Numbers and Pictures from Pieces": 7,
    "Assembling Solids": 10,
    "Tiling and Packing": 16,
  },
  total: 56,
};
export default plan;
