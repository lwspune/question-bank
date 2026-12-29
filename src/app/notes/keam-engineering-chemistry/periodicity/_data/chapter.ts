import type { ChapterNote } from "@/app/notes/_types";

export const KEC_PT_CHAPTER: ChapterNote = {
  chapterName: "Classification of Elements and Periodicity",
  title: "Classification of Elements and Periodicity: KEAM Engineering Chemistry",
  intro:
    "Classification of Elements and Periodicity has 33 past-year questions in KEAM Chemistry from 2024 to 2026: 16 in the Pharmacy papers and 17 in the Engineering papers. Of the Engineering ones, 11 are EASY and 6 MODERATE. " +
    "Most of them ask you to put a few atoms or ions in order. " +
    "Two directions answer them: across a period the atom gets smaller and holds its electrons more tightly, and down a group the opposite happens. " +
    "The marks are lost at the exceptions, mainly nitrogen above oxygen and beryllium above boron, so learn those pairs as facts.",
  cardBlurb:
    "Atomic and ionic radius, isoelectronic species, ionisation enthalpy and its exceptions, electron gain enthalpy, electronegativity, metallic character, oxides, and new elements.",
  subtopicOrder: [
    "kec-pt-size",
    "kec-pt-energy",
    "kec-pt-character",
  ],
};
