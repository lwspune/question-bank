/**
 * HSC Chemistry Aldehydes, Ketones and Carboxylic Acids: each /notes concept -> the Learn skills a
 * question tagged with it needs, and the links down to the Class 11 basics. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap, type CrossLink } from "../pilot";
import { ALKENE_OXIDATION, BOND_PARAMETERS, INDUCTIVE, INTERMOLECULAR, IUPAC, RESONANCE } from "./basics";

const ak = learnChapter("aldehydes-ketones-acids");
const CLASSES = ak("C01", "Classes and names");
const POLARITY = ak("C02", "Polarity of the carbonyl group");
const PREPARING = ak("C03", "Preparing aldehydes and ketones");
const BOILING_SOLUBILITY = ak("C04", "Boiling points and solubility");
const NUCLEOPHILIC_ADDITION = ak("C05", "Nucleophilic addition");
const REDOX_TESTS = ak("C06", "Reduction and oxidation tests");
const ALDOL = ak("C07", "Aldol and Cannizzaro reactions");
const PREPARING_ACIDS = ak("C08", "Preparing carboxylic acids");
const ACID_STRENGTH = ak("C09", "Acid strength of carboxylic acids");
const ACID_REACTIONS = ak("C10", "Reactions of carboxylic acids");

/** Other Class 12 chapters' skills, linked across chapters. */
const ALCOHOL_REACTIONS = learnChapter("alcohols-phenols-ethers")("C06", "Reactions of alcohols");
const ACTIVE_METALS = learnChapter("halogen-derivatives")("C10", "Wurtz, Fittig and Grignard");

const SKILLS: ChapterMap["skills"] = {
  "hsccak-carbonyl-classes": [CLASSES],
  "hsccak-acid-classes": [CLASSES],
  "hsccak-naming-aldehydes-acids": [CLASSES],
  "hsccak-naming-ketones": [CLASSES],
  "hsccak-general-methods": [PREPARING],
  "hsccak-from-acyl-chlorides": [PREPARING],
  "hsccak-from-nitriles-esters": [PREPARING],
  "hsccak-from-arenes": [PREPARING],
  "hsccak-acid-hydrolysis": [PREPARING_ACIDS],
  "hsccak-acid-oxidation": [PREPARING_ACIDS],
  "hsccak-acid-grignard": [PREPARING_ACIDS, ACTIVE_METALS],
  "hsccak-boiling-points": [BOILING_SOLUBILITY],
  "hsccak-state-solubility": [BOILING_SOLUBILITY],
  "hsccak-carbonyl-polarity": [POLARITY],
  "hsccak-reactivity-order": [POLARITY, NUCLEOPHILIC_ADDITION],
  "hsccak-tests": [REDOX_TESTS],
  "hsccak-nucleophilic-addition": [NUCLEOPHILIC_ADDITION],
  "hsccak-aldol-cannizzaro": [ALDOL],
  "hsccak-reductions": [REDOX_TESTS],
  "hsccak-acidity": [ACID_STRENGTH],
  "hsccak-acid-derivatives": [ACID_REACTIONS],
  "hsccak-decarboxylation-reduction": [ACID_REACTIONS],
};

/** skill <- needs: Class 11 organic basics, bonding and forces, and alcohols -> carbonyl compounds. */
const CROSS: CrossLink[] = [
  { skill: CLASSES, needs: IUPAC },
  { skill: POLARITY, needs: BOND_PARAMETERS }, // the polar C=O bond
  { skill: BOILING_SOLUBILITY, needs: INTERMOLECULAR },
  { skill: PREPARING, needs: ALCOHOL_REACTIONS }, // oxidising alcohols
  { skill: PREPARING, needs: ALKENE_OXIDATION }, // ozonolysis
  { skill: PREPARING_ACIDS, needs: ALKENE_OXIDATION },
  { skill: NUCLEOPHILIC_ADDITION, needs: INDUCTIVE }, // alkyl groups lower the carbon's charge
  { skill: ACID_STRENGTH, needs: INDUCTIVE }, // substituents near −COOH
  { skill: ACID_STRENGTH, needs: RESONANCE }, // the carboxylate ion is stabilised
];

export const ALDEHYDES_KETONES_ACIDS: ChapterMap = {
  bankChapter: "Aldehydes, Ketones and Carboxylic Acids",
  notes: "aldehydes-ketones-and-carboxylic-acids",
  skills: SKILLS,
  cross: CROSS,
};
