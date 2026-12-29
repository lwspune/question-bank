import type { ChapterNote } from "@/app/notes/_types";

export const KEC_CC_CHAPTER: ChapterNote = {
  chapterName: "Coordination Compounds",
  title: "Coordination Compounds: KEAM Engineering Chemistry",
  intro:
    "Coordination Compounds has 52 past-year questions in KEAM Chemistry from 2024 to 2026: 19 in the Pharmacy papers and 33 in the Engineering papers. Of the Engineering ones, 23 are EASY and 10 MODERATE. " +
    "Naming a complex is the most common task, with eight questions, and it is safe marks once the order of the steps is fixed. " +
    "Find the oxidation state of the metal first, because it settles the name, the number of d electrons and the magnetism. " +
    "The other large group is about strong and weak ligands: which one splits the d orbitals more, and what colour or magnetic moment follows.",
  cardBlurb:
    "Ligands and coordination number, IUPAC names, ions in solution, uses, structural and stereo isomerism, hybridisation, spin, crystal field splitting and colour.",
  subtopicOrder: [
    "kec-cc-naming",
    "kec-cc-isomerism",
    "kec-cc-bonding",
  ],
};
