import type { ChapterNote } from "@/app/notes/_types";

export const KEP_RO_CHAPTER: ChapterNote = {
  chapterName: "Ray Optics",
  title: "Ray Optics: KEAM Engineering Physics",
  intro:
    "Ray Optics has 32 past-year questions in KEAM Physics from 2024 to 2026: 9 in the Pharmacy papers and 23 in the Engineering papers. Of the Engineering ones, 20 are EASY, 2 MODERATE and 1 HARD. " +
    "The chapter is built from a few formulas that all need the same care with signs. " +
    "Fix one sign rule at the start: distances are measured from the mirror or lens, and those along the incoming light are positive. " +
    "Definitions and facts are asked as often as calculations, for example what stays the same when light enters glass. " +
    "The prism is worth special attention, because minimum deviation has been asked in several forms.",
  cardBlurb:
    "Mirrors, refraction and refractive index, apparent depth, lenses, power and lens maker's formula, optical instruments, and prisms with minimum deviation.",
  subtopicOrder: [
    "kep-ro-surface",
    "kep-ro-lens",
    "kep-ro-prism",
  ],
};
