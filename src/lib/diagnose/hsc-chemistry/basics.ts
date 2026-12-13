/**
 * The Class 11 basics HSC Chemistry maps link down to (Maharashtra Class 11 Chemistry,
 * mh-sb-11-chemistry), named once so every chapter map uses the same titles. Titles are the live
 * Learn titles: the seed and smoke scripts compare them with the DB (src/lib/diagnose/pilot.ts).
 */
import { learnChapter } from "../pilot";

const bcc = learnChapter("basic-concepts-chemistry");
const ac = learnChapter("analytical-chemistry");
const soa = learnChapter("structure-of-atom");
const cb = learnChapter("chemical-bonding");
const redox = learnChapter("redox-reactions");
const pt = learnChapter("periodic-table");
const p13 = learnChapter("p-block-13-14-15");
const som = learnChapter("states-of-matter");
const ads = learnChapter("adsorption-colloids");
const ce = learnChapter("chemical-equilibrium");
const nuc = learnChapter("nuclear-chemistry");
const ocb = learnChapter("organic-chemistry-basics");
const hc = learnChapter("hydrocarbons");
const ed = learnChapter("everyday-chemistry");

export const MOLAR_MASS = bcc("C06", "The mole and molar mass");
export const MOLES_OF_GASES = bcc("C07", "Moles of gases");
export const REACTION_TYPES = bcc("C09", "Types of chemical reactions");

export const CONCENTRATION = ac("C08", "Concentration of solutions");
export const CALCULATIONS = ac("C06", "Calculations from equations");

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
export const KINETIC_THEORY = som("C06", "Kinetic theory and real gases");
export const PARTIAL_PRESSURES = som("C05", "Dalton's law of partial pressures");
export const VAPOUR_PRESSURE = som("C07", "Vapour pressure, surface tension and viscosity");

export const ADSORPTION_CATALYSIS = ads("C04", "Uses of adsorption and catalysis");
export const COLLOIDS = ads("C05", "Colloids and their types");

export const MASS_ACTION = ce("C02", "Law of mass action and Kc");
export const USING_K = ce("C05", "Using the equilibrium constant");
export const LE_CHATELIER = ce("C06", "Le Chatelier's principle");

export const DECAY_LAW = nuc("C05", "Decay law and half life");

export const FUNCTIONAL_GROUPS = ocb("C02", "Functional groups and homologous series");
export const IUPAC = ocb("C03", "IUPAC names");
export const ISOMERISM = ocb("C04", "Structural and geometrical isomerism");
export const INTERMEDIATES = ocb("C05", "Bond fission and reactive intermediates");
export const INDUCTIVE = ocb("C06", "The inductive effect");
export const RESONANCE = ocb("C07", "Resonance");

export const ALKENE_ADDITION = hc("C04", "Addition to alkenes");
export const ALKENE_OXIDATION = hc("C05", "Oxidation and ozonolysis of alkenes");
export const AROMATICITY = hc("C07", "Benzene and aromaticity");
export const ELECTROPHILIC_SUBSTITUTION = hc("C08", "Electrophilic substitution in benzene");

export const FOOD = ed("C01", "Chemistry of food");
export const COMMON_ACIDS_BASES = ed("C09", "Common acids, bases and salts");
