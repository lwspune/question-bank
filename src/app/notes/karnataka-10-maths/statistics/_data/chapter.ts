import type { ChapterNote } from "@/app/notes/_types";

export const KT_MA_ST_CHAPTER: ChapterNote = {
  chapterName: "Statistics",
  title: "Statistics: Karnataka SSLC Maths",
  intro:
    "Statistics has 12 questions in this bank, all from Karnataka SSLC Maths papers of 2023 to 2026. " +
    "Every paper sets one 3-mark question with an internal choice on a grouped table: the mean or the mode in 2023, 2024 and 2026, and the mean or the median in 2025. " +
    "One-mark answers asked for the modal class (2025) and the median class (2026). " +
    "The 2023 and 2024 papers also set a 3-mark less than type ogive, which the present NCERT book has dropped. " +
    "Marks come from a full table with every column you use (class mark, f times x, cumulative frequency), the values of the formula listed before you substitute, and a last check that the answer lies inside its class.",
  cardBlurb:
    "Class marks and the mean of grouped data, the modal class and the mode formula, the median class and the median formula, and the less than ogive.",
  subtopicOrder: [
    "ktm-st-mean",
    "ktm-st-mode",
    "ktm-st-median",
    "ktm-st-ogive",
  ],
};
