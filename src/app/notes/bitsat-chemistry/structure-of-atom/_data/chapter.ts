import type { ChapterNote } from "@/app/notes/_types";

export const BITC_SA_CHAPTER: ChapterNote = {
  chapterName: "Structure of Atom",
  title: "Structure of Atom: BITSAT Chemistry",
  intro:
    "Structure of Atom has 7 past-year questions in BITSAT Chemistry: 6 EASY and 1 MODERATE. " +
    "Several are about the hydrogen atom: how its energy levels depend on n, how many orbitals share a level and what Bohr assumed. " +
    "One counts radial nodes, and the rest use the de Broglie relation between wavelength and speed. " +
    "All need only a few formulas and clean algebra.",
  cardBlurb:
    "Radial nodes, hydrogen energy levels and degeneracy, Bohr's postulates and the de Broglie relation.",
  subtopicOrder: [
    "bitc-sa-bohr",
    "bitc-sa-dual",
  ],
};
