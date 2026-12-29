import type { ChapterNote } from "@/app/notes/_types";

export const KEP_AT_CHAPTER: ChapterNote = {
  chapterName: "Atoms",
  title: "Atoms: KEAM Engineering Physics",
  intro:
    "Atoms has 20 past-year questions in KEAM Physics from 2024 to 2026: 6 in the Pharmacy papers and 14 in the Engineering papers. Of the Engineering ones, 12 are EASY and 2 MODERATE. " +
    "All of them are about the Bohr model and the hydrogen spectrum. " +
    "The first half needs only how radius, speed and energy change with the number of the orbit. " +
    "The second half needs one formula for the wavelength and the names of the series. " +
    "Write the two orbit numbers down before you calculate, because excited states are counted from the level above the ground state.",
  cardBlurb:
    "Bohr's rules, radius, speed and angular momentum in an orbit, energy levels, ionisation, and the Lyman, Balmer, Paschen and Brackett series of hydrogen.",
  subtopicOrder: [
    "kep-at-bohr",
    "kep-at-spectrum",
  ],
};
