import type { ChapterNote } from "@/app/notes/_types";

export const KT_MA_AP_CHAPTER: ChapterNote = {
  chapterName: "Arithmetic Progressions",
  title: "Arithmetic Progressions: Karnataka SSLC Maths",
  intro:
    "Arithmetic Progressions has 16 questions in this bank, all from Karnataka SSLC Maths papers of 2023 to 2026. " +
    "Five carry one mark: an MCQ on the common difference or the middle of three terms, a term from two sums, or the sum formula itself. " +
    "Five carry two marks, mostly at Q19, and say \"using formula\": the 20th term, the number of terms, or the sum of the first 20 terms of a given AP. " +
    "Every paper also sets a four-mark long answer from this chapter, usually rebuilding an AP from its sums and terms. " +
    "Marks come from writing a, d and n before you substitute, using (n − 1)d and not nd, and writing the AP itself when the question asks for it.",
  cardBlurb:
    "The common difference and the middle of three terms, the nth term and how many terms, and the sum of n terms with four-mark AP problems.",
  subtopicOrder: [
    "ktm-ap-difference",
    "ktm-ap-terms",
    "ktm-ap-sums",
  ],
};
