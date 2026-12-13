/**
 * MHT-CET Physics Magnetic Materials: each /notes concept -> the Learn skills a question tagged
 * with it needs. Shape: ../pilot.ts. The links below this chapter are HSC Physics' (shared).
 */
import { learnChapter, type ChapterMap } from "../pilot";

const mm = learnChapter("magnetic-materials");
const TORQUE_ENERGY = mm("C01", "Torque and energy of a magnet in a field");
const OSCILLATING = mm("C02", "An oscillating magnet");
const ELECTRON = mm("C03", "The electron as a magnet");
const MAGNETIZATION = mm("C04", "Magnetization, intensity and susceptibility");
const CLASSES = mm("C05", "Diamagnetic, paramagnetic and ferromagnetic materials");
const CURIE = mm("C06", "Curie's law and the Curie temperature");
const HYSTERESIS = mm("C07", "Hysteresis");
const SHIELDING = mm("C08", "Permanent magnets, electromagnets and shielding");

export const MAGNETIC_MATERIALS: ChapterMap = {
  bankChapter: "Magnetic Materials",
  notes: "magnetic-materials",
  skills: {
    "cetp-mm-magnetic-moment": [TORQUE_ENERGY, OSCILLATING],
    "cetp-mm-orbital-moment": [ELECTRON],
    "cetp-mm-bhm-relations": [MAGNETIZATION],
    "cetp-mm-magnetisation-values": [MAGNETIZATION],
    "cetp-mm-classes-curie": [CLASSES, CURIE],
    "cetp-mm-hysteresis-shielding": [HYSTERESIS, SHIELDING],
  },
  cross: [],
};
