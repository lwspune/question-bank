import type { ChapterNote } from "@/app/notes/_types";

export const UP_PH_AT_CHAPTER: ChapterNote = {
  chapterName: "Atoms",
  title: "Atoms: UP Board Class 12 Physics",
  intro:
    "Atoms has 54 questions in this bank, all from UP Board Class 12 Physics papers of 2023 to 2026, between 10 and 16 of them in each year. " +
    "Half are on Bohr's model: its postulates, angular momentum nh/2π, and the energy levels Eₙ = −13.6/n² eV used for ionisation, excitation and kinetic and potential energy. " +
    "Rutherford's scattering experiment, its conclusions, its drawbacks and the distance of closest approach come next, then the hydrogen series with the Rydberg formula and the energy level diagram. " +
    "A few ask why spectra are lines, and how de Broglie's waves explain Bohr's orbits. " +
    "Learn the three postulates with their equations, draw the level diagram to scale with energies marked, and keep the signs: total energy negative, kinetic energy positive.",
  cardBlurb:
    "Rutherford's α-scattering and closest approach, line spectra, Bohr's postulates with orbit radius, speed and energy, the hydrogen series, and de Broglie's explanation of the orbits.",
  subtopicOrder: [
    "upp-at-rutherford",
    "upp-at-spectra",
    "upp-at-bohr",
    "upp-at-series",
    "upp-at-debroglie",
  ],
};
