import type { ChapterNote } from "@/app/notes/_types";

export const KEP_UM_CHAPTER: ChapterNote = {
  chapterName: "Units and Measurements",
  title: "Units and Measurements: KEAM Engineering Physics",
  intro:
    "Units and Measurements has 37 past-year questions in KEAM Physics from 2024 to 2026: 8 in the Pharmacy papers and 29 in the Engineering papers. Of the Engineering ones, 26 are EASY and 3 MODERATE. " +
    "Most of them ask for a dimensional formula, or for the number of digits an answer may keep. " +
    "You do not need a long list by heart. Write the defining equation of the quantity, and its dimensions follow in one line. " +
    "For significant figures, learn two separate rules: one for multiplying and dividing, and one for adding. Several options differ only in how the same number was rounded. " +
    "These are quick marks, so practise until each question takes under a minute.",
  cardBlurb:
    "Counting significant figures, rounding a product or a sum, percentage error, dimensional formulae, units, and finding unknown powers by dimensions.",
  subtopicOrder: [
    "kep-um-digits",
    "kep-um-formulae",
    "kep-um-use",
  ],
};
