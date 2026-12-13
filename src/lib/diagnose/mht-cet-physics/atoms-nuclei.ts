/**
 * MHT-CET Physics Structure of Atoms and Nuclei: each /notes concept -> the Learn skills a question
 * tagged with it needs. Shape: ../pilot.ts. The links below this chapter are HSC Physics' (shared).
 * Dual Nature uses de Broglie's orbits, so that skill is exported.
 */
import { learnChapter, type ChapterMap } from "../pilot";

const an = learnChapter("atoms-nuclei");
const POSTULATES = an("C02", "Bohr's postulates");
const ORBITS = an("C03", "Radius and speed in Bohr orbits");
const LEVELS = an("C04", "Energy levels of hydrogen");
const SPECTRUM = an("C05", "The hydrogen spectrum");
const BINDING = an("C07", "Mass defect and binding energy");
const DECAY_MODES = an("C08", "Alpha, beta and gamma decay");
const DECAY_LAW = an("C09", "The law of radioactive decay");
const HALF_LIFE = an("C10", "Half-life and mean life");
const FISSION = an("C11", "Fission, fusion and reactors");
export const DE_BROGLIE_ORBITS = an("C12", "de Broglie's explanation of Bohr's orbits");

export const ATOMS_NUCLEI: ChapterMap = {
  bankChapter: "Structure of Atoms and Nuclei",
  notes: "structure-of-atoms-and-nuclei",
  skills: {
    "cetp-an-orbit-scaling": [ORBITS],
    "cetp-an-energy-levels": [LEVELS],
    "cetp-an-quantization-beyond": [POSTULATES],
    "cetp-an-series-limits": [SPECTRUM],
    "cetp-an-line-ratios": [SPECTRUM],
    "cetp-an-decay-law": [DECAY_LAW, HALF_LIFE],
    "cetp-an-decay-modes": [DECAY_MODES],
    "cetp-an-binding-energy": [BINDING, FISSION],
  },
  cross: [],
};
