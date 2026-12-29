import type { ChapterNote } from "@/app/notes/_types";

export const KEC_SN_CHAPTER: ChapterNote = {
  chapterName: "Solutions",
  title: "Solutions: KEAM Engineering Chemistry",
  intro:
    "Solutions has 30 past-year questions in KEAM Chemistry from 2024 to 2026: 11 in the Pharmacy papers and 19 in the Engineering papers. Of the Engineering ones, 11 are EASY and 8 MODERATE. " +
    "About half are numerical, with mass percentage, molality, vapour pressure or freezing point. " +
    "In these, the usual mistake is to divide by the mass of the solution where the mass of the solvent is needed. " +
    "The other half ask which pair of liquids shows a positive or a negative deviation from Raoult's law, and the same few pairs return each year.",
  cardBlurb:
    "Mass percentage, molality, molarity and density, Henry's law, Raoult's law, lowering of vapour pressure, deviations, azeotropes, freezing and boiling points, van't Hoff factor and osmosis.",
  subtopicOrder: [
    "kec-sn-conc",
    "kec-sn-raoult",
    "kec-sn-colligative",
  ],
};
