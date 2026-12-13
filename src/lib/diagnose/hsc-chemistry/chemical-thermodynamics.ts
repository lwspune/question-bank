/**
 * HSC Chemistry Chemical Thermodynamics: each /notes concept -> the Learn skills a question tagged
 * with it needs, and the links down to the Class 11 basics. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap, type CrossLink } from "../pilot";
import { BOND_PARAMETERS, IDEAL_GAS, MOLAR_MASS, MOLES_OF_GASES, USING_K } from "./basics";

const th = learnChapter("chemical-thermodynamics");
const SYSTEM = th("C01", "System, state and properties");
const PV_WORK = th("C02", "Pressure-volume work");
const MAX_WORK = th("C03", "Reversible maximum work");
const FIRST_LAW = th("C04", "The first law of thermodynamics");
const ENTHALPY = th("C05", "Enthalpy, ΔH and ΔU");
const PHASE = th("C06", "Enthalpies of physical changes");
const STANDARD = th("C07", "Standard enthalpies of reaction");
const HESS = th("C08", "Hess's law");
const BOND_ENTHALPY = th("C09", "Reaction enthalpy from bond enthalpies");
const ENTROPY = th("C10", "Entropy and the second law");
const GIBBS = th("C11", "Gibbs energy and spontaneity");
const GIBBS_K = th("C12", "Gibbs energy and equilibrium constant");

const SKILLS: ChapterMap["skills"] = {
  "hsccth-properties": [SYSTEM],
  "hsccth-processes": [SYSTEM],
  "hsccth-pv-work": [PV_WORK],
  "hsccth-work-sign": [PV_WORK],
  "hsccth-max-work-derivation": [MAX_WORK],
  "hsccth-max-work-numeric": [MAX_WORK],
  "hsccth-first-law": [FIRST_LAW],
  "hsccth-first-law-processes": [FIRST_LAW],
  "hsccth-heat-constant-pressure": [ENTHALPY],
  "hsccth-dh-du": [ENTHALPY],
  "hsccth-reaction-work": [PV_WORK, ENTHALPY],
  "hsccth-phase-enthalpies": [PHASE],
  "hsccth-phase-heat": [PHASE, MOLAR_MASS],
  "hsccth-standard-enthalpy": [STANDARD],
  "hsccth-scaling": [STANDARD, MOLAR_MASS],
  "hsccth-bond-enthalpy": [BOND_ENTHALPY],
  "hsccth-hess": [HESS],
  "hsccth-entropy": [ENTROPY],
  "hsccth-second-law": [ENTROPY],
  "hsccth-gibbs": [GIBBS],
  "hsccth-gibbs-k": [GIBBS_K],
};

/** skill <- needs: Class 11 gases, bonding and equilibrium -> thermodynamics. */
const CROSS: CrossLink[] = [
  { skill: PV_WORK, needs: IDEAL_GAS }, // W = −P_ext ΔV, with V from PV = nRT
  { skill: ENTHALPY, needs: MOLES_OF_GASES }, // ΔH = ΔU + Δn_g RT
  { skill: BOND_ENTHALPY, needs: BOND_PARAMETERS },
  { skill: GIBBS_K, needs: USING_K }, // ΔG° = −2.303 RT log K
];

export const CHEMICAL_THERMODYNAMICS: ChapterMap = {
  bankChapter: "Chemical Thermodynamics",
  notes: "chemical-thermodynamics",
  skills: SKILLS,
  cross: CROSS,
};
