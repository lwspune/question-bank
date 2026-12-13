/**
 * MHT-CET Chemistry Halogen Derivatives of Alkanes: each /notes concept -> the Learn skills a question
 * tagged with it needs. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { BOND_PARAMETERS, HYBRIDISATION, INTERMEDIATES, RESONANCE } from "./basics";

const hal = learnChapter("halogen-derivatives");
const CLASSES = hal("C01", "Classes of halogen derivatives");
const NAMING = hal("C02", "Naming halogen derivatives");
const PREPARING = hal("C03", "Preparing alkyl and aryl halides");
const PHYSICAL = hal("C04", "Physical properties of halides");
export const CHIRALITY = hal("C05", "Chirality and optical isomerism");
const SN2 = hal("C06", "The SN2 mechanism");
const SN1 = hal("C07", "The SN1 mechanism");
const SUBSTITUTION_ELIMINATION = hal("C08", "Substitution and elimination products");
const HALOARENES = hal("C09", "Reactivity of haloarenes");
export const WURTZ_GRIGNARD = hal("C10", "Wurtz, Fittig and Grignard");
const POLYHALOGEN = hal("C11", "Polyhalogen compounds");

export const HALOGEN_DERIVATIVES: ChapterMap = {
  bankChapter: "Halogen Derivatives of Alkanes",
  notes: "halogen-derivatives",
  skills: {
    "cethal-classes-of-halides": [CLASSES, HYBRIDISATION],
    "cethal-boiling-points-and-bond-strength": [PHYSICAL, BOND_PARAMETERS],
    "cethal-chirality-in-haloalkanes": [CHIRALITY, NAMING],
    "cethal-from-alcohols-and-alkenes": [PREPARING],
    "cethal-halogen-exchange": [PREPARING],
    "cethal-wurtz-and-fittig": [WURTZ_GRIGNARD],
    "cethal-sn1-vs-sn2": [SN1, SN2, INTERMEDIATES],
    "cethal-nucleophiles-and-products": [SUBSTITUTION_ELIMINATION],
    "cethal-dehydrohalogenation": [SUBSTITUTION_ELIMINATION],
    "cethal-aromatic-nucleophilic-substitution": [HALOARENES, RESONANCE],
    "cethal-haloarene-reactions": [HALOARENES, WURTZ_GRIGNARD],
    "cethal-freons-ddt-bhc": [POLYHALOGEN],
    "cethal-war-gases": [POLYHALOGEN],
  },
  cross: [],
};
