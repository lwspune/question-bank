/**
 * MHT-CET Chemistry Chemical Bonding and Molecular Structure: each /notes concept -> the Learn skills
 * a question tagged with it needs. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { BOND_PARAMETERS, HYBRIDISATION, INTERMOLECULAR, IONIC_BONDS, LEWIS, VSEPR } from "./basics";

const cb = learnChapter("chemical-bonding");
const FORMAL_CHARGE = cb("C03", "Formal charge");
const OVERLAP = cb("C06", "Orbital overlap: sigma and pi");
const MOT = cb("C08", "Molecular orbital theory");

export const CHEMICAL_BONDING: ChapterMap = {
  bankChapter: "Chemical Bonding and Molecular Structure",
  notes: "chemical-bonding",
  skills: {
    "cetcb-icl-bond-types-octet": [LEWIS, IONIC_BONDS],
    "cetcb-icl-fajans-covalent-character": [IONIC_BONDS, BOND_PARAMETERS],
    "cetcb-icl-octet-exceptions": [LEWIS],
    "cetcb-icl-lewis-structures": [LEWIS],
    "cetcb-icl-formal-charge": [FORMAL_CHARGE],
    "cetcb-hyb-valence-bond-sigma-pi": [OVERLAP],
    "cetcb-hyb-what-is-hybridization": [HYBRIDISATION],
    "cetcb-hyb-steric-number-table": [HYBRIDISATION, VSEPR],
    "cetcb-hyb-determining-hybridization": [HYBRIDISATION, VSEPR],
    "cetcb-vsepr-premise": [VSEPR],
    "cetcb-vsepr-counting-pairs": [VSEPR, LEWIS],
    "cetcb-vsepr-shape-table": [VSEPR],
    "cetcb-vsepr-bond-angles": [VSEPR],
    "cetcb-mot-basics-filling": [MOT],
    "cetcb-mot-bond-order-formula": [MOT],
    "cetcb-mot-magnetic-length": [MOT, BOND_PARAMETERS],
    "cetcb-mot-species-table": [MOT],
    "cetcb-pol-dipole-moment": [BOND_PARAMETERS],
    "cetcb-pol-symmetry-net-polarity": [BOND_PARAMETERS, VSEPR],
    "cetcb-pol-intermolecular-forces": [INTERMOLECULAR],
    "cetcb-pol-hydrogen-bonding": [INTERMOLECULAR],
  },
  cross: [],
};
