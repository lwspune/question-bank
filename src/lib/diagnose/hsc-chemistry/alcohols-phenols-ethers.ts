/**
 * HSC Chemistry Alcohols, Phenols and Ethers: each /notes concept -> the Learn skills a question
 * tagged with it needs, and the links down to the Class 11 basics. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap, type CrossLink } from "../pilot";
import { ALKENE_ADDITION, ELECTROPHILIC_SUBSTITUTION, INTERMOLECULAR, IUPAC, RESONANCE } from "./basics";

const ap = learnChapter("alcohols-phenols-ethers");
const CLASSES = ap("C01", "Classes and names");
const PREPARING_ALCOHOLS = ap("C02", "Preparing alcohols");
const PREPARING_PHENOL = ap("C03", "Preparing phenol");
const HYDROGEN_BONDING = ap("C04", "Hydrogen bonding and boiling points");
const ACIDITY = ap("C05", "Acidity of alcohols and phenols");
const ALCOHOL_REACTIONS = ap("C06", "Reactions of alcohols");
const PHENOL_REACTIONS = ap("C07", "Reactions of phenol");
const ETHERS = ap("C08", "Preparing and cleaving ethers");

/** Halogen Derivatives' skill, linked across chapters. */
const SUBSTITUTION_ELIMINATION = learnChapter("halogen-derivatives")("C08", "Substitution and elimination products");

const SKILLS: ChapterMap["skills"] = {
  "hsccap-classes": [CLASSES],
  "hsccap-naming-alcohols": [CLASSES],
  "hsccap-naming-ethers": [CLASSES, ETHERS],
  "hsccap-preparation": [PREPARING_ALCOHOLS, PREPARING_PHENOL],
  "hsccap-physical": [HYDROGEN_BONDING],
  "hsccap-acidity-tests": [ACIDITY],
  "hsccap-alcohol-reactions": [ALCOHOL_REACTIONS],
  "hsccap-phenol-reactions": [PHENOL_REACTIONS],
  "hsccap-ether-prep": [ETHERS],
  "hsccap-ether-properties": [ETHERS],
  "hsccap-ether-cleavage": [ETHERS],
  "hsccap-aromatic-ethers": [ETHERS, ELECTROPHILIC_SUBSTITUTION],
};

/** skill <- needs: Class 11 organic basics and forces, and alkyl halides -> alcohols, phenols, ethers. */
const CROSS: CrossLink[] = [
  { skill: CLASSES, needs: IUPAC },
  { skill: PREPARING_ALCOHOLS, needs: ALKENE_ADDITION }, // hydration of an alkene
  { skill: PREPARING_ALCOHOLS, needs: SUBSTITUTION_ELIMINATION }, // R-X + OH⁻
  { skill: HYDROGEN_BONDING, needs: INTERMOLECULAR },
  { skill: ACIDITY, needs: RESONANCE }, // the phenoxide ion is stabilised
  { skill: PHENOL_REACTIONS, needs: ELECTROPHILIC_SUBSTITUTION },
];

export const ALCOHOLS_PHENOLS_ETHERS: ChapterMap = {
  bankChapter: "Alcohols, Phenols and Ethers",
  notes: "alcohols-phenols-and-ethers",
  skills: SKILLS,
  cross: CROSS,
};
