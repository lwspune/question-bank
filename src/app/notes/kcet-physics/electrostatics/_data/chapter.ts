import type { ChapterNote } from "@/app/notes/_types";

export const KCP_ES_CHAPTER: ChapterNote = {
  chapterName: "Electrostatics",
  title: "Electrostatics: KCET Physics",
  intro:
    "Electrostatics has 35 past-year questions in KCET Physics from 2022 to 2026, more than any other chapter: 21 EASY, 13 MODERATE and 1 HARD. " +
    "Gauss's law is asked most, and most of those questions only want the charge inside. " +
    "Dipoles, potential and capacitors follow. " +
    "Many questions need no calculation, just a clear picture of the field. " +
    "Learn what a conductor, a closed surface and a battery each keep fixed.",
  cardBlurb:
    "Charge and conductors, fields and moving charges, flux and Gauss's law, dipoles, potential and work, and capacitors.",
  subtopicOrder: [
    "kcp-es-charges",
    "kcp-es-gauss",
    "kcp-es-potential",
    "kcp-es-capacitors",
  ],
};
