/**
 * MHT-CET Chemistry Green Chemistry and Nanochemistry: each /notes concept -> the Learn skills a
 * question tagged with it needs. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { FORMULA_MASS } from "./basics";

const gc = learnChapter("green-chemistry-nanochemistry");
const SUSTAINABLE = gc("C01", "Sustainable development and green chemistry");
const PRINCIPLES = gc("C02", "Principles of green chemistry");
export const ATOM_ECONOMY = gc("C03", "Atom economy");
const NANOSCALE = gc("C04", "The nanoscale");
const MAKING_NANO = gc("C05", "Making and studying nanomaterials");
const NANO_USES = gc("C06", "Uses of nanomaterials");

export const GREEN_CHEMISTRY: ChapterMap = {
  bankChapter: "Green Chemistry and Nanochemistry",
  notes: "green-chemistry-and-nanochemistry",
  skills: {
    "cetgreen-principles": [PRINCIPLES],
    "cetgreen-atom-economy": [ATOM_ECONOMY, FORMULA_MASS],
    "cetgreen-solvents-and-natural-products": [PRINCIPLES, SUSTAINABLE],
    "cetgreen-nano-dimensions": [NANOSCALE, NANO_USES],
    "cetgreen-nano-synthesis-characterisation": [MAKING_NANO],
  },
  cross: [],
};
