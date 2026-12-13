/**
 * MHT-CET Chemistry Electrochemistry: each /notes concept -> the Learn skills a question tagged with
 * it needs. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { ELECTRODE_POTENTIALS_11, MOLAR_MASS, OXIDATION_NUMBERS, OXIDATION_REDUCTION } from "./basics";
import { GIBBS } from "./chemical-thermodynamics";
import { OSTWALD } from "./ionic-equilibria";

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

export const ELECTROCHEMISTRY: ChapterMap = {
  bankChapter: "Electrochemistry",
  notes: "electrochemistry",
  skills: {
    "cetec-conductance-and-units": [CONDUCTANCE],
    "cetec-cell-constant": [CONDUCTANCE],
    "cetec-conductivity-from-cell-constant": [CONDUCTANCE],
    "cetec-molar-conductivity-and-conductivity": [MOLAR_CONDUCTIVITY],
    "cetec-kohlrausch-law": [KOHLRAUSCH],
    "cetec-degree-of-dissociation": [KOHLRAUSCH, OSTWALD],
    "cetec-electrolysis-products": [ELECTROLYTIC],
    "cetec-faraday-mass-charge": [QUANTITATIVE, MOLAR_MASS],
    "cetec-redox-charge-and-series": [QUANTITATIVE, OXIDATION_NUMBERS],
    "cetec-cell-notation-and-electrodes": [GALVANIC],
    "cetec-standard-cell-potential": [POTENTIALS],
    "cetec-electrochemical-series": [POTENTIALS, ELECTRODE_POTENTIALS_11],
    "cetec-nernst-equation": [NERNST],
    "cetec-electrode-potential-at-concentration": [NERNST],
    "cetec-gibbs-energy-and-k": [CELL_GIBBS_K, GIBBS],
    "cetec-dry-cell-and-lead-accumulator": [BATTERIES],
    "cetec-hydrogen-oxygen-fuel-cell": [BATTERIES, OXIDATION_REDUCTION],
  },
  cross: [],
};
