/**
 * HSC Physics Superposition of Waves: each /notes concept -> the Learn skills a question tagged
 * with it needs, and the links down to the Class 11 basics. Shape: ../pilot.ts ChapterMap.
 */
import { learnChapter, type ChapterMap, type CrossLink, type SkillRef } from "../pilot";
import { SOUND_IN_GAS, SOUND_SUPERPOSITION, WAVE_SPEED, WAVES } from "./basics";

const sw = learnChapter("superposition-of-waves");
const PROGRESSIVE = sw("C01", "Equation of a progressive wave");
const PHASE = sw("C02", "Phase difference in a wave");
const REFLECTION = sw("C03", "Reflection of waves");
const SUPERPOSITION = sw("C04", "Superposition and interference");
const STATIONARY = sw("C05", "Stationary waves");
const STRING_MODES = sw("C06", "Modes of a string fixed at both ends");
const STRING_FREQUENCY = sw("C08", "Frequency of a stretched string");
const SONOMETER = sw("C09", "Laws of vibrating strings and the sonometer");
const CLOSED_PIPE = sw("C10", "Air column in a pipe closed at one end");
const OPEN_PIPE = sw("C11", "Air column in a pipe open at both ends");
const END_CORRECTION = sw("C12", "End correction");
const BEATS = sw("C13", "Beats");
const BEATS_STRINGS_PIPES = sw("C14", "Beats from strings and pipes");
// The same class, another chapter: each point of a progressive wave moves in S.H.M.
const SHM_EQUATION: SkillRef = { chapter: "oscillations", code: "C02", title: "The S.H.M. equation" };

const SKILLS: ChapterMap["skills"] = {
  "hscpsw-wave-equation": [PROGRESSIVE, WAVES],
  "hscpsw-phase": [PHASE],
  "hscpsw-progressive-features": [PROGRESSIVE],
  "hscpsw-resultant-amplitude": [SUPERPOSITION],
  "hscpsw-path-phase": [SUPERPOSITION, PHASE],
  "hscpsw-reflection": [REFLECTION],
  "hscpsw-stationary-equation": [STATIONARY],
  "hscpsw-nodes-antinodes": [STATIONARY],
  "hscpsw-stationary-vs-progressive": [STATIONARY, PROGRESSIVE],
  "hscpsw-harmonics-overtones": [STRING_MODES],
  "hscpsw-end-correction": [END_CORRECTION],
  "hscpsw-closed-pipe": [CLOSED_PIPE],
  "hscpsw-open-pipe": [OPEN_PIPE],
  "hscpsw-pipes-compared": [CLOSED_PIPE, OPEN_PIPE],
  "hscpsw-string-modes": [STRING_MODES, STRING_FREQUENCY],
  "hscpsw-string-laws": [SONOMETER],
  "hscpsw-tension-density": [STRING_FREQUENCY],
  "hscpsw-beat-frequency": [BEATS],
  "hscpsw-beats-wavelength": [BEATS, WAVE_SPEED],
  "hscpsw-beats-series": [BEATS_STRINGS_PIPES],
};

/** skill <- needs: Class 11 sound (and S.H.M.) -> superposition of waves. */
const CROSS: CrossLink[] = [
  { skill: PROGRESSIVE, needs: WAVES },
  { skill: PROGRESSIVE, needs: SHM_EQUATION },
  { skill: SUPERPOSITION, needs: SOUND_SUPERPOSITION },
  { skill: STRING_FREQUENCY, needs: WAVE_SPEED }, // v = √(T/m)
  { skill: CLOSED_PIPE, needs: SOUND_IN_GAS },
];

export const SUPERPOSITION_OF_WAVES: ChapterMap = {
  bankChapter: "Superposition of Waves",
  notes: "superposition-of-waves",
  skills: SKILLS,
  cross: CROSS,
};
