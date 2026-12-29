import type { ChapterNote } from "@/app/notes/_types";

export const KEP_WO_CHAPTER: ChapterNote = {
  chapterName: "Wave Optics",
  title: "Wave Optics: KEAM Engineering Physics",
  intro:
    "Wave Optics has 35 past-year questions in KEAM Physics from 2024 to 2026: 6 in the Pharmacy papers and 29 in the Engineering papers. Of the Engineering ones, 25 are EASY and 4 MODERATE. " +
    "More than a quarter of them use one relation, the fringe width in Young's experiment. " +
    "Most of these change only one quantity, so a proportion is enough. " +
    "Polarisation is the second favourite, both as a proof that light is transverse and through Brewster's angle. " +
    "Learn the meaning of a wavefront, of coherence and of phase change on reflection, since they are asked in words.",
  cardBlurb:
    "Huygens principle, coherence and intensity in interference, Young's double slit, single slit diffraction, Fresnel distance, polarisation, Brewster's and Malus's laws.",
  subtopicOrder: [
    "kep-wo-interference",
    "kep-wo-ydse",
    "kep-wo-diffraction",
    "kep-wo-polar",
  ],
};
