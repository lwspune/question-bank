/**
 * HSC Chemistry Halogen Derivatives: each /notes concept -> the Learn skills a question tagged with
 * it needs, and the links down to the Class 11 basics. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap, type CrossLink } from "../pilot";
import {
  ALKENE_ADDITION,
  BOND_PARAMETERS,
  ELECTROPHILIC_SUBSTITUTION,
  FUNCTIONAL_GROUPS,
  INTERMEDIATES,
  INTERMOLECULAR,
  ISOMERISM,
  IUPAC,
  RESONANCE,
} from "./basics";

const hd = learnChapter("halogen-derivatives");
const CLASSES = hd("C01", "Classes of halogen derivatives");
const NAMING = hd("C02", "Naming halogen derivatives");
const PREPARING = hd("C03", "Preparing alkyl and aryl halides");
const PHYSICAL = hd("C04", "Physical properties of halides");
const CHIRALITY = hd("C05", "Chirality and optical isomerism");
const SN2 = hd("C06", "The SN2 mechanism");
const SN1 = hd("C07", "The SN1 mechanism");
const SUBSTITUTION_ELIMINATION = hd("C08", "Substitution and elimination products");
const HALOARENES = hd("C09", "Reactivity of haloarenes");
const ACTIVE_METALS = hd("C10", "Wurtz, Fittig and Grignard");
const POLYHALOGEN = hd("C11", "Polyhalogen compounds");

const SKILLS: ChapterMap["skills"] = {
  "hscchd-classes": [CLASSES],
  "hscchd-sp2-halides": [CLASSES, HALOARENES],
  "hscchd-iupac-chains": [NAMING],
  "hscchd-names-table": [NAMING],
  "hscchd-from-alcohols": [PREPARING],
  "hscchd-from-alkenes": [PREPARING, ALKENE_ADDITION],
  "hscchd-exchange": [PREPARING],
  "hscchd-aryl-halides": [PREPARING, ELECTROPHILIC_SUBSTITUTION],
  "hscchd-boiling-points": [PHYSICAL],
  "hscchd-polarity-solubility": [PHYSICAL],
  "hscchd-chiral-carbon": [CHIRALITY],
  "hscchd-optical-activity": [CHIRALITY],
  "hscchd-sn-reagents": [SUBSTITUTION_ELIMINATION],
  "hscchd-sn-mechanisms": [SN2, SN1],
  "hscchd-elimination": [SUBSTITUTION_ELIMINATION],
  "hscchd-haloarenes": [HALOARENES],
  "hscchd-grignard": [ACTIVE_METALS],
  "hscchd-wurtz": [ACTIVE_METALS],
  "hscchd-chloromethanes": [POLYHALOGEN],
  "hscchd-freons-ddt": [POLYHALOGEN],
};

/** skill <- needs: Class 11 organic basics, bonding and forces -> halogen derivatives. */
const CROSS: CrossLink[] = [
  { skill: CLASSES, needs: FUNCTIONAL_GROUPS },
  { skill: NAMING, needs: IUPAC },
  { skill: PHYSICAL, needs: BOND_PARAMETERS }, // the polar C-X bond
  { skill: PHYSICAL, needs: INTERMOLECULAR },
  { skill: CHIRALITY, needs: ISOMERISM },
  { skill: SN1, needs: INTERMEDIATES }, // the carbocation
  { skill: HALOARENES, needs: RESONANCE }, // partial double bond in C-X
];

export const HALOGEN_DERIVATIVES: ChapterMap = {
  bankChapter: "Halogen Derivatives",
  notes: "halogen-derivatives",
  skills: SKILLS,
  cross: CROSS,
};
