import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_ST_CUMULATIVE_NOTE: SubtopicNote = {
  subtopicName: "Graphical Representation of Cumulative Frequency Distribution",
  title: "Cumulative Frequency Tables and Ogives",
  oneLineDefinition:
    "A cumulative frequency is a running total of the frequencies; a less than table adds them up from the top, and this running total is what locates the median.",
  whyItMatters:
    "1 question, a 2026 MCQ: which measure of central tendency needs a cumulative frequency table. The answer is the median. Drawing the curves (ogives) is no longer in the present NCERT chapter, so give this page less time than the formulas.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmst-cumulative",
      name: "Less than and more than cumulative frequency",
      intuition:
        "Keep a running count as you go down the table: how many values are below each upper limit so far. That count tells you where the middle value lies, which is why the median needs it.",
      definition:
        "- **Less than type:** against each upper limit, write how many values are below it. Add the frequencies from the top.\n" +
        "- **More than type:** against each lower limit, write how many values are equal to it or above. Start from the total and take away the frequencies from the top.\n" +
        "- The last less than cumulative frequency equals \\(n\\), the total.\n" +
        "- The **median** needs the cumulative frequency (to find the class where \\(\\tfrac{n}{2}\\) falls). The mean needs \\(f_i x_i\\) and the mode needs the modal class, but neither needs a running total.\n" +
        "- **Ogive:** the curve of cumulative frequencies, plotted against the upper limits (less than) or the lower limits (more than). The present NCERT chapter does not ask you to draw it.",
      formula: {
        label: "Less than cumulative frequency of a class",
        latex: "cf = f_1 + f_2 + \\cdots + f_k",
        symbols: [
          { symbol: "\\(f_1, \\ldots, f_k\\)", meaning: "frequencies of the classes up to and including this one" },
        ],
      },
      authoredExample: {
        prompt: "Classes 0-10, 10-20, 20-30, 30-40 have frequencies 6, 9, 5, 4. Write the less than and the more than cumulative frequencies.",
        steps: [
          "Less than 10: 6. Less than 20: \\(6 + 9 = 15\\). Less than 30: \\(15 + 5 = 20\\). Less than 40: \\(20 + 4 = 24\\).",
          "More than or equal to 0: 24. More than or equal to 10: \\(24 - 6 = 18\\). More than or equal to 20: \\(18 - 9 = 9\\). More than or equal to 30: \\(9 - 5 = 4\\).",
        ],
        answer: "Less than: 6, 15, 20, 24. More than: 24, 18, 9, 4.",
      },
      selfCheckExample: {
        prompt: "Three classes have frequencies 2, 7 and 11. Write their less than cumulative frequencies.",
        steps: ["Running totals: 2, then \\(2 + 7\\), then \\(9 + 11\\)."],
        answer: "2, 9, 20",
      },
      practiceSet: [
        {
          prompt: "In a less than cumulative frequency table, what is the last cumulative frequency equal to?",
          answer: "The total number of observations, \\(n\\)",
        },
      ],
      pyqExampleId: "1b194bd8-f180-4c0f-ba27-17d9a22687bf",
      traps: [
        {
          title: "Choosing the mean or the mode",
          body: "The mean uses class marks and the mode uses the modal class. Only the median needs the running totals, so a cumulative frequency question points to the median.",
        },
        {
          title: "Plotting a less than curve against lower limits",
          body: "A less than ogive is plotted against the upper limits of the classes, and a more than ogive against the lower limits.",
        },
      ],
    },
  ],
};
