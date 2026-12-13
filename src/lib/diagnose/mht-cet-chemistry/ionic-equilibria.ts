/**
 * MHT-CET Chemistry Ionic Equilibria: each /notes concept -> the Learn skills a question tagged with
 * it needs. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { MOLAR_MASS } from "./basics";

const ie = learnChapter("ionic-equilibria");
const THEORIES = ie("C01", "Arrhenius, Brønsted and Lewis");
export const OSTWALD = ie("C02", "Ostwald's dilution law");
const PH_SCALE = ie("C03", "The pH scale");
const WEAK_PH = ie("C04", "pH of weak acids and bases");
const HYDROLYSIS = ie("C05", "Hydrolysis of salts");
const COMMON_ION = ie("C06", "Common ion effect");
const BUFFER = ie("C07", "Buffer solutions");
const KSP = ie("C08", "Solubility product");

export const IONIC_EQUILIBRIA: ChapterMap = {
  bankChapter: "Ionic Equilibria",
  notes: "ionic-equilibria",
  skills: {
    "cetie-abt-three-theories": [THEORIES],
    "cetie-abt-conjugate-pairs": [THEORIES],
    "cetie-abt-amphoteric": [THEORIES],
    "cetie-kakb-degree-dissociation": [OSTWALD],
    "cetie-kakb-ostwald-law": [OSTWALD],
    "cetie-kakb-ion-concentration": [OSTWALD, WEAK_PH],
    "cetie-kakb-kw-relation": [PH_SCALE, OSTWALD],
    "cetie-ph-kw": [PH_SCALE],
    "cetie-ph-poh-relation": [PH_SCALE],
    "cetie-ph-strong": [PH_SCALE],
    "cetie-ph-weak": [WEAK_PH],
    "cetie-sh-four-salt-types": [HYDROLYSIS],
    "cetie-sh-which-ion-hydrolyses": [HYDROLYSIS, THEORIES],
    "cetie-sh-hydrolysis-constant-ph": [HYDROLYSIS],
    "cetie-buf-what-is-buffer": [BUFFER],
    "cetie-buf-henderson-acid": [BUFFER],
    "cetie-buf-equal-ratio": [BUFFER],
    "cetie-buf-basic-poh": [BUFFER, PH_SCALE],
    "cetie-ksp-expression": [KSP],
    "cetie-ksp-solubility-relation": [KSP],
    "cetie-ksp-ab-solubility": [KSP],
    "cetie-ksp-higher-valent-solubility": [KSP],
    "cetie-ksp-conversions": [KSP, PH_SCALE, MOLAR_MASS],
    "cetie-ksp-common-ion-effect": [COMMON_ION, KSP],
  },
  cross: [],
};
