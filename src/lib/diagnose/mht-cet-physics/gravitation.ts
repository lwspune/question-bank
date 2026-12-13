/**
 * MHT-CET Physics Gravitation: each /notes concept -> the Learn skills a question tagged with it
 * needs. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { MECHANICAL_ENERGY } from "./laws-of-motion";
import { CIRCULAR } from "./motion-in-a-plane";

const gr = learnChapter("gravitation");
const KEPLER = gr("C01", "Kepler's laws");
const NEWTON_LAW = gr("C02", "Newton's law of gravitation");
const G = gr("C03", "Acceleration due to gravity");
const G_VARIES = gr("C04", "How g varies");
const POTENTIAL = gr("C05", "Gravitational potential and potential energy");
const SATELLITES = gr("C06", "Earth satellites");
const ESCAPE = gr("C07", "Escape velocity, binding energy and weightlessness");

export const GRAVITATION: ChapterMap = {
  bankChapter: "Gravitation",
  notes: "gravitation",
  skills: {
    "cetp-gr-newton-law": [NEWTON_LAW],
    "cetp-gr-altitude-depth": [G_VARIES],
    "cetp-gr-density-planets": [G],
    "cetp-gr-rotation-latitude": [G_VARIES, CIRCULAR],
    "cetp-gr-potential-energy": [POTENTIAL, MECHANICAL_ENERGY],
    "cetp-gr-escape-velocity": [ESCAPE],
    "cetp-gr-orbital-motion": [SATELLITES, KEPLER],
    "cetp-gr-satellite-energy": [SATELLITES, ESCAPE],
  },
  cross: [],
};
