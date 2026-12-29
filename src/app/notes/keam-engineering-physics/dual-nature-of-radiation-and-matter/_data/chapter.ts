import type { ChapterNote } from "@/app/notes/_types";

export const KEP_DN_CHAPTER: ChapterNote = {
  chapterName: "Dual Nature of Radiation and Matter",
  title: "Dual Nature of Radiation and Matter: KEAM Engineering Physics",
  intro:
    "Dual Nature of Radiation and Matter has 38 past-year questions in KEAM Physics from 2024 to 2026: 8 in the Pharmacy papers and 30 in the Engineering papers. Of the Engineering ones, 25 are EASY and 5 MODERATE. " +
    "There are two big ideas: light that behaves like particles in the photoelectric effect, and particles that behave like waves. " +
    "De Broglie wavelength alone gives more than a third of the questions. " +
    "In both parts one equation answers nearly everything, so practise writing it for two cases and comparing. " +
    "Statements about intensity and frequency are favourites, because the two act on different things.",
  cardBlurb:
    "Electron emission, laws of the photoelectric effect, stopping potential, Einstein's equation, work function and threshold, and de Broglie wavelength of particles.",
  subtopicOrder: [
    "kep-dn-emission",
    "kep-dn-einstein",
    "kep-dn-debroglie",
  ],
};
