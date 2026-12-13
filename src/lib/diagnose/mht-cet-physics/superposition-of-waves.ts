/**
 * MHT-CET Physics Superposition of Waves: each /notes concept -> the Learn skills a question
 * tagged with it needs. Shape: ../pilot.ts. The links below this chapter are HSC Physics' (shared).
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { DOPPLER } from "./basics";

const sw = learnChapter("superposition-of-waves");
const PROGRESSIVE = sw("C01", "Equation of a progressive wave");
const PHASE = sw("C02", "Phase difference in a wave");
const INTERFERENCE = sw("C04", "Superposition and interference");
const STATIONARY = sw("C05", "Stationary waves");
const STRING_MODES = sw("C06", "Modes of a string fixed at both ends");
const STRING_FREQUENCY = sw("C08", "Frequency of a stretched string");
const SONOMETER = sw("C09", "Laws of vibrating strings and the sonometer");
export const CLOSED_PIPE = sw("C10", "Air column in a pipe closed at one end");
export const OPEN_PIPE = sw("C11", "Air column in a pipe open at both ends");
export const END_CORRECTION = sw("C12", "End correction");
const BEATS = sw("C13", "Beats");
export const BEATS_STRINGS = sw("C14", "Beats from strings and pipes");

export const SUPERPOSITION_OF_WAVES: ChapterMap = {
  bankChapter: "Superposition of Waves",
  notes: "superposition-of-waves",
  skills: {
    "cetp-wave-equation": [PROGRESSIVE],
    "cetp-phase-path": [PHASE],
    "cetp-particle-velocity": [PROGRESSIVE],
    "cetp-resultant-amplitude": [INTERFERENCE],
    "cetp-resultant-intensity": [INTERFERENCE],
    "cetp-standing-wave-basics": [STATIONARY],
    "cetp-string-frequency": [STRING_FREQUENCY, STRING_MODES],
    "cetp-organ-pipes": [CLOSED_PIPE, OPEN_PIPE, END_CORRECTION],
    "cetp-doppler": [DOPPLER],
    "cetp-beat-frequency": [BEATS],
    "cetp-sonometer-beats": [BEATS_STRINGS, SONOMETER],
  },
  cross: [],
};
