import type { ChapterNote } from "@/app/notes/_types";

export const CHSL_CODING_DECODING_CHAPTER: ChapterNote = {
  chapterName: "Coding-Decoding",
  title: "Coding-Decoding: SSC CHSL Reasoning",
  intro:
    "Coding-Decoding has 36 questions in the SSC CHSL Tier I bank, 17 from the 2024 shifts and 19 from the 2025 shifts. " +
    "Most of them are quick marks: 25 are EASY, 10 MODERATE and only 1 HARD. " +
    "Tier I gives about 36 seconds a question, and a coded sentence or a single shift takes far less once the method is fixed. " +
    "Begin every question by putting the word above its code and asking one thing: are these the same letters in a new order, or new letters? " +
    "Learn the alphabet places by heart (EJOTY, and opposite letters adding to 27), since almost every rule is counted on them. " +
    "Marks slip away when a shift runs past Z without wrapping round, when a rule is checked on one example though two are printed, and when a reversed word is shifted without being turned round first.",
  cardBlurb:
    "Coded sentences, letters matched with digits, letter shifts, and words written backwards or turned into reverse places and sums.",
  subtopicOrder: [
    "chsl-rcd-sentences",
    "chsl-rcd-symbols",
    "chsl-rcd-shifts",
    "chsl-rcd-reversal",
  ],
};
