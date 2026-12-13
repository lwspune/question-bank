/**
 * MHT-CET Chemistry Redox Reactions: each /notes concept -> the Learn skills a question tagged with it
 * needs. Shape: ../pilot.ts. Acidic and basic oxides are taught in the Modern Periodic Table.
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { BALANCING_HALF, BALANCING_ON, ELECTRODE_POTENTIALS_11, LEWIS, OXIDATION_NUMBERS, OXIDATION_REDUCTION } from "./basics";
import { METALLIC_OXIDES } from "./periodic-table";

const redox = learnChapter("redox-reactions");
const IDENTIFYING = redox("C04", "Identifying redox reactions");

export const REDOX_REACTIONS: ChapterMap = {
  bankChapter: "Redox Reactions",
  notes: "redox-reactions",
  skills: {
    "cetrdx-on-rules": [OXIDATION_NUMBERS],
    "cetrdx-on-structure": [OXIDATION_NUMBERS, LEWIS],
    "cetrdx-on-change": [OXIDATION_NUMBERS, IDENTIFYING],
    "cetrdx-identify-redox": [IDENTIFYING],
    "cetrdx-electrons-balancing": [BALANCING_ON, BALANCING_HALF],
    "cetrdx-agents": [OXIDATION_REDUCTION, ELECTRODE_POTENTIALS_11],
    "cetrdx-oxides": [METALLIC_OXIDES],
  },
  cross: [],
};
