import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_ST_MEDIAN_NOTE: SubtopicNote = {
  subtopicName: "Median of Grouped Data",
  title: "Median of Grouped Data",
  oneLineDefinition:
    "The median of grouped data lies in the median class, the first class whose cumulative frequency reaches n/2, and a formula places it inside that class.",
  whyItMatters:
    "2 questions. A 2024 MCQ gave the median and the mode and asked for the mean through the empirical relation. A 2026 short answer gave a less than cumulative table of marks and asked for the median.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmst-median-formula",
      name: "The median formula",
      intuition:
        "Count the students in order, class by class. The middle student falls in one class, and the formula works out how far into that class the middle student stands.",
      definition:
        "- Add a **cumulative frequency (cf)** column: the running total of the frequencies.\n" +
        "- Find \\(\\dfrac{n}{2}\\), where \\(n = \\sum f_i\\). The **median class** is the first class whose cf is equal to or more than \\(\\dfrac{n}{2}\\).\n" +
        "- \\(l\\) = lower limit of the median class, \\(cf\\) = cumulative frequency of the class BEFORE it, \\(f\\) = frequency of the median class, \\(h\\) = class size.\n" +
        "- **Less than table:** the numbers given are already cumulative frequencies. Subtract each from the next to get the class frequencies, and the classes run up to each upper limit.",
      formula: {
        label: "Median of grouped data",
        latex: "\\text{Median} = l + \\left(\\frac{\\frac{n}{2} - cf}{f}\\right) \\times h",
      },
      authoredExample: {
        prompt: "Find the median: heights 100-120, 120-140, 140-160, 160-180 cm with frequencies 6, 11, 16, 7.",
        steps: [
          "Cumulative frequencies: 6, 17, 33, 40. So \\(n = 40\\) and \\(\\dfrac{n}{2} = 20\\).",
          "The first cf that reaches 20 is 33, so the median class is 140-160.",
          "\\(l = 140\\), \\(cf = 17\\), \\(f = 16\\), \\(h = 20\\).",
          "Median \\(= 140 + \\dfrac{20 - 17}{16} \\times 20 = 140 + 3.75 = 143.75\\) cm.",
        ],
        answer: "143.75 cm",
      },
      selfCheckExample: {
        prompt: "Find the median: classes 2-4, 4-6, 6-8, 8-10 with frequencies 3, 8, 6, 3.",
        steps: [
          "cf: 3, 11, 17, 20; \\(n = 20\\), \\(\\dfrac{n}{2} = 10\\), median class 4-6.",
          "Median \\(= 4 + \\dfrac{10 - 3}{8} \\times 2\\).",
        ],
        answer: "5.75",
      },
      practiceSet: [
        {
          prompt: "A less than table reads: less than 25: 4, less than 50: 11, less than 75: 19, less than 100: 23. Write the frequency of each class.",
          answer: "0-25: 4, 25-50: 7, 50-75: 8, 75-100: 4",
        },
        {
          prompt: "For \\(n = 70\\), the median class is 30-36 with frequency 14, and the cf before it is 28. Find the median.",
          answer: "\\(30 + \\dfrac{35 - 28}{14} \\times 6 = 33\\)",
        },
      ],
      pyqExampleId: "a6f1d0a5-43e4-477d-a13b-083f955ba417",
      traps: [
        {
          title: "Using the cf of the median class itself",
          body: "In the formula, cf is the cumulative frequency of the class just BEFORE the median class. Using the median class's own cf gives a negative top and a wrong answer.",
        },
        {
          title: "Taking less than numbers as frequencies",
          body: "In a less than table each number already counts every class below it. Find the class frequencies by subtracting before you use f in the formula.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmst-empirical-mean",
      name: "Finding the mean from the median and the mode",
      intuition:
        "The empirical relation ties the three averages together. Given the median and the mode, it leaves only the mean to find.",
      definition:
        "- \\(3\\,\\text{Median} = \\text{Mode} + 2\\,\\text{Mean}\\).\n" +
        "- So \\(\\text{Mean} = \\dfrac{3\\,\\text{Median} - \\text{Mode}}{2}\\).\n" +
        "- Keep the decimals to the end and divide by 2 last.",
      formula: {
        label: "Mean from the median and the mode",
        latex: "\\text{Mean} = \\frac{3\\,\\text{Median} - \\text{Mode}}{2}",
      },
      authoredExample: {
        prompt: "The median of a distribution is 33.5 and its mode is 31.1. Find its mean.",
        steps: [
          "\\(2\\,\\text{Mean} = 3 \\times 33.5 - 31.1 = 100.5 - 31.1 = 69.4\\).",
          "\\(\\text{Mean} = \\dfrac{69.4}{2} = 34.7\\).",
        ],
        answer: "34.7",
      },
      selfCheckExample: {
        prompt: "The median of a distribution is 20 and its mode is 17. Find its mean.",
        steps: ["\\(2\\,\\text{Mean} = 60 - 17 = 43\\)."],
        answer: "21.5",
      },
      practiceSet: [
        {
          prompt: "The mean of a distribution is 26.4 and its mode is 24.6. Find its median.",
          answer: "\\(3\\,\\text{Median} = 24.6 + 52.8 = 77.4\\), so the median is 25.8",
        },
      ],
      pyqExampleId: "ca9bb396-a238-4ba8-9945-f554b5e2a03c",
      traps: [
        {
          title: "Forgetting to divide by 2",
          body: "\\(3\\,\\text{Median} - \\text{Mode}\\) is twice the mean. Stopping there gives a number about twice the median, which cannot be the mean.",
        },
      ],
    },
  ],
};
