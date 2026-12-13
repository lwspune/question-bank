/**
 * MHT-CET Physics Mechanical Properties of Solids: each /notes concept -> the Learn skills a
 * question tagged with it needs. Shape: ../pilot.ts. Impact questions are collisions and heat, so
 * those skills come from Laws of Motion and Thermal Properties.
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { COLLISIONS, MECHANICAL_ENERGY } from "./laws-of-motion";
import { CALORIMETRY } from "./thermal-properties-of-matter";

const ms = learnChapter("mechanical-properties-solids");
const HOOKE = ms("C01", "Stress, strain and Hooke's law");
const YOUNG = ms("C03", "Young's modulus");
const STRAIN_ENERGY = ms("C05", "Strain energy");

export const MECHANICAL_PROPERTIES_OF_SOLIDS: ChapterMap = {
  bankChapter: "Mechanical Properties of Solids",
  notes: "mechanical-properties-of-solids",
  skills: {
    "cetp-ms-springs": [HOOKE, STRAIN_ENERGY, YOUNG],
    "cetp-ms-impacts": [COLLISIONS, MECHANICAL_ENERGY, CALORIMETRY],
  },
  cross: [],
};
