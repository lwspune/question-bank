import type { ChapterNote } from "@/app/notes/_types";

export const KEP_ES_CHAPTER: ChapterNote = {
  chapterName: "Electrostatics",
  title: "Electrostatics: KEAM Engineering Physics",
  intro:
    "Electrostatics has 71 past-year questions in KEAM Physics from 2024 to 2026: 15 in the Pharmacy papers and 56 in the Engineering papers. Of the Engineering ones, 49 are EASY and 7 MODERATE. It is the largest chapter of the Engineering paper in Physics. " +
    "The questions divide evenly between force and field, dipoles, potential, and capacitors. " +
    "Most are one-step, so the first task is to recognise which relation is needed. " +
    "Remember which quantities are vectors and which are plain numbers, because fields may cancel where potentials add. " +
    "Learn how each quantity falls with distance, since several questions ask only for the power of the distance.",
  cardBlurb:
    "Coulomb's law, electric field and Gauss's law, dipoles in a field, potential and work, conductors joined by a wire, capacitors, dielectrics and stored energy.",
  subtopicOrder: [
    "kep-es-coulomb",
    "kep-es-field",
    "kep-es-dipole",
    "kep-es-potential",
    "kep-es-capacitor",
  ],
};
