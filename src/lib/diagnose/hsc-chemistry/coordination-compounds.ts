/**
 * HSC Chemistry Coordination Compounds: each /notes concept -> the Learn skills a question tagged
 * with it needs, and the links down to the Class 11 basics. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap, type CrossLink } from "../pilot";
import { HYBRIDISATION, ISOMERISM, MASS_ACTION, OXIDATION_NUMBERS } from "./basics";

const cc = learnChapter("coordination-compounds");
const TERMS = cc("C01", "Complexes and their terms");
const LIGANDS = cc("C02", "Types of ligands");
const WERNER = cc("C03", "Ionisable ions and Werner's theory");
const CLASSES = cc("C04", "Classes of complexes");
const NAMING = cc("C05", "Naming coordination compounds");
const STRUCTURAL_ISOMERS = cc("C06", "Structural isomerism");
const STEREO_ISOMERS = cc("C07", "Geometric and optical isomers");
const VBT = cc("C08", "Valence bond theory of complexes");
const CFT = cc("C09", "Crystal field theory");
const STABILITY = cc("C10", "Stability and uses of complexes");

/** Other Class 12 chapters' skills, linked across chapters. */
const ACID_BASE_THEORIES = learnChapter("ionic-equilibria")("C01", "Arrhenius, Brønsted and Lewis");
const D_CONFIG = learnChapter("transition-elements")("C01", "Electronic configuration of d-block elements");

const SKILLS: ChapterMap["skills"] = {
  "hscccc-denticity": [LIGANDS],
  "hscccc-lewis-acid-base": [TERMS],
  "hscccc-charge-number": [TERMS],
  "hscccc-coordination-number": [TERMS],
  "hscccc-werner": [WERNER],
  "hscccc-ean": [TERMS],
  "hscccc-sphere-charge": [CLASSES],
  "hscccc-homo-hetero": [CLASSES],
  "hscccc-naming-rules": [NAMING],
  "hscccc-ligand-names": [NAMING],
  "hscccc-formula-from-name": [NAMING],
  "hscccc-structural-isomers": [STRUCTURAL_ISOMERS],
  "hscccc-geometric-isomers": [STEREO_ISOMERS],
  "hscccc-optical-isomers": [STEREO_ISOMERS],
  "hscccc-stability-constant": [STABILITY],
  "hscccc-stability-factors": [STABILITY],
  "hscccc-vbt-octahedral": [VBT],
  "hscccc-vbt-four": [VBT],
  "hscccc-cft": [CFT],
  "hscccc-colour": [CFT],
  "hscccc-uses": [STABILITY],
  "hscccc-named-complexes": [STABILITY],
};

/** skill <- needs: Class 11 bonding, oxidation numbers and isomerism, and the d-block -> complexes. */
const CROSS: CrossLink[] = [
  { skill: TERMS, needs: ACID_BASE_THEORIES }, // the metal is a Lewis acid, the ligand a Lewis base
  { skill: TERMS, needs: OXIDATION_NUMBERS }, // oxidation state of the central metal
  { skill: VBT, needs: HYBRIDISATION },
  { skill: VBT, needs: D_CONFIG },
  { skill: CFT, needs: D_CONFIG }, // filling t₂g and e_g
  { skill: STEREO_ISOMERS, needs: ISOMERISM },
  { skill: STABILITY, needs: MASS_ACTION }, // the stability constant
];

export const COORDINATION_COMPOUNDS: ChapterMap = {
  bankChapter: "Coordination Compounds",
  notes: "coordination-compounds",
  skills: SKILLS,
  cross: CROSS,
};
