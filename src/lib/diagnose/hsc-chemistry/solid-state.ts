/**
 * HSC Chemistry Solid State: each /notes concept -> the Learn skills a question tagged with it
 * needs, and the links down to the Class 11 basics. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap, type CrossLink } from "../pilot";
import { ELECTRON_CONFIG, GROUPS_13_15, INTERMOLECULAR, IONIC_BONDS, MOLAR_MASS } from "./basics";

const ss = learnChapter("solid-state");
const CRYSTALLINE = ss("C01", "Crystalline and amorphous solids");
const LATTICE = ss("C02", "Crystal lattice and unit cells");
const COUNTING = ss("C03", "Counting particles in a unit cell");
const CLOSE_PACKING = ss("C04", "Close packing and voids");
const VOID_FORMULA = ss("C05", "Formula from occupied voids");
const RADIUS_PE = ss("C06", "Radius and packing efficiency");
const DENSITY = ss("C07", "Density from the unit cell");
const DEFECTS = ss("C08", "Point defects in crystals");
const BANDS = ss("C09", "Conductors, semiconductors and insulators");
const MAGNETIC = ss("C10", "Magnetic properties of solids");

const SKILLS: ChapterMap["skills"] = {
  "hsccss-crystalline-amorphous": [CRYSTALLINE],
  "hsccss-four-classes": [CRYSTALLINE, IONIC_BONDS],
  "hsccss-molecular-solids": [CRYSTALLINE, INTERMOLECULAR],
  "hsccss-unit-cell": [LATTICE],
  "hsccss-iso-poly": [LATTICE],
  "hsccss-particles": [COUNTING],
  "hsccss-radius-edge": [RADIUS_PE],
  "hsccss-density": [DENSITY],
  "hsccss-counting": [COUNTING, DENSITY],
  "hsccss-stacking": [CLOSE_PACKING],
  "hsccss-coordination": [CLOSE_PACKING],
  "hsccss-voids": [CLOSE_PACKING],
  "hsccss-void-formula": [VOID_FORMULA],
  "hsccss-pe-derivation": [RADIUS_PE],
  "hsccss-pe-numeric": [RADIUS_PE],
  "hsccss-schottky-frenkel": [DEFECTS],
  "hsccss-impurity": [DEFECTS],
  "hsccss-nonstoichiometric": [DEFECTS],
  "hsccss-bands": [BANDS],
  "hsccss-doping": [BANDS, GROUPS_13_15],
  "hsccss-magnetic": [MAGNETIC],
};

/** skill <- needs: Class 11 bonding, forces and the mole -> the solid state. */
const CROSS: CrossLink[] = [
  { skill: CRYSTALLINE, needs: INTERMOLECULAR }, // what holds each class of crystal together
  { skill: DEFECTS, needs: IONIC_BONDS }, // Schottky and Frenkel defects are in ionic crystals
  { skill: DENSITY, needs: MOLAR_MASS }, // ρ = nM / a³N_A
  { skill: BANDS, needs: ELECTRON_CONFIG }, // valence electrons fill the bands
  { skill: MAGNETIC, needs: ELECTRON_CONFIG }, // unpaired electrons
];

export const SOLID_STATE: ChapterMap = {
  bankChapter: "Solid State",
  notes: "solid-state",
  skills: SKILLS,
  cross: CROSS,
};
