/**
 * MHT-CET Physics AC Circuits: each /notes concept -> the Learn skills a question tagged with it
 * needs. Shape: ../pilot.ts. The links below this chapter are HSC Physics' (shared).
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { GENERATORS, TRANSFORMER } from "./electromagnetic-induction";

const ac = learnChapter("ac-circuits");
const RMS = ac("C01", "Average and rms values");
const PHASORS = ac("C02", "Phasors");
const INDUCTOR = ac("C04", "An inductor on AC");
const CAPACITOR = ac("C05", "A capacitor on AC");
const LCR = ac("C06", "The series LCR circuit");
const RESONANCE = ac("C07", "Series resonance and the Q factor");
const POWER = ac("C09", "Power in an AC circuit");
const LC = ac("C10", "LC oscillations");

export const AC_CIRCUITS: ChapterMap = {
  bankChapter: "AC Circuits",
  notes: "ac-circuits",
  skills: {
    "cetp-ac-instantaneous": [RMS, PHASORS],
    "cetp-rms-values": [RMS],
    "cetp-reactance-scaling": [INDUCTOR, CAPACITOR],
    "cetp-single-element": [INDUCTOR, CAPACITOR],
    "cetp-bulb-brightness": [LCR, INDUCTOR],
    "cetp-impedance": [LCR],
    "cetp-phase-angle": [LCR, PHASORS],
    "cetp-phasor-voltages": [LCR, PHASORS],
    "cetp-resonant-frequency": [RESONANCE],
    "cetp-resonance-behaviour": [RESONANCE],
    "cetp-resonance-voltages-q": [RESONANCE],
    "cetp-average-power": [POWER],
    "cetp-power-factor": [POWER],
    "cetp-wattless-current": [POWER],
    "cetp-lc-oscillations": [LC],
    "cetp-transformer": [TRANSFORMER],
    "cetp-ac-generator": [GENERATORS],
  },
  cross: [],
};
