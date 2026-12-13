/**
 * HSC Chemistry Ionic Equilibria: each /notes concept -> the Learn skills a question tagged with it
 * needs, and the links down to the Class 11 basics. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap, type CrossLink } from "../pilot";
import { CONCENTRATION, LE_CHATELIER, LEWIS, MASS_ACTION, MOLAR_MASS } from "./basics";

const ie = learnChapter("ionic-equilibria");
const THEORIES = ie("C01", "Arrhenius, Brønsted and Lewis");
const OSTWALD = ie("C02", "Ostwald's dilution law");
const PH = ie("C03", "The pH scale");
const PH_WEAK = ie("C04", "pH of weak acids and bases");
const HYDROLYSIS = ie("C05", "Hydrolysis of salts");
const COMMON_ION = ie("C06", "Common ion effect");
const BUFFER = ie("C07", "Buffer solutions");
const KSP = ie("C08", "Solubility product");
const PRECIPITATION = ie("C09", "Predicting precipitation");

const SKILLS: ChapterMap["skills"] = {
  "hsccie-theories": [THEORIES],
  "hsccie-conjugate": [THEORIES],
  "hsccie-amphoteric": [THEORIES],
  "hsccie-ostwald": [OSTWALD],
  "hsccie-ka-alpha": [OSTWALD],
  "hsccie-h-ion": [PH_WEAK],
  "hsccie-ph-poh": [PH],
  "hsccie-strong-ph": [PH],
  "hsccie-antilog": [PH],
  "hsccie-salt-types": [HYDROLYSIS],
  "hsccie-weak-weak": [HYDROLYSIS],
  "hsccie-buffer-types": [BUFFER],
  "hsccie-buffer-action": [BUFFER, COMMON_ION],
  "hsccie-henderson": [BUFFER],
  "hsccie-ksp-expression": [KSP],
  "hsccie-ksp-solubility": [KSP],
  "hsccie-ionic-product": [PRECIPITATION],
  "hsccie-common-ion": [COMMON_ION],
  "hsccie-common-solubility": [COMMON_ION, KSP],
};

/** skill <- needs: Class 11 equilibrium, bonding and concentration -> ionic equilibria. */
const CROSS: CrossLink[] = [
  { skill: THEORIES, needs: LEWIS }, // a Lewis acid accepts an electron pair
  { skill: OSTWALD, needs: MASS_ACTION }, // K_a written by the law of mass action
  { skill: PH, needs: CONCENTRATION }, // [H₃O⁺] in mol per litre
  { skill: COMMON_ION, needs: LE_CHATELIER }, // the added ion pushes the equilibrium back
  { skill: KSP, needs: MASS_ACTION },
  { skill: KSP, needs: MOLAR_MASS }, // solubility in g/L <-> mol/L
];

export const IONIC_EQUILIBRIA: ChapterMap = {
  bankChapter: "Ionic Equilibria",
  notes: "ionic-equilibria",
  skills: SKILLS,
  cross: CROSS,
};
