import type { ChapterNote } from "@/app/notes/_types";

export const KCC_SA_CHAPTER: ChapterNote = {
  chapterName: "Structure of Atom",
  title: "Structure of Atom: KCET Chemistry",
  intro:
    "Structure of Atom has 7 past-year questions in KCET Chemistry, at least one in each year from 2022 to 2026. 6 are EASY and only 1 is MODERATE. " +
    "Three ask for a formula or a single substitution: the energy of a Bohr orbit, the momentum of a photon and the uncertainty product. " +
    "The others check meaning: the particles in an ion, the number of orbitals in a shell, the de Broglie equation and the square of the wave function. " +
    "Write each formula with its powers of ten, and check the unit at the end. The wrong options usually differ by a slip in one of these.",
  cardBlurb:
    "Particles in an ion, energy of Bohr orbits, orbitals in a shell, the wave function, the de Broglie equation and the uncertainty principle.",
  subtopicOrder: [
    "kcc-sa-orbits",
    "kcc-sa-waves",
  ],
};
