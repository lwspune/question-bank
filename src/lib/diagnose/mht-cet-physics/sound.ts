/**
 * MHT-CET Physics Sound: each /notes concept -> the Learn skills a question tagged with it needs.
 * Shape: ../pilot.ts. Pipes and beats are taught in Superposition of Waves, so those skills come
 * from there.
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { DOPPLER } from "./basics";
import { BEATS_STRINGS, CLOSED_PIPE, END_CORRECTION, OPEN_PIPE } from "./superposition-of-waves";

const so = learnChapter("sound");
const SPEED = so("C02", "The speed of travelling waves");
const SPEED_IN_GAS = so("C03", "Speed of sound in a gas");
const ECHO = so("C04", "Echo, reverberation and acoustics");

export const SOUND: ChapterMap = {
  bankChapter: "Sound",
  notes: "sound",
  skills: {
    "cetp-sd-sound-waves": [SPEED, SPEED_IN_GAS],
    "cetp-sd-organ-pipes": [CLOSED_PIPE, OPEN_PIPE],
    "cetp-sd-resonance-beats": [END_CORRECTION, BEATS_STRINGS],
    "cetp-sd-doppler-formula": [DOPPLER],
    "cetp-sd-doppler-two-step": [DOPPLER, ECHO],
  },
  cross: [],
};
