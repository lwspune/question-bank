/**
 * The Class 11 basics MHT-CET Chemistry maps link down to, named once so every chapter map uses the
 * same titles (the seed and smoke scripts compare them with the DB; HSC Chemistry names the same
 * skills with the same titles). Only chapters of MHT-CET's own Learn course that have lessons
 * (owner, 2026-12-13): no analytical-chemistry, chemical-equilibrium, hydrocarbons and the like.
 */
import { learnChapter } from "../pilot";

const bcc = learnChapter("basic-concepts-chemistry");
const soa = learnChapter("structure-of-atom");
const cb = learnChapter("chemical-bonding");
const redox = learnChapter("redox-reactions");
const pt = learnChapter("periodic-table");
const p13 = learnChapter("p-block-13-14-15");
const som = learnChapter("states-of-matter");
const ocb = learnChapter("organic-chemistry-basics");
const sb = learnChapter("s-block-elements");

export const SI_UNITS = bcc("C02", "SI units and temperature scales");
export const FORMULA_MASS = bcc("C05", "Atomic, molecular and formula mass");
export const MOLAR_MASS = bcc("C06", "The mole and molar mass");
export const MOLES_OF_GASES = bcc("C07", "Moles of gases");
export const REACTION_TYPES = bcc("C09", "Types of chemical reactions");

export const PARTICLES = soa("C01", "Protons, neutrons and electrons");
export const ISOTOPES = soa("C02", "Isotopes, isobars and isotones");
export const ELECTRON_CONFIG = soa("C07", "Electronic configuration");

export const LEWIS = cb("C01", "Octet rule and Lewis structures");
export const IONIC_BONDS = cb("C02", "Ionic bonds and lattice energy");
export const BOND_PARAMETERS = cb("C04", "Bond parameters and polarity");
export const VSEPR = cb("C05", "VSEPR and molecular shapes");
export const HYBRIDISATION = cb("C07", "Hybridisation");

export const OXIDATION_REDUCTION = redox("C01", "Oxidation and reduction");
export const OXIDATION_NUMBERS = redox("C02", "Assigning oxidation numbers");
export const BALANCING_ON = redox("C05", "Balancing by oxidation number");
export const BALANCING_HALF = redox("C06", "Balancing by half reactions");
export const ELECTRODE_POTENTIALS_11 = redox("C07", "Electrode potentials and redox");

export const BLOCKS = pt("C03", "Characteristics of the blocks");
export const RADII = pt("C04", "Atomic and ionic radii");
export const IONISATION = pt("C05", "Ionisation enthalpy");
export const ELECTRONEGATIVITY = pt("C06", "Electron gain enthalpy and electronegativity");

export const GROUPS_13_15 = p13("C01", "Trends in groups 13, 14 and 15");

export const INTERMOLECULAR = som("C02", "Intermolecular forces");
export const IDEAL_GAS = som("C04", "The ideal gas equation");
export const PARTIAL_PRESSURES = som("C05", "Dalton's law of partial pressures");
export const KINETIC_THEORY = som("C06", "Kinetic theory and real gases");
export const VAPOUR_PRESSURE = som("C07", "Vapour pressure, surface tension and viscosity");

export const FUNCTIONAL_GROUPS = ocb("C02", "Functional groups and homologous series");
export const IUPAC = ocb("C03", "IUPAC names");
export const ISOMERISM = ocb("C04", "Structural and geometrical isomerism");
export const INTERMEDIATES = ocb("C05", "Bond fission and reactive intermediates");
export const INDUCTIVE = ocb("C06", "The inductive effect");
export const RESONANCE = ocb("C07", "Resonance");

export const HYDROGEN_PEROXIDE = sb("C02", "Dihydrogen and hydrogen peroxide");
