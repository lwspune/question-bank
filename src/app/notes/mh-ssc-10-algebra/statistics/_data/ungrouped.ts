import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_AL_ST_UNGROUPED_NOTE: SubtopicNote = {
  subtopicName: "Median of Ungrouped Data",
  title: "Median of Ungrouped Data",
  oneLineDefinition:
    "Arrange the scores in ascending order: the median is the middle score when their number is odd, and the mean of the two middle scores when it is even.",
  whyItMatters:
    "1 question, a one-mark item in the 2019 board paper: the median of seven scores. The same idea, the score in the middle, is what the median of grouped data is built on.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssast-ungrouped-median",
      name: "The middle score of ordered data",
      intuition:
        "The median is the score in the middle once the scores are put in order, so as many scores lie below it as above it. One very large score can pull the mean far up, but it hardly moves the median. That is why the book's students chose a hotel with a middle rate rather than the average rate.",
      definition:
        "- Write the scores in **ascending order**: \\(k_1 \\leq k_2 \\leq k_3 \\leq \\ldots \\leq k_n\\).\n" +
        "- If \\(n\\) is **odd**, the median is the \\(\\left(\\dfrac{n+1}{2}\\right)\\)th score.\n" +
        "- If \\(n\\) is **even**, the median is the mean of the \\(\\left(\\dfrac{n}{2}\\right)\\)th and \\(\\left(\\dfrac{n+2}{2}\\right)\\)th scores.\n" +
        "- The median divides the scores into two equal parts.\n" +
        "- Recall the other two measures: **mean** \\(= \\dfrac{\\text{sum of all scores}}{\\text{total number of scores}}\\), and the **mode** is the score repeating the maximum number of times.",
      formula: {
        label: "Median of n ordered scores",
        latex:
          "n \\text{ odd: } k_{\\frac{n+1}{2}}, \\qquad n \\text{ even: } \\frac{k_{\\frac{n}{2}} + k_{\\frac{n+2}{2}}}{2}",
        symbols: [
          { symbol: "\\(n\\)", meaning: "number of scores" },
          { symbol: "\\(k_1, k_2, \\ldots\\)", meaning: "the scores in ascending order" },
        ],
      },
      authoredExample: {
        prompt: "Find the median of 23, 31, 18, 27, 35, 20, 29, 25.",
        steps: [
          "In ascending order: 18, 20, 23, 25, 27, 29, 31, 35.",
          "\\(n = 8\\) is even, so the median is the mean of the 4th and 5th scores.",
          "The 4th score is 25 and the 5th score is 27.",
          "Median \\(= \\dfrac{25 + 27}{2} = 26\\)",
        ],
        answer: "Median = 26",
      },
      selfCheckExample: {
        prompt: "Find the median of 41, 37, 52, 45, 39.",
        steps: [
          "In ascending order: 37, 39, 41, 45, 52.",
          "\\(n = 5\\) is odd, so the median is the \\(\\dfrac{5+1}{2} = 3\\)rd score.",
        ],
        answer: "Median = 41",
      },
      practiceSet: [
        { prompt: "Find the median of 12, 15, 9, 20, 17, 11, 14.", answer: "Ordered: 9, 11, 12, 14, 15, 17, 20. Median = 14" },
        { prompt: "Find the median of 5, 8, 3, 10, 6, 7.", answer: "Ordered: 3, 5, 6, 7, 8, 10. Median \\(= \\dfrac{6 + 7}{2} = 6.5\\)" },
        { prompt: "Find the mean and the mode of 4, 6, 6, 7, 9, 6, 4.", answer: "Mean \\(= \\dfrac{42}{7} = 6\\); mode = 6" },
        { prompt: "The scores 2, 4, \\(x\\), 9, 11 are in ascending order and their median is 7. Find \\(x\\).", answer: "\\(x\\) is the 3rd of 5 scores, so \\(x = 7\\)" },
      ],
      pyqExampleId: "d0dc5f43-5453-4c13-83e4-0216cb8e5c54",
      traps: [
        {
          title: "Taking the middle of the list as written",
          body: "Put the scores in ascending order first. In 8, 3, 6 the middle number as written is 3, but the median is 6.",
        },
        {
          title: "An even number of scores has no single middle",
          body: "With 6 scores the median is the mean of the 3rd and 4th scores, not the 3rd score alone.",
        },
      ],
    },
  ],
};
