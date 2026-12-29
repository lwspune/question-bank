import type { ChapterNote } from "@/app/notes/_types";

export const KEP_OS_CHAPTER: ChapterNote = {
  chapterName: "Oscillations",
  title: "Oscillations: KEAM Engineering Physics",
  intro:
    "Oscillations has 28 past-year questions in KEAM Physics from 2024 to 2026: 8 in the Pharmacy papers and 20 in the Engineering papers. Of the Engineering ones, 16 are EASY and 4 MODERATE. " +
    "Everything grows from one equation: the acceleration is proportional to the displacement and points back to the centre. " +
    "From it you can write displacement, velocity and energy at any time. " +
    "Keep a picture of three points in mind, the two ends and the middle, and know what is zero and what is greatest at each. " +
    "Spring and pendulum questions then need only the formula for the period.",
  cardBlurb:
    "Condition for simple harmonic motion, displacement and phase, velocity and acceleration, energy, springs in series, and the simple pendulum.",
  subtopicOrder: [
    "kep-os-motion",
    "kep-os-energy",
    "kep-os-systems",
  ],
};
