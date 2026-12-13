/**
 * MHT-CET Chemistry Some Basic Concepts of Chemistry: each /notes concept -> the Learn skills a
 * question tagged with it needs. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { FORMULA_MASS, HYDROGEN_PEROXIDE, ISOTOPES, MOLAR_MASS, MOLES_OF_GASES, PARTICLES, SI_UNITS } from "./basics";
import { SYSTEM } from "./chemical-thermodynamics";
import { ATOM_ECONOMY } from "./green-chemistry-nanochemistry";

const bcc = learnChapter("basic-concepts-chemistry");
const MATTER = bcc("C01", "Elements, compounds and mixtures");
const LAWS = bcc("C03", "Laws of chemical combination");
const AVOGADRO_DALTON = bcc("C04", "Avogadro's law and Dalton's theory");

export const SOME_BASIC_CONCEPTS: ChapterMap = {
  bankChapter: "Some Basic Concepts of Chemistry",
  notes: "some-basic-concepts",
  skills: {
    "cetsbcc-si-matter-classification": [MATTER],
    "cetsbcc-si-base-units": [SI_UNITS],
    "cetsbcc-si-derived-units": [SI_UNITS],
    "cetsbcc-si-intensive-extensive-properties": [SYSTEM, SI_UNITS],
    "cetsbcc-si-average-atomic-mass": [FORMULA_MASS, ISOTOPES],
    "cetsbcc-si-element-abundance": [MATTER],
    "cetsbcc-laws-named-laws": [LAWS],
    "cetsbcc-laws-dalton-atomic-theory": [AVOGADRO_DALTON],
    "cetsbcc-laws-percentage-composition": [FORMULA_MASS, MOLAR_MASS],
    "cetsbcc-laws-atom-economy": [FORMULA_MASS, ATOM_ECONOMY],
    "cetsbcc-mole-and-avogadro": [MOLAR_MASS],
    "cetsbcc-moles-from-mass": [MOLAR_MASS],
    "cetsbcc-molar-volume": [MOLES_OF_GASES],
    "cetsbcc-particles-from-moles": [MOLAR_MASS],
    "cetsbcc-ions-and-electrons": [MOLAR_MASS, PARTICLES],
    "cetsbcc-molecule-ratio-from-mass": [MOLAR_MASS, FORMULA_MASS],
    "cetsbcc-vapour-density": [MOLES_OF_GASES, AVOGADRO_DALTON],
    "cetsbcc-stoich-mole-ratios": [MOLAR_MASS, LAWS],
    "cetsbcc-stoich-combining-volumes": [MOLES_OF_GASES, LAWS],
    "cetsbcc-stoich-concentration": [MOLAR_MASS, HYDROGEN_PEROXIDE],
  },
  cross: [],
};
