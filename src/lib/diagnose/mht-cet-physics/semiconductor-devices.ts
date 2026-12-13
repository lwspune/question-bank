/**
 * MHT-CET Physics Semiconductor Devices: each /notes concept -> the Learn skills a question tagged
 * with it needs. Shape: ../pilot.ts. The band and junction basics are Class 11 Semiconductors.
 * The links below this chapter are HSC Physics' (shared).
 */
import { learnChapter, type ChapterMap } from "../pilot";

const sc = learnChapter("semiconductors");
const BANDS = sc("C01", "Band theory of solids");
const EXTRINSIC = sc("C03", "Extrinsic semiconductors");
const PN_DIODE = sc("C04", "The p-n junction diode");

const sd = learnChapter("semiconductor-devices");
const JUNCTION = sd("C01", "Doping and the p-n junction");
const RECTIFIERS = sd("C02", "Half-wave and full-wave rectifiers");
const FILTERS = sd("C03", "Ripple and filter circuits");
const ZENER = sd("C04", "The Zener diode");
const OPTO = sd("C05", "Photodiode, solar cell and LED");
const TRANSISTOR = sd("C06", "The bipolar junction transistor");
const GAINS = sd("C07", "Current gains alpha and beta");
const AMPLIFIER = sd("C08", "The transistor as an amplifier");
const BASIC_GATES = sd("C09", "Logic gates: OR, AND and NOT");
const MORE_GATES = sd("C10", "NAND, NOR and XOR gates");

export const SEMICONDUCTOR_DEVICES: ChapterMap = {
  bankChapter: "Semiconductor Devices",
  notes: "semiconductor-devices",
  skills: {
    "cetp-energy-bands": [BANDS],
    "cetp-doping": [EXTRINSIC, JUNCTION],
    "cetp-depletion-layer": [PN_DIODE, JUNCTION],
    "cetp-biasing": [PN_DIODE],
    "cetp-diode-circuits": [JUNCTION],
    "cetp-rectifiers": [RECTIFIERS, FILTERS],
    "cetp-zener": [ZENER],
    "cetp-optoelectronic": [OPTO],
    "cetp-alpha-beta": [GAINS],
    "cetp-ce-amplifier": [AMPLIFIER],
    "cetp-npn-pnp": [TRANSISTOR],
    "cetp-basic-gates": [BASIC_GATES],
    "cetp-gate-combinations": [MORE_GATES],
    "cetp-boolean-output": [MORE_GATES, BASIC_GATES],
  },
  cross: [],
};
