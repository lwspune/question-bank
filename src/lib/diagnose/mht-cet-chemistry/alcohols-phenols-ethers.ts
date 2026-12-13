/**
 * MHT-CET Chemistry Alcohols, Phenols and Ethers: each /notes concept -> the Learn skills a question
 * tagged with it needs. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { FUNCTIONAL_GROUPS, INTERMEDIATES, INTERMOLECULAR, ISOMERISM, IUPAC } from "./basics";

const alc = learnChapter("alcohols-phenols-ethers");
const CLASSES = alc("C01", "Classes and names");
const PREPARING_ALCOHOLS = alc("C02", "Preparing alcohols");
const PREPARING_PHENOL = alc("C03", "Preparing phenol");
const H_BONDING = alc("C04", "Hydrogen bonding and boiling points");
const ACIDITY = alc("C05", "Acidity of alcohols and phenols");
const ALCOHOL_REACTIONS = alc("C06", "Reactions of alcohols");
const PHENOL_REACTIONS = alc("C07", "Reactions of phenol");
const ETHERS = alc("C08", "Preparing and cleaving ethers");

export const ALCOHOLS_PHENOLS_ETHERS: ChapterMap = {
  bankChapter: "Alcohols, Phenols and Ethers",
  notes: "alcohols-phenols-and-ethers",
  skills: {
    "cetalc-allylic-benzylic-vinylic": [CLASSES],
    "cetalc-hydric-classes-and-named-phenols": [CLASSES],
    "cetalc-formula-and-preparation-of-alcohols": [PREPARING_ALCOHOLS, ISOMERISM],
    "cetalc-carbinol-and-common-names": [CLASSES, IUPAC],
    "cetalc-named-phenols": [CLASSES, IUPAC],
    "cetalc-iupac-from-structure": [CLASSES, IUPAC],
    "cetalc-isomerism-of-alcohols-and-ethers": [ISOMERISM, CLASSES],
    "cetalc-boiling-point-and-branching": [H_BONDING],
    "cetalc-solubility-and-h-bonding": [H_BONDING, INTERMOLECULAR],
    "cetalc-nitrophenol-melting-points": [H_BONDING],
    "cetalc-lucas-and-hx": [ALCOHOL_REACTIONS],
    "cetalc-dehydration-and-oxidation": [ALCOHOL_REACTIONS, INTERMEDIATES],
    "cetalc-grignard-and-acidity": [PREPARING_ALCOHOLS, ACIDITY],
    "cetalc-phenol-preparation": [PREPARING_PHENOL],
    "cetalc-phenol-ring-reactions": [PHENOL_REACTIONS],
    "cetalc-kolbe-reimer-tiemann-and-others": [PHENOL_REACTIONS],
    "cetalc-natural-phenols": [CLASSES, FUNCTIONAL_GROUPS],
    "cetalc-williamson-synthesis": [ETHERS],
    "cetalc-reactions-of-ethers": [ETHERS],
  },
  cross: [],
};
