import type { SubtopicNote } from "@/app/notes/_types";

export const RT_MA_ST_MEDIAN_NOTE: SubtopicNote = {
  subtopicName: "Median of Grouped Data",
  title: "Median of Grouped Data: Cumulative Frequency and the Median Formula",
  oneLineDefinition:
    "The median of a grouped table lies in the median class, the first class whose cumulative frequency reaches half the total, and a formula fixes it inside that class.",
  whyItMatters:
    "5 questions. A written question found the median of a grouped table in 2023, 2024 and 2025, and the 2023 and 2024 papers used the very same table. The one-mark parts asked the blank in 3 Median = 2 Mean + ___ (2024) and, from a table of cumulative frequencies, the lower limit of the median class (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtmst-running-total",
      name: "Cumulative frequency and the median class",
      intuition:
        "A cumulative frequency is a running total: how many observations lie up to the end of each class. The median is the observation halfway along, so the median class is where the running total first passes the halfway mark.",
      definition:
        "- **Cumulative frequency (cf)** of a class = the sum of the frequencies of that class and every class before it (the less than type).\n" +
        "- The last cumulative frequency is n, the total.\n" +
        "- Work out \\(\\dfrac{n}{2}\\). The **median class** is the first class whose cumulative frequency is greater than (or equal to) \\(\\dfrac{n}{2}\\).\n" +
        "- If a table gives cumulative frequencies only, take each one away from the next to get the frequencies back.",
      authoredExample: {
        prompt: "Classes 0-5, 5-10, 10-15, 15-20, 20-25 have frequencies 6, 9, 13, 8, 4. Find the median class.",
        steps: [
          "Cumulative frequencies: 6, 15, 28, 36, 40. So \\(n = 40\\).",
          "\\(\\dfrac{n}{2} = 20\\).",
          "The first cumulative frequency above 20 is 28, for the class 10-15.",
        ],
        answer: "10-15",
      },
      selfCheckExample: {
        prompt: "Classes 50-60, 60-70, 70-80, 80-90, 90-100 have cumulative frequencies 7, 19, 33, 41, 45. Find the frequency of each class.",
        steps: [
          "The first frequency is 7.",
          "Then \\(19 - 7 = 12\\), \\(33 - 19 = 14\\), \\(41 - 33 = 8\\), \\(45 - 41 = 4\\).",
        ],
        answer: "7, 12, 14, 8, 4",
      },
      practiceSet: [
        { prompt: "Classes 100-110, 110-120, 120-130, 130-140 have frequencies 3, 11, 9, 7. Write their cumulative frequencies.", answer: "3, 14, 23, 30" },
        { prompt: "A table has 64 observations. At which observation do you look to find the median class?", answer: "The 32nd, since \\(\\dfrac{n}{2} = 32\\)" },
      ],
      pyqExampleId: "357a28ea-5deb-4e16-893d-97c4a5062a07",
      traps: [
        {
          title: "Picking the busiest class",
          body: "The class with the highest frequency is the modal class. The median class is found from the cumulative frequency and n ÷ 2, and the two are often different.",
        },
        {
          title: "Reading a cf row as frequencies",
          body: "If the row is headed cf, its numbers are running totals. Do not add them again; take each from the next to get the frequencies.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmst-median-rule",
      name: "The median formula",
      intuition:
        "Inside the median class we still need to walk a little way to reach the middle observation. The formula says how far: the observations still needed, as a share of the class's frequency, times the class width.",
      definition:
        "- Make the cumulative frequency column and find the median class.\n" +
        "- \\(l\\) = lower limit of the median class, \\(n\\) = number of observations, \\(h\\) = class size.\n" +
        "- \\(cf\\) = cumulative frequency of the class **before** the median class.\n" +
        "- \\(f\\) = frequency of the median class itself.\n" +
        "- The classes must be continuous. The answer must lie inside the median class.",
      formula: {
        label: "Median of grouped data",
        latex: "\\text{Median} = l + \\left(\\frac{\\frac{n}{2} - cf}{f}\\right) \\times h",
      },
      authoredExample: {
        prompt: "Find the median: classes 0-20, 20-40, 40-60, 60-80, 80-100 with frequencies 7, 11, 16, 10, 6.",
        steps: [
          "Cumulative frequencies: 7, 18, 34, 44, 50. So \\(n = 50\\) and \\(\\dfrac{n}{2} = 25\\).",
          "The median class is 40-60: \\(l = 40\\), \\(cf = 18\\), \\(f = 16\\), \\(h = 20\\).",
          "Median \\(= 40 + \\dfrac{25 - 18}{16} \\times 20 = 40 + \\dfrac{140}{16}\\).",
          "\\(= 40 + 8.75 = 48.75\\).",
        ],
        answer: "48.75",
      },
      selfCheckExample: {
        prompt: "Find the median: classes 5-15, 15-25, 25-35, 35-45 with frequencies 9, 14, 11, 6.",
        steps: [
          "Cumulative frequencies: 9, 23, 34, 40, so \\(\\dfrac{n}{2} = 20\\) and the median class is 15-25.",
          "\\(l = 15\\), \\(cf = 9\\), \\(f = 14\\), \\(h = 10\\).",
          "Median \\(= 15 + \\dfrac{11}{14} \\times 10 = 15 + 7.86\\).",
        ],
        answer: "about 22.86",
      },
      practiceSet: [
        { prompt: "For a median class, \\(l = 60\\), \\(n = 80\\), \\(cf = 33\\), \\(f = 14\\) and \\(h = 5\\). Find the median.", answer: "\\(60 + \\dfrac{7}{14} \\times 5 = 62.5\\)" },
        { prompt: "Find the median: classes 0-4, 4-8, 8-12, 12-16 with frequencies 3, 6, 8, 3.", answer: "\\(n = 20\\), median class 8-12: \\(8 + \\dfrac{1}{8} \\times 4 = 8.5\\)" },
      ],
      pyqExampleId: "db9d5217-2dce-442f-adcb-1ba476da1de8",
      traps: [
        {
          title: "Using the median class's own cf",
          body: "In the worked example cf is 18, from the class before 40-60. Using 34 gives a negative step and a median below the class.",
        },
        {
          title: "Mixing up f and cf",
          body: "f is the frequency of the median class (16 in the worked example), not a running total. Keep the two apart on your line of values.",
        },
        {
          title: "Using (n + 1) ÷ 2",
          body: "For grouped data the formula uses n ÷ 2. The (n + 1) ÷ 2 rule is for a list of single values with n odd.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmst-three-averages",
      name: "The relation between mean, median and mode",
      intuition:
        "For many tables the three averages are tied together by a rough rule. Know any two of them and the rule gives a good value for the third.",
      definition:
        "- **Empirical relation:** 3 Median = Mode + 2 Mean.\n" +
        "- So Mode = 3 Median − 2 Mean, and Mean = (3 Median − Mode) ÷ 2.\n" +
        "- It is a rule seen in data (empirical), not an exact law, but the board asks it as stated.",
      formula: {
        label: "Empirical relation",
        latex: "3\\,\\text{Median} = \\text{Mode} + 2\\,\\text{Mean}",
      },
      authoredExample: {
        prompt: "The mean of a distribution is 24 and its median is 22. Find its mode.",
        steps: [
          "Mode \\(= 3 \\times \\text{Median} - 2 \\times \\text{Mean}\\).",
          "\\(= 3 \\times 22 - 2 \\times 24 = 66 - 48\\).",
        ],
        answer: "18",
      },
      selfCheckExample: {
        prompt: "The mode of a distribution is 40 and its median is 37. Find its mean.",
        steps: [
          "\\(2 \\times \\text{Mean} = 3 \\times 37 - 40 = 111 - 40 = 71\\).",
          "Mean \\(= \\dfrac{71}{2}\\).",
        ],
        answer: "35.5",
      },
      practiceSet: [
        { prompt: "The mean is 15.5 and the mode is 14. Find the median.", answer: "\\(\\dfrac{14 + 31}{3} = 15\\)" },
        { prompt: "Write the empirical relation with Mode alone on one side.", answer: "Mode = 3 Median − 2 Mean" },
      ],
      pyqExampleId: "5318646f-5eb2-4f9f-8cc4-08d8b1647e24",
      traps: [
        {
          title: "The 3 and the 2 in the wrong places",
          body: "Three times the median equals the mode plus twice the mean. Writing 3 Mean = Mode + 2 Median swaps the roles and gives a wrong answer.",
        },
        {
          title: "Halving too early",
          body: "To find the mean, first work out 3 Median − Mode, then divide by 2. In the self-check, 3 × 37 − 40 ÷ 2 = 91 is wrong; the answer is 35.5.",
        },
      ],
    },
  ],
};
