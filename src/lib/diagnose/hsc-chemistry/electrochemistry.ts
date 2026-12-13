/**
 * HSC Chemistry Electrochemistry: each /notes concept -> the Learn skills a question tagged with it
 * needs, and the links down to the Class 11 basics. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap, type CrossLink } from "../pilot";
import {
  BALANCING_HALF,
  CONCENTRATION,
  ELECTRODE_POTENTIALS_11,
  MASS_ACTION,
  MOLAR_MASS,
  OXIDATION_REDUCTION,
} from "./basics";

const ec = learnChapter("electrochemistry");
const CONDUCTANCE = ec("C01", "Conductance and conductivity");
const MOLAR_CONDUCTIVITY = ec("C02", "Molar conductivity and dilution");
const KOHLRAUSCH = ec("C03", "Kohlrausch's law");
const ELECTROLYTIC = ec("C04", "Electrolytic cells");
const QUANTITATIVE = ec("C05", "Quantitative electrolysis");
const GALVANIC = ec("C06", "Galvanic cells");
const POTENTIALS = ec("C07", "Electrode potentials and the series");
const NERNST = ec("C08", "The Nernst equation");
const CELL_GIBBS_K = ec("C09", "Cell potential, ΔG and K");
const BATTERIES = ec("C10", "Batteries and fuel cells");

/** Chemical Thermodynamics' skill, linked across chapters. */
const GIBBS_K = learnChapter("chemical-thermodynamics")("C12", "Gibbs energy and equilibrium constant");

const SKILLS: ChapterMap["skills"] = {
  "hsccec-conductivity": [CONDUCTANCE],
  "hsccec-molar-conductivity": [MOLAR_CONDUCTIVITY],
  "hsccec-kohlrausch": [KOHLRAUSCH],
  "hsccec-weak-dissociation": [MOLAR_CONDUCTIVITY, KOHLRAUSCH],
  "hsccec-electrolytic-cell": [ELECTROLYTIC],
  "hsccec-aqueous-nacl": [ELECTROLYTIC, POTENTIALS],
  "hsccec-charge-moles": [QUANTITATIVE],
  "hsccec-mass-deposited": [QUANTITATIVE],
  "hsccec-salt-bridge": [GALVANIC],
  "hsccec-cell-notation": [GALVANIC],
  "hsccec-standard-potential": [POTENTIALS],
  "hsccec-nernst": [NERNST],
  "hsccec-electrode-potential": [NERNST],
  "hsccec-gibbs": [CELL_GIBBS_K],
  "hsccec-equilibrium-constant": [CELL_GIBBS_K],
  "hsccec-reference-electrode": [POTENTIALS],
  "hsccec-she": [POTENTIALS],
  "hsccec-batteries": [BATTERIES],
  "hsccec-lead-accumulator": [BATTERIES],
  "hsccec-fuel-cell": [BATTERIES],
  "hsccec-series-order": [POTENTIALS],
  "hsccec-spontaneity": [POTENTIALS],
};

/** skill <- needs: Class 11 redox, concentration and equilibrium -> electrochemistry. */
const CROSS: CrossLink[] = [
  { skill: MOLAR_CONDUCTIVITY, needs: CONCENTRATION }, // Λ = 1000κ / c
  { skill: ELECTROLYTIC, needs: OXIDATION_REDUCTION },
  { skill: GALVANIC, needs: OXIDATION_REDUCTION },
  { skill: QUANTITATIVE, needs: MOLAR_MASS }, // mass deposited from moles
  { skill: QUANTITATIVE, needs: BALANCING_HALF }, // electrons per half reaction
  { skill: POTENTIALS, needs: ELECTRODE_POTENTIALS_11 },
  { skill: NERNST, needs: MASS_ACTION }, // the reaction quotient
  { skill: CELL_GIBBS_K, needs: GIBBS_K }, // ΔG° = −nFE° = −RT ln K
];

export const ELECTROCHEMISTRY: ChapterMap = {
  bankChapter: "Electrochemistry",
  notes: "electrochemistry",
  skills: SKILLS,
  cross: CROSS,
};
