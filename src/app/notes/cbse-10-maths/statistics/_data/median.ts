import type { SubtopicNote } from "@/app/notes/_types";

export const CT_MA_ST_MEDIAN_NOTE: SubtopicNote = {
  subtopicName: "Median of Grouped Data",
  title: "Median of Grouped Data: Cumulative Frequency and the Formula",
  oneLineDefinition:
    "The median is the middle value; for grouped data it lies in the median class, the first class whose cumulative frequency reaches half the total, and a formula places it inside that class.",
  whyItMatters:
    "103 questions, ninety-four of them from the board papers. The median of grouped data was asked every year from 2022 to 2026, a one-mark fact about the median every year from 2023 to 2026, and missing frequencies from a given median in 2022, 2025 and 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctmst-median",
      name: "The median class and the median formula",
      intuition:
        "Count up through the classes with a running total. The class where the running total first reaches half the data holds the median; the formula says how far into that class to go.",
      definition:
        "- Cumulative frequency \\(cf\\): the running total of frequencies.\n" +
        "- Median class: the first class whose \\(cf\\) is at least \\(\\dfrac{n}{2}\\).\n" +
        "- Median \\(= l + \\dfrac{\\frac{n}{2} - cf}{f} \\times h\\), where \\(cf\\) is the cumulative frequency of the class **before** the median class and \\(f\\) is the median class's own frequency.\n" +
        "- Classes given by mid-values: find the width from the gap and rebuild the class limits first.\n" +
        "- Ungrouped data with an even count: the median is the average of the two middle values.",
      formula: {
        label: "Median of grouped data",
        latex: "\\text{Median} = l + \\frac{\\frac{n}{2} - cf}{f} \\times h",
      },
      authoredExample: {
        prompt: "Find the median: classes 0-10, 10-20, 20-30, 30-40, 40-50 with frequencies 5, 9, 12, 8, 6.",
        steps: [
          "\\(cf\\): 5, 14, 26, 34, 40, so \\(n = 40\\) and \\(\\dfrac{n}{2} = 20\\).",
          "Median class 20-30: \\(l = 20\\), \\(cf = 14\\), \\(f = 12\\), \\(h = 10\\).",
          "Median \\(= 20 + \\dfrac{20 - 14}{12} \\times 10 = 25\\).",
        ],
        answer: "25",
      },
      selfCheckExample: {
        prompt: "Find the median: classes 10-20, 20-30, 30-40, 40-50 with frequencies 4, 5, 8, 3.",
        steps: [
          "\\(cf\\): 4, 9, 17, 20; \\(\\dfrac{n}{2} = 10\\), so the class is 30-40 with \\(cf = 9\\) before it.",
        ],
        answer: "30 + (1/8) × 10 = 31.25",
      },
      practiceSet: [
        { prompt: "Mid-values 5, 15, 25 have equal gaps. Write the classes.", answer: "0-10, 10-20, 20-30" },
        { prompt: "For 100 ungrouped observations in order, which ones give the median?", answer: "The average of the 50th and 51st" },
        { prompt: "With \\(n = 50\\) and cumulative frequencies 8, 20, 33, 45, 50, which class is the median class?", answer: "The third (cf 33 first reaches 25)" },
      ],
      pyqExampleId: "8aa93d80-d383-427d-8463-361a54af31fe",
      traps: [
        {
          title: "Using the median class's own cumulative frequency",
          body: "cf in the formula adds the frequencies of the classes before the median class only (board 2025 MCQ).",
        },
        {
          title: "Working from mid-values as if they were limits",
          body: "Mid-values 115, 125, ..., 175 go up by 10, so the classes are 110-120, 120-130 and so on; l comes from these (board 2026).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmst-median-missing",
      name: "Finding missing frequencies from the median",
      intuition:
        "Two unknown frequencies need two equations. The given total is one. For the other, the given median tells you the median class, and the median formula with x inside its cumulative frequency is the second.",
      definition:
        "- Equation 1: the frequencies add to the given total.\n" +
        "- The class containing the given median is the median class.\n" +
        "- Equation 2: median formula, with \\(cf\\) written in terms of the unknown(s).\n" +
        "- Solve, then check the frequencies are whole numbers and not negative.",
      formula: {
        label: "Median as an equation",
        latex: "(\\text{Median} - l)\\,f = \\left(\\tfrac{n}{2} - cf\\right) h",
      },
      authoredExample: {
        prompt: "Classes 0-10, 10-20, 20-30, 30-40, 40-50 have frequencies 5, x, 12, y, 6. The total is 40 and the median is 25. Find x and y.",
        steps: [
          "Total: \\(23 + x + y = 40\\), so \\(x + y = 17\\).",
          "25 lies in 20-30: \\(25 = 20 + \\dfrac{20 - (5 + x)}{12} \\times 10\\), so \\(6 = 15 - x\\).",
          "\\(x = 9\\), \\(y = 8\\).",
        ],
        answer: "x = 9, y = 8",
      },
      selfCheckExample: {
        prompt: "Classes 0-20, 20-40, 40-60, 60-80 have frequencies 6, f, 10, 4, and the median is 38. Find f.",
        steps: [
          "\\(n = 20 + f\\); 38 lies in 20-40: \\(18f = 20\\left(\\dfrac{20 + f}{2} - 6\\right)\\).",
        ],
        answer: "f = 10",
      },
      practiceSet: [
        { prompt: "The total frequency is 60 and the known frequencies add to 45. Write the equation in x and y.", answer: "x + y = 15" },
        { prompt: "The median 50 lies in class 40-60 with f = 15 and cf = 20 before it. Find n.", answer: "50 = 40 + (n/2 − 20)/15 × 20: n = 55" },
        { prompt: "Why does a median question with two unknowns need the total?", answer: "One equation cannot fix two unknowns" },
      ],
      pyqExampleId: "7408e45c-9d60-4e0b-a55d-b15ec5f4b5bd",
      traps: [
        {
          title: "Picking the median class from an incomplete table",
          body: "With x and y missing, the cumulative frequencies are unknown; the median 137 places the median class at 125-145 (board 2026).",
        },
        {
          title: "Leaving the unknown out of cf",
          body: "The cf before the median class includes x if x is in an earlier class: 9 + x before 125-145 in the same 2026 question.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmst-median-facts",
      name: "The median from the mean and mode, and other facts",
      intuition:
        "Rearranged, the empirical relation gives the median as a weighted average: one part mode, two parts mean. The other one-mark facts follow from what the median is, the middle of the ordered data.",
      definition:
        "- Median \\(= \\dfrac{\\text{Mode} + 2\\,\\text{Mean}}{3}\\).\n" +
        "- The median is the middle observation of data arranged in order.\n" +
        "- Adding \\(k\\) to every observation adds \\(k\\) to the median.\n" +
        "- The cumulative frequency in the formula adds the classes before the median class.",
      formula: {
        label: "Median from mean and mode",
        latex: "\\text{Median} = \\frac{\\text{Mode} + 2\\,\\text{Mean}}{3}",
      },
      authoredExample: {
        prompt: "The mean of a distribution is 30 and its mode is 36. Estimate the median.",
        steps: [
          "Median \\(= \\dfrac{36 + 60}{3} = 32\\).",
        ],
        answer: "32",
      },
      selfCheckExample: {
        prompt: "The mean is 12 and the mode is 18. Find the median.",
        steps: [
          "\\(\\dfrac{18 + 24}{3}\\).",
        ],
        answer: "14",
      },
      practiceSet: [
        { prompt: "Every observation is increased by 5. What happens to the median?", answer: "It increases by 5" },
        { prompt: "Every observation is doubled. What happens to the median?", answer: "It doubles" },
        { prompt: "The mode is 12 and mean + median = 30. Find the mean and median.", answer: "3(30 − Mean) − 2 Mean = 12: Mean 15.6, Median 14.4" },
      ],
      pyqExampleId: "d33a6013-36e6-4c5a-a108-9d7b5f4f004d",
      traps: [
        {
          title: "Averaging mean and mode equally",
          body: "With mean 24 and mode 12 the median is (12 + 48)/3 = 20, not (24 + 12)/2 = 18 (board 2024 MCQ).",
        },
        {
          title: "Taking one middle value for an even count",
          body: "Marks of 100 students have two middle values, the 50th and 51st: 28 and 29 (board 2025 MCQ).",
        },
      ],
    },
  ],
};
