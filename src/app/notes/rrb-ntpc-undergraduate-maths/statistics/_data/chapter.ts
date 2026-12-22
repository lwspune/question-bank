import type { ChapterNote } from "@/app/notes/_types";

export const RRU_STATISTICS_CHAPTER: ChapterNote = {
  chapterName: "Statistics",
  title: "Statistics: RRB NTPC Undergraduate Maths",
  intro:
    "Statistics has 23 questions in the RRB NTPC Undergraduate bank, 16 EASY and 7 MODERATE, with none HARD. " +
    "Seventeen of the 32 shifts of May and June asked it, six of them twice. " +
    "More than a third of the questions ask for the mode of a list, which needs only careful counting. " +
    "The harder ones hand over a frequency table and expect the mean, a missing frequency, or the median or mode of classes from a formula. " +
    "With about 54 seconds a question and a third of a mark lost for each wrong answer, the quick moves here matter: count only the four option values for a mode, measure gaps from a guessed mean, and check that a grouped answer lies inside its own class.",
  cardBlurb:
    "Mode by counting, median by sorting, the mean of a list and of a frequency table, a missing frequency, and the grouped median and mode formulas.",
  subtopicOrder: ["rru-st-list", "rru-st-tables"],
};
