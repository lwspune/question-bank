/**
 * MHT-CET Chemistry Solutions and Colligative Properties: each /notes concept -> the Learn skills a
 * question tagged with it needs. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { INTERMOLECULAR, MOLAR_MASS, PARTIAL_PRESSURES, SI_UNITS } from "./basics";

const sol = learnChapter("solutions");
const SOLUBILITY = sol("C01", "Solubility of solids and gases");
const HENRY = sol("C02", "Henry's law");
const RAOULT = sol("C03", "Raoult's law for two liquids");
const LOWERING = sol("C04", "Lowering of vapour pressure");
const ELEVATION = sol("C05", "Elevation of boiling point");
const DEPRESSION = sol("C06", "Depression of freezing point");
const OSMOSIS = sol("C07", "Osmosis and osmotic pressure");
const VANT_HOFF = sol("C08", "The van't Hoff factor");
const DISSOCIATION = sol("C09", "Degree of dissociation from i");

export const SOLUTIONS: ChapterMap = {
  bankChapter: "Solutions and Colligative Properties",
  notes: "solutions",
  skills: {
    "cetsol-types-of-solutions": [SOLUBILITY],
    "cetsol-concentration-terms-and-temperature": [MOLAR_MASS, SI_UNITS],
    "cetsol-solubility-of-solids-and-enthalpy-of-solution": [SOLUBILITY, INTERMOLECULAR],
    "cetsol-henrys-law": [HENRY, PARTIAL_PRESSURES],
    "cetsol-raoults-law-two-volatile-liquids": [RAOULT],
    "cetsol-relative-lowering-of-vapour-pressure": [LOWERING, MOLAR_MASS],
    "cetsol-ideal-and-non-ideal-solutions": [RAOULT, INTERMOLECULAR],
    "cetsol-delta-tb-equals-kb-m": [ELEVATION],
    "cetsol-molar-mass-from-boiling-point": [ELEVATION, MOLAR_MASS],
    "cetsol-comparing-electrolyte-solutions-by-i-m": [VANT_HOFF, ELEVATION],
    "cetsol-delta-tf-equals-kf-m": [DEPRESSION],
    "cetsol-molar-mass-from-freezing-point": [DEPRESSION, MOLAR_MASS],
    "cetsol-comparing-freezing-depression-by-i-m": [VANT_HOFF, DEPRESSION],
    "cetsol-pi-equals-crt": [OSMOSIS],
    "cetsol-molar-mass-from-osmotic-pressure": [OSMOSIS, MOLAR_MASS],
    "cetsol-isotonic-hypertonic-and-electrolytes": [OSMOSIS, VANT_HOFF],
    "cetsol-vant-hoff-factor-definition": [VANT_HOFF],
    "cetsol-degree-of-dissociation-from-i": [DISSOCIATION],
    "cetsol-colligative-properties-recall": [LOWERING, ELEVATION, OSMOSIS],
  },
  cross: [],
};
