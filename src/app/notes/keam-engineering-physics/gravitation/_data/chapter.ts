import type { ChapterNote } from "@/app/notes/_types";

export const KEP_GR_CHAPTER: ChapterNote = {
  chapterName: "Gravitation",
  title: "Gravitation: KEAM Engineering Physics",
  intro:
    "Gravitation has 41 past-year questions in KEAM Physics from 2024 to 2026: 8 in the Pharmacy papers and 33 in the Engineering papers. Of the Engineering ones, 25 are EASY and 8 MODERATE. " +
    "Most of them are ratio questions, so constants such as G and the mass of the earth cancel. " +
    "Always measure distance from the centre of the earth, not from the surface. A height equal to R means a distance of 2R. " +
    "Keep three families of formulas apart: periods and radii from Kepler, gravity at a height or a depth, and speeds for escape and orbit. " +
    "Exact and approximate formulas for height give different answers, and KEAM often prints both.",
  cardBlurb:
    "Kepler's laws, speeds at the near and far points, gravity with height and depth, potential energy, escape speed, and satellites in orbit.",
  subtopicOrder: [
    "kep-gr-kepler",
    "kep-gr-g",
    "kep-gr-energy",
  ],
};
