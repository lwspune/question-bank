import type { SubtopicNote } from "@/app/notes/_types";

export const KT_MA_ST_MODE_NOTE: SubtopicNote = {
  subtopicName: "Mode of Grouped Data",
  title: "Mode of Grouped Data: The Modal Class and the Mode Formula",
  oneLineDefinition:
    "The mode is the value seen most often; in a grouped table you first pick the busiest class, the modal class, and then the mode formula fixes a point inside it.",
  whyItMatters:
    "4 questions. A 3-mark mode by the formula was the OR choice in 2023, 2024 and 2026, set beside the mean of another table. In 2025 a one-mark answer asked only for the modal class of a table.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktmst-three-averages",
      name: "Mean, median, mode and the two special classes",
      intuition:
        "Think of a cricket team's scores. The mean is what each player would get if all the runs were split evenly; the median is the score of the middle player when they line up from lowest score to highest; the mode is the score made most often. A one-mark question often wants only the right class, not a calculation.",
      definition:
        "- **Modal class:** the class with the highest frequency. Read the frequency column, take its largest number, and write that number's CLASS.\n" +
        "- **Median class:** the class whose cumulative frequency is the first one greater than \\(\\dfrac{n}{2}\\).",
      table: {
        columns: ["Term", "What it is", "How to find it"],
        rows: [
          { cells: ["Mean", "the total shared out equally", "\\(\\dfrac{\\Sigma f_ix_i}{\\Sigma f_i}\\)"] },
          { cells: ["Median", "the middle value of the data in order", "the median formula, inside the median class"] },
          { cells: ["Mode", "the value that occurs most often", "the mode formula, inside the modal class"] },
          {
            cells: ["Modal class", "the class of highest frequency", "the largest number in the frequency column"],
            noteAmber: "Board 2025 asked for the modal class of a four-class table for one mark.",
            pyqExampleId: "99cac116-9ef4-46ec-8be0-973a8be897e0",
          },
          { cells: ["Median class", "the class where the middle value falls", "the first cumulative frequency greater than n/2"] },
        ],
      },
      practiceSet: [
        { prompt: "The classes 10-20, 20-30, 30-40, 40-50 have frequencies 6, 11, 14, 9. Write the modal class.", answer: "30-40" },
        { prompt: "True or false: the modal class is the class with the largest class mark.", answer: "False. It is the class with the largest frequency, wherever it sits in the table" },
      ],
      pyqExampleId: "99cac116-9ef4-46ec-8be0-973a8be897e0",
      traps: [
        {
          title: "Writing the frequency instead of the class",
          body: "The modal class is a class, like 30-40. Writing 14, the frequency, does not answer the question.",
        },
        {
          title: "Picking the middle class",
          body: "The modal class can be the first class, the last or any in between. Look only at the frequency column, never at where the class sits.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktmst-mode-formula",
      name: "The mode formula",
      intuition:
        "The mode sits inside the modal class, pulled towards the busier of its two neighbours. The formula measures how far the modal class stands above the class before it and the class after it, and moves the mode that share of the class width.",
      definition:
        "- Find the modal class first.\n" +
        "- \\(l\\): lower limit of the modal class; \\(h\\): class size.\n" +
        "- \\(f_1\\): frequency of the modal class; \\(f_0\\): of the class BEFORE it; \\(f_2\\): of the class AFTER it.\n" +
        "- If the modal class is the first class, \\(f_0 = 0\\); if it is the last, \\(f_2 = 0\\).\n" +
        "- Write the values of \\(l, f_1, f_0, f_2, h\\) on one line before you substitute.\n" +
        "- Check: the mode must lie inside the modal class.",
      formula: {
        label: "Mode of grouped data",
        latex: "\\text{Mode} = l + \\left(\\dfrac{f_1 - f_0}{2f_1 - f_0 - f_2}\\right) \\times h",
        symbols: [
          { symbol: "\\(l\\)", meaning: "lower limit of the modal class" },
          { symbol: "\\(f_1\\)", meaning: "frequency of the modal class" },
          { symbol: "\\(f_0\\)", meaning: "frequency of the class before it" },
          { symbol: "\\(f_2\\)", meaning: "frequency of the class after it" },
          { symbol: "\\(h\\)", meaning: "size of the class" },
        ],
      },
      authoredExample: {
        prompt: "A table has the classes 100-120 up to 180-200, each 20 wide, with frequencies 6, 11, 17, 13, 2 in order. Find the mode.",
        steps: [
          "The highest frequency is 17, so the modal class is 140-160.",
          "\\(l = 140\\), \\(f_1 = 17\\), \\(f_0 = 11\\), \\(f_2 = 13\\), \\(h = 20\\).",
          "Mode \\(= 140 + \\dfrac{17 - 11}{34 - 11 - 13} \\times 20 = 140 + \\dfrac{6}{10} \\times 20 = 140 + 12\\).",
          "152 lies inside 140-160, as it should.",
        ],
        answer: "152",
      },
      selfCheckExample: {
        prompt: "Find the mode for the classes 0-6, 6-12, 12-18 with frequencies 8, 6, 1.",
        steps: [
          "The modal class is 0-6, the first class, so \\(f_0 = 0\\).",
          "\\(l = 0\\), \\(f_1 = 8\\), \\(f_2 = 6\\), \\(h = 6\\): \\(0 + \\dfrac{8 - 0}{16 - 0 - 6} \\times 6\\).",
        ],
        answer: "4.8",
      },
      practiceSet: [
        { prompt: "Find the mode for the classes 2-4, 4-6, 6-8, 8-10 with frequencies 3, 9, 5, 1.", answer: "\\(4 + \\dfrac{9 - 3}{18 - 3 - 5} \\times 2 = 4 + 1.2 = 5.2\\)" },
        { prompt: "In the mode formula, what is \\(f_2\\) when the modal class is the last class of the table?", answer: "0, since no class comes after it" },
      ],
      pyqExampleId: "67aa55e8-7e4e-46ba-abdd-5fe95b7ba667",
      traps: [
        {
          title: "\\(f_0\\) and \\(f_2\\) swapped",
          body: "\\(f_0\\) belongs to the class BEFORE the modal class and \\(f_2\\) to the class AFTER it. Only \\(f_0\\) appears on top of the fraction, so a swap changes the answer.",
        },
        {
          title: "\\(f_1\\) not doubled",
          body: "The bottom of the fraction is \\(2f_1 - f_0 - f_2\\). Writing \\(f_1 - f_0 - f_2\\) usually gives a negative or a far-off answer.",
        },
        {
          title: "Upper limit for \\(l\\)",
          body: "\\(l\\) is the LOWER limit of the modal class. Using the upper limit pushes the mode out of its class, which the check at the end will show.",
        },
      ],
    },
  ],
};
