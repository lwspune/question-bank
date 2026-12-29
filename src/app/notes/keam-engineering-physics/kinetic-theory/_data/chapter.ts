import type { ChapterNote } from "@/app/notes/_types";

export const KEP_KT_CHAPTER: ChapterNote = {
  chapterName: "Kinetic Theory",
  title: "Kinetic Theory: KEAM Engineering Physics",
  intro:
    "Kinetic Theory has 46 past-year questions in KEAM Physics from 2024 to 2026: 6 in the Pharmacy papers and 40 in the Engineering papers. Of the Engineering ones, 34 are EASY and 6 MODERATE. It is one of the most asked chapters there. " +
    "Nearly every question is a proportion: speed with the square root of the temperature, energy with the temperature, mean free path with the inverse square of the diameter. " +
    "So write what stays constant, cancel it, and compare. " +
    "Count degrees of freedom with care, because the specific heats and their ratio follow from that one number. " +
    "Temperatures given in Celsius must be changed to kelvin before you take a ratio.",
  cardBlurb:
    "Gas equation, number of molecules, real gases, rms speed, kinetic energy, mixtures, degrees of freedom, specific heats, and mean free path.",
  subtopicOrder: [
    "kep-kt-gas",
    "kep-kt-speed",
    "kep-kt-freedom",
    "kep-kt-path",
  ],
};
