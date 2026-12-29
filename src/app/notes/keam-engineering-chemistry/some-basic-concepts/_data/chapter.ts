import type { ChapterNote } from "@/app/notes/_types";

export const KEC_PC_CHAPTER: ChapterNote = {
  chapterName: "Some Basic Concepts of Chemistry",
  title: "Some Basic Concepts of Chemistry: KEAM Engineering Chemistry",
  intro:
    "Some Basic Concepts of Chemistry has 26 past-year questions in KEAM Chemistry from 2024 to 2026: 6 in the Pharmacy papers and 20 in the Engineering papers. Of the Engineering ones, 19 are EASY and 1 MODERATE. " +
    "Nearly all of them are short calculations, and half are about the concentration of a solution. " +
    "The method is always the same: change what is given into moles, use the balanced equation or the volume, and change back into what is asked. " +
    "Write the volume in litres before you divide, since this is where most marks are lost. " +
    "Molar masses are usually printed in the question.",
  cardBlurb:
    "Moles and reacting masses, impure samples, limiting reagent, empirical formula, molarity, normality, mass percentage, and volumes from density.",
  subtopicOrder: [
    "kec-pc-moles",
    "kec-pc-empirical",
    "kec-pc-conc",
  ],
};
