/**
 * HSC Chemistry Green Chemistry and Nanochemistry: each /notes concept -> the Learn skills a
 * question tagged with it needs, and the links down to the Class 11 basics. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap, type CrossLink } from "../pilot";
import { CALCULATIONS, COLLOIDS, MOLAR_MASS } from "./basics";

const gn = learnChapter("green-chemistry-nanochemistry");
const SUSTAINABLE = gn("C01", "Sustainable development and green chemistry");
const PRINCIPLES = gn("C02", "Principles of green chemistry");
const ATOM_ECONOMY = gn("C03", "Atom economy");
const NANOSCALE = gn("C04", "The nanoscale");
const MAKING = gn("C05", "Making and studying nanomaterials");
const USES = gn("C06", "Uses of nanomaterials");

const SKILLS: ChapterMap["skills"] = {
  "hsccgn-green-chemistry": [SUSTAINABLE],
  "hsccgn-sustainable": [SUSTAINABLE],
  "hsccgn-principles": [PRINCIPLES],
  "hsccgn-atom-economy": [ATOM_ECONOMY],
  "hsccgn-illustrations": [PRINCIPLES],
  "hsccgn-role": [SUSTAINABLE],
  "hsccgn-scale": [NANOSCALE],
  "hsccgn-definitions": [NANOSCALE],
  "hsccgn-dimensions": [NANOSCALE],
  "hsccgn-surface-area": [NANOSCALE],
  "hsccgn-sol-gel": [MAKING],
  "hsccgn-characterisation": [MAKING],
  "hsccgn-water-lotus": [USES],
  "hsccgn-everyday": [USES],
  "hsccgn-pros-cons": [USES],
};

/** skill <- needs: Class 11 mole calculations and colloids -> green chemistry and nanochemistry. */
const CROSS: CrossLink[] = [
  { skill: ATOM_ECONOMY, needs: MOLAR_MASS }, // mass of desired product / mass of reactants
  { skill: ATOM_ECONOMY, needs: CALCULATIONS }, // read from the balanced equation
  { skill: MAKING, needs: COLLOIDS }, // the sol-gel process
];

export const GREEN_CHEMISTRY_NANOCHEMISTRY: ChapterMap = {
  bankChapter: "Green Chemistry and Nanochemistry",
  notes: "green-chemistry-and-nanochemistry",
  skills: SKILLS,
  cross: CROSS,
};
