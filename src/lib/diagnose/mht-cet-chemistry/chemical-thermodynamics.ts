/**
 * MHT-CET Chemistry Chemical Thermodynamics and Energetics: each /notes concept -> the Learn skills a
 * question tagged with it needs. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { IDEAL_GAS, LEWIS } from "./basics";

const th = learnChapter("chemical-thermodynamics");
export const SYSTEM = th("C01", "System, state and properties");
const PV_WORK = th("C02", "Pressure-volume work");
const REVERSIBLE_WORK = th("C03", "Reversible maximum work");
const FIRST_LAW = th("C04", "The first law of thermodynamics");
const ENTHALPY = th("C05", "Enthalpy, ΔH and ΔU");
const PHYSICAL_CHANGES = th("C06", "Enthalpies of physical changes");
const STANDARD_ENTHALPIES = th("C07", "Standard enthalpies of reaction");
const HESS = th("C08", "Hess's law");
const BOND_ENTHALPIES = th("C09", "Reaction enthalpy from bond enthalpies");
const ENTROPY = th("C10", "Entropy and the second law");
export const GIBBS = th("C11", "Gibbs energy and spontaneity");
const GIBBS_K = th("C12", "Gibbs energy and equilibrium constant");

export const CHEMICAL_THERMODYNAMICS: ChapterMap = {
  bankChapter: "Chemical Thermodynamics and Energetics",
  notes: "chemical-thermodynamics",
  skills: {
    "cetth-systems-and-properties": [SYSTEM],
    "cetth-processes": [SYSTEM, FIRST_LAW],
    "cetth-first-law-sign-convention": [FIRST_LAW],
    "cetth-work-constant-pressure": [PV_WORK],
    "cetth-first-law-with-pv-work": [FIRST_LAW, PV_WORK],
    "cetth-work-in-gas-reactions": [PV_WORK, IDEAL_GAS],
    "cetth-isothermal-reversible-work": [REVERSIBLE_WORK],
    "cetth-enthalpy-and-phase-changes": [ENTHALPY, PHYSICAL_CHANGES],
    "cetth-delta-h-minus-delta-u": [ENTHALPY, IDEAL_GAS],
    "cetth-enthalpy-of-formation-and-reaction": [STANDARD_ENTHALPIES],
    "cetth-hess-law-and-enthalpy-of-solution": [HESS],
    "cetth-bond-enthalpy": [BOND_ENTHALPIES, LEWIS],
    "cetth-entropy-sign-prediction": [ENTROPY],
    "cetth-entropy-calculations": [ENTROPY, PHYSICAL_CHANGES],
    "cetth-gibbs-energy-and-spontaneity": [GIBBS],
    "cetth-equilibrium-temperature-and-k": [GIBBS_K, GIBBS],
  },
  cross: [],
};
