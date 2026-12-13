/**
 * MHT-CET Chemistry Introduction to Polymer Chemistry: each /notes concept -> the Learn skills a
 * question tagged with it needs. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { FUNCTIONAL_GROUPS, INTERMOLECULAR } from "./basics";

const pol = learnChapter("polymers");
const CLASSES = pol("C01", "Monomers, polymers and classes");
const ELASTOMERS = pol("C02", "Elastomers, fibres and plastics");
const METHODS = pol("C03", "Addition and condensation polymerization");
const POLYTHENE = pol("C04", "Polythene and Teflon");
const NYLONS = pol("C05", "Nylons and polyesters");
const BAKELITE = pol("C06", "Bakelite and other resins");
const RUBBER = pol("C07", "Natural and synthetic rubber");

export const POLYMERS: ChapterMap = {
  bankChapter: "Introduction to Polymer Chemistry",
  notes: "introduction-to-polymer-chemistry",
  skills: {
    "cetpol-source-structure-and-copolymers": [CLASSES],
    "cetpol-classes-by-intermolecular-forces": [ELASTOMERS, INTERMOLECULAR],
    "cetpol-addition-condensation-ring-opening": [METHODS],
    "cetpol-monomer-lookup": [POLYTHENE, NYLONS, RUBBER],
    "cetpol-linkages-and-repeat-units": [NYLONS, BAKELITE, FUNCTIONAL_GROUPS],
    "cetpol-ldpe-hdpe-and-vulcanisation": [POLYTHENE, RUBBER],
    "cetpol-uses-by-polymer": [POLYTHENE, NYLONS, BAKELITE],
  },
  cross: [],
};
