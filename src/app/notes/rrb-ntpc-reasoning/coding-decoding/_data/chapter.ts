import type { ChapterNote } from "@/app/notes/_types";

export const RRB_CODING_DECODING_CHAPTER: ChapterNote = {
  chapterName: "Coding-Decoding",
  title: "Coding-Decoding: RRB NTPC Reasoning",
  intro:
    "Coding-Decoding has 50 questions in the RRB NTPC Graduate bank, drawn from every one of the 24 shifts of the March sitting, about two a shift. " +
    "Forty-eight are EASY and two MODERATE. In 46 of them the code is shuffled: two words or two sentences are printed with their codes, and the answer comes from matching what the two share. " +
    "The other four follow an alphabet rule, a shift or a sum of positions. " +
    "With about 54 seconds a question, a shuffled code should take well under 20 seconds once the method is fixed, and the time saved goes to the Maths in the same section.",
  cardBlurb:
    "Shuffled codes with one or three shared letters, the leftover-letter method, striking shared digits from the options, letter shifts and position sums.",
  subtopicOrder: ["rrb-rcd-shared", "rrb-rcd-leftover", "rrb-rcd-rules"],
};
