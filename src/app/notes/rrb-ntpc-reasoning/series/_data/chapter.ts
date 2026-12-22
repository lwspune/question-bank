import type { ChapterNote } from "@/app/notes/_types";

export const RRB_SERIES_CHAPTER: ChapterNote = {
  chapterName: "Series",
  title: "Series: RRB NTPC Reasoning",
  intro:
    "Series has 143 questions in the RRB NTPC Graduate bank, about six from each of the 24 shifts of March 2026, with 118 EASY, 25 MODERATE and none HARD. " +
    "A third are number series, a third are letter-number clusters, and a third ask about a printed row of letters, numbers and symbols. " +
    "None of them needs a clever idea. Each needs a fixed routine done without slips: write the gaps and test them against the primes, squares and cubes; turn letters into positions and read one column at a time; and in a printed row, say the pattern of three terms aloud before you scan. " +
    "At about 54 seconds a question and a third of a mark lost for a wrong answer, a sure method beats a fast guess.",
  cardBlurb:
    "Fixed and growing gaps, prime, square and cube gaps, letter clusters past Z, dropping terms and counting neighbours in a mixed row.",
  subtopicOrder: [
    "rrb-rse-differences",
    "rrb-rse-powers",
    "rrb-rse-clusters",
    "rrb-rse-dropping",
    "rrb-rse-counting",
  ],
};
