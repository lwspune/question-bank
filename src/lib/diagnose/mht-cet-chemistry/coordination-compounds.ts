/**
 * MHT-CET Chemistry Coordination Compounds: each /notes concept -> the Learn skills a question tagged
 * with it needs. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { HYBRIDISATION, OXIDATION_NUMBERS } from "./basics";

const cc = learnChapter("coordination-compounds");
const TERMS = cc("C01", "Complexes and their terms");
const LIGANDS = cc("C02", "Types of ligands");
const WERNER = cc("C03", "Ionisable ions and Werner's theory");
const CLASSES = cc("C04", "Classes of complexes");
const NAMING = cc("C05", "Naming coordination compounds");
const STRUCTURAL = cc("C06", "Structural isomerism");
const GEOMETRIC = cc("C07", "Geometric and optical isomers");
const VBT = cc("C08", "Valence bond theory of complexes");
const CFT = cc("C09", "Crystal field theory");
const STABILITY = cc("C10", "Stability and uses of complexes");
const CARBONYLS = cc("C11", "Metal carbonyls");

export const COORDINATION_COMPOUNDS: ChapterMap = {
  bankChapter: "Coordination Compounds",
  notes: "coordination-compounds",
  skills: {
    "cetcc-denticity-and-donor-atoms": [LIGANDS],
    "cetcc-ligand-names-and-charges": [LIGANDS, NAMING],
    "cetcc-spectrochemical-series": [CFT],
    "cetcc-homoleptic-heteroleptic-and-sphere-charge": [CLASSES, TERMS],
    "cetcc-oxidation-state-and-coordination-number": [TERMS, OXIDATION_NUMBERS],
    "cetcc-ionisable-counter-ions": [WERNER],
    "cetcc-iupac-name-and-formula": [NAMING],
    "cetcc-structural-isomerism": [STRUCTURAL],
    "cetcc-geometric-isomerism": [GEOMETRIC],
    "cetcc-hybridisation-and-geometry": [VBT, HYBRIDISATION],
    "cetcc-unpaired-electrons-and-magnetism": [VBT, CFT],
    "cetcc-effective-atomic-number": [CARBONYLS, TERMS],
    "cetcc-stability-order": [STABILITY],
  },
  cross: [],
};
