import type { ChapterNote } from "@/app/notes/_types";

export const KCP_AT_CHAPTER: ChapterNote = {
  chapterName: "Atoms",
  title: "Atoms: KCET Physics",
  intro:
    "Atoms has 11 past-year questions in KCET Physics from 2022 to 2026: 8 EASY and 3 MODERATE. " +
    "Eight of them use Bohr's model, and most need only the power of n. " +
    "Learn four rules: radius with n squared, speed with one over n, energy with one over n squared, and the area of an orbit with n to the fourth. " +
    "Rutherford's experiment brings two easy questions. " +
    "This chapter gives 3 questions in 2022 and 3 in 2026, so it is worth your time.",
  cardBlurb:
    "Rutherford's scattering, Bohr's postulates, radius and area of orbits, energies of the electron, and wavelengths of hydrogen.",
  subtopicOrder: [
    "kcp-at-orbits",
    "kcp-at-energy",
  ],
};
