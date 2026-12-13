/**
 * MHT-CET Chemistry Solid State: each /notes concept -> the Learn skills a question tagged with it
 * needs. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap } from "../pilot";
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

export const SOLID_STATE: ChapterMap = {
  bankChapter: "Solid State",
  notes: "solid-state",
  skills: {
    "cetss-crystalline-vs-amorphous": [CRYSTALLINE],
    "cetss-classes-of-crystalline-solids": [CRYSTALLINE, IONIC_BONDS, INTERMOLECULAR],
    "cetss-crystal-systems-and-bravais-lattices": [LATTICE],
    "cetss-particles-per-cell-and-coordination": [COUNTING, CLOSE_PACKING],
    "cetss-edge-length-and-radius": [RADIUS_PE],
    "cetss-unit-cell-volume": [LATTICE, RADIUS_PE],
    "cetss-packing-efficiency-values": [RADIUS_PE],
    "cetss-occupied-and-void-volume": [RADIUS_PE, COUNTING],
    "cetss-counting-voids": [CLOSE_PACKING],
    "cetss-formula-from-void-occupancy": [VOID_FORMULA],
    "cetss-density-formula": [DENSITY, MOLAR_MASS],
    "cetss-molar-mass-from-density": [DENSITY, MOLAR_MASS],
    "cetss-cell-volume-from-density": [DENSITY],
    "cetss-identify-structure-from-n": [DENSITY, COUNTING],
    "cetss-counting-cells-and-atoms": [COUNTING, DENSITY, MOLAR_MASS],
    "cetss-point-defects": [DEFECTS],
    "cetss-semiconductors-and-dopants": [BANDS, GROUPS_13_15],
    "cetss-magnetic-properties": [MAGNETIC, ELECTRON_CONFIG],
  },
  cross: [],
};
