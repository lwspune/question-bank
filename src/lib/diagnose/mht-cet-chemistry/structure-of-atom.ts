/**
 * MHT-CET Chemistry Structure of Atom: each /notes concept -> the Learn skills a question tagged with
 * it needs. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { ELECTRON_CONFIG, FORMULA_MASS, ISOTOPES, PARTICLES } from "./basics";

const soa = learnChapter("structure-of-atom");
const RUTHERFORD = soa("C03", "Rutherford's model and its drawbacks");
const LIGHT = soa("C04", "Light, quanta and line spectra");
const BOHR = soa("C05", "Bohr's model of the hydrogen atom");
const QUANTUM_NUMBERS = soa("C06", "Quantum numbers and orbitals");
const PHOTOELECTRIC = soa("C08", "The photoelectric effect");
const DE_BROGLIE = soa("C09", "de Broglie waves and uncertainty");

export const STRUCTURE_OF_ATOM: ChapterMap = {
  bankChapter: "Structure of Atom",
  notes: "structure-of-atom",
  skills: {
    "cetsoa-sub-particles-notation": [PARTICLES],
    "cetsoa-sub-counting-electrons": [PARTICLES],
    "cetsoa-sub-iso-families": [ISOTOPES],
    "cetsoa-sub-isoelectronic": [ISOTOPES, PARTICLES],
    "cetsoa-sub-average-atomic-mass": [ISOTOPES, FORMULA_MASS],
    "cetsoa-sub-special-species": [ISOTOPES, BOHR],
    "cetsoa-em-wave-characteristics": [LIGHT],
    "cetsoa-em-speed-relation": [LIGHT],
    "cetsoa-em-photon-energy": [LIGHT, PHOTOELECTRIC],
    "cetsoa-em-spectrum-order": [LIGHT],
    "cetsoa-bohr-rutherford-model": [RUTHERFORD],
    "cetsoa-bohr-postulates-angular-momentum": [BOHR],
    "cetsoa-bohr-radius": [BOHR],
    "cetsoa-bohr-energy": [BOHR],
    "cetsoa-bohr-velocity": [BOHR],
    "cetsoa-bohr-transition-ionization": [BOHR, LIGHT],
    "cetsoa-bohr-hydrogen-like-and-limits": [BOHR],
    "cetsoa-hspec-rydberg": [BOHR, LIGHT],
    "cetsoa-hspec-series": [BOHR],
    "cetsoa-hspec-limiting-lines": [BOHR, LIGHT],
    "cetsoa-qm-de-broglie": [DE_BROGLIE],
    "cetsoa-qm-heisenberg": [DE_BROGLIE],
    "cetsoa-qm-four-quantum-numbers": [QUANTUM_NUMBERS],
    "cetsoa-qm-orbital-shapes": [QUANTUM_NUMBERS],
    "cetsoa-qm-shell-capacity-energy": [QUANTUM_NUMBERS],
    "cetsoa-ec-filling-rules": [ELECTRON_CONFIG],
    "cetsoa-ec-ground-state-anomaly": [ELECTRON_CONFIG],
    "cetsoa-ec-unpaired-count": [ELECTRON_CONFIG, QUANTUM_NUMBERS],
  },
  cross: [],
};
