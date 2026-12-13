/**
 * MHT-CET Chemistry Basic Principles of Organic Chemistry: each /notes concept -> the Learn skills a
 * question tagged with it needs. Shape: ../pilot.ts. The course teaches optical isomerism in
 * Halogen Derivatives and the named reagents in later chapters, so those skills come from there.
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { FUNCTIONAL_GROUPS, HYBRIDISATION, INDUCTIVE, ISOMERISM, IUPAC, RESONANCE } from "./basics";
import { REDUCTION_OXIDATION } from "./aldehydes-ketones-acids";
import { CHIRALITY, WURTZ_GRIGNARD } from "./halogen-derivatives";

const ocb = learnChapter("organic-chemistry-basics");
const STRUCTURES = ocb("C01", "Writing organic structures");
const HYPERCONJUGATION = ocb("C08", "Hyperconjugation");

export const ORGANIC_CHEMISTRY_BASICS: ChapterMap = {
  bankChapter: "Basic Principles of Organic Chemistry",
  notes: "basic-principles-of-organic-chemistry",
  skills: {
    "cetbp-homologous-series": [FUNCTIONAL_GROUPS],
    "cetbp-heterocycles": [STRUCTURES, FUNCTIONAL_GROUPS],
    "cetbp-functional-group-priority": [FUNCTIONAL_GROUPS, IUPAC],
    "cetbp-iupac-naming-and-bond-line": [IUPAC, STRUCTURES],
    "cetbp-structural-isomerism": [ISOMERISM],
    "cetbp-chirality-and-optical-activity": [CHIRALITY],
    "cetbp-enantiomers-and-projections": [CHIRALITY, STRUCTURES],
    "cetbp-hybridisation-and-counting": [HYBRIDISATION, STRUCTURES],
    "cetbp-electronic-effects-and-carbocations": [INDUCTIVE, RESONANCE, HYPERCONJUGATION],
    "cetbp-named-reagents-and-reactions": [WURTZ_GRIGNARD, REDUCTION_OXIDATION],
  },
  cross: [],
};
