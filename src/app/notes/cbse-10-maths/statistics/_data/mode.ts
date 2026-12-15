import type { SubtopicNote } from "@/app/notes/_types";

export const CT_MA_ST_MODE_NOTE: SubtopicNote = {
  subtopicName: "Mode of Grouped Data",
  title: "Mode of Grouped Data: The Modal Class and the Formula",
  oneLineDefinition:
    "The mode is the most frequent value; for grouped data it lies in the modal class, the class with the highest frequency, and a formula places it inside that class.",
  whyItMatters:
    "34 questions, twenty-five of them from the board papers. The mode of grouped data was asked every year from 2022 to 2026; the empirical relation between mean, median and mode came every year from 2024 to 2026, and a missing frequency from a given mode in 2022 and 2023.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctmst-mode",
      name: "The modal class and the mode formula",
      intuition:
        "The modal class has the most values. Inside it, the mode leans towards whichever neighbour has more: the formula compares how much the modal class beats the class before and the class after.",
      definition:
        "- Modal class: the class with the highest frequency.\n" +
        "- \\(l\\): its lower limit; \\(h\\): class width; \\(f_1\\): its frequency.\n" +
        "- \\(f_0\\): frequency of the class **before** it; \\(f_2\\): of the class **after** it (0 if there is none).\n" +
        "- Mode \\(= l + \\dfrac{f_1 - f_0}{2f_1 - f_0 - f_2} \\times h\\).\n" +
        "- From a 'less than' or 'more than' table, first turn the cumulative numbers into class frequencies.",
      formula: {
        label: "Mode of grouped data",
        latex: "\\text{Mode} = l + \\frac{f_1 - f_0}{2f_1 - f_0 - f_2} \\times h",
      },
      authoredExample: {
        prompt: "Find the mode: classes 10-20, 20-30, 30-40, 40-50, 50-60 with frequencies 5, 8, 14, 9, 4.",
        steps: [
          "Modal class 30-40: \\(l = 30\\), \\(f_1 = 14\\), \\(f_0 = 8\\), \\(f_2 = 9\\), \\(h = 10\\).",
          "Mode \\(= 30 + \\dfrac{14 - 8}{28 - 8 - 9} \\times 10 = 30 + \\dfrac{60}{11}\\).",
          "\\(\\approx 35.45\\).",
        ],
        answer: "390/11 ≈ 35.45",
      },
      selfCheckExample: {
        prompt: "Find the mode: classes 0-5, 5-10, 10-15, 15-20 with frequencies 3, 7, 10, 6.",
        steps: [
          "Modal class 10-15: \\(10 + \\dfrac{10 - 7}{20 - 7 - 6} \\times 5\\).",
        ],
        answer: "10 + 15/7 ≈ 12.14",
      },
      practiceSet: [
        { prompt: "Numbers 'less than' 10, 20, 30, 40 are 4, 10, 25, 33. Find the modal class.", answer: "Frequencies 4, 6, 15, 8: 20-30" },
        { prompt: "If the modal class is the first class, what is \\(f_0\\)?", answer: "0" },
        { prompt: "Find the mode of 3, 5, 5, 7, 5, 3.", answer: "5" },
      ],
      pyqExampleId: "a8fb3cef-79d6-48d7-b2f4-82b1e958a4ca",
      traps: [
        {
          title: "Reading the modal class off cumulative numbers",
          body: "In a 'less than' table the biggest number is always the last. Subtract first: 30-40 has 57 − 27 = 30 students, the highest (board 2023 MCQ).",
        },
        {
          title: "Swapping f₀ and f₂",
          body: "f₀ belongs to the class before the modal class and f₂ to the class after: for modal class 45-55 with neighbours 22 and 14, f₀ = 22 and f₂ = 14 (board 2022).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmst-mode-missing",
      name: "Finding a missing frequency from the mode",
      intuition:
        "When a frequency is unknown, you cannot pick the modal class from the table. Use the given mode instead: the class it falls in is the modal class. Then the formula is an equation in the unknown.",
      definition:
        "- The modal class is the class that contains the given mode.\n" +
        "- Put \\(l\\), \\(h\\) and the known frequencies into the formula; the unknown is usually \\(f_0\\) or \\(f_2\\).\n" +
        "- Cross-multiply and solve the linear equation.\n" +
        "- With two unknowns, use the given total frequency as well.",
      formula: {
        label: "Mode as an equation",
        latex: "(\\text{Mode} - l)(2f_1 - f_0 - f_2) = (f_1 - f_0)\\,h",
      },
      authoredExample: {
        prompt: "Classes 0-10, 10-20, 20-30, 30-40, 40-50 have frequencies 4, 7, x, 16, 6, and the mode is 33.75. Find x.",
        steps: [
          "33.75 lies in 30-40: \\(l = 30\\), \\(f_1 = 16\\), \\(f_0 = x\\), \\(f_2 = 6\\), \\(h = 10\\).",
          "\\(3.75(32 - x - 6) = 10(16 - x)\\), so \\(97.5 - 3.75x = 160 - 10x\\).",
          "\\(6.25x = 62.5\\), so \\(x = 10\\).",
        ],
        answer: "x = 10",
      },
      selfCheckExample: {
        prompt: "The modal class is 20-30 and the mode is 26. The classes before and after have frequencies 4 and 8. Find the modal class's frequency.",
        steps: [
          "\\(6(2f_1 - 12) = 10(f_1 - 4)\\).",
        ],
        answer: "16",
      },
      practiceSet: [
        { prompt: "The mode is 47. Which of 30-40, 40-50, 50-60 is the modal class?", answer: "40-50" },
        { prompt: "Modal class 10-20 has \\(f_1 = 12\\) and \\(f_2 = 6\\); the mode is 15. Find \\(f_0\\).", answer: "6 (the mode is at the middle only when f₀ = f₂)" },
        { prompt: "If \\(f_0 = f_2\\), where in the modal class is the mode?", answer: "Exactly at its middle" },
      ],
      pyqExampleId: "2921e73c-525f-4101-b8d3-545fba51d3a3",
      traps: [
        {
          title: "Choosing the modal class from an incomplete table",
          body: "With x unknown, the table cannot say which class is highest; the mode 55 says it: the modal class is 45-60 (board 2022).",
        },
        {
          title: "Ignoring the total",
          body: "With two missing frequencies a and b, the mode gives one equation and the printed total 51 gives the other (board 2023).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmst-mode-facts",
      name: "The empirical relation and which average to use",
      intuition:
        "For a moderately lopsided distribution the three averages sit in a fixed pattern: the mode is as far from the median as twice the gap between median and mean. One relation answers most one-mark questions on them.",
      definition:
        "- Mode \\(= 3\\) Median \\(- 2\\) Mean.\n" +
        "- Equivalently, Mode \\(-\\) Median \\(= 2(\\)Median \\(-\\) Mean\\()\\).\n" +
        "- Mode: the most common value (most popular size, marks scored by the most students).\n" +
        "- Median: the middle value. Mean: the total shared out equally.",
      formula: {
        label: "Empirical relation",
        latex: "\\text{Mode} = 3\\,\\text{Median} - 2\\,\\text{Mean}",
      },
      authoredExample: {
        prompt: "The mean of a distribution is 20 and its median is 22. Estimate the mode.",
        steps: [
          "Mode \\(= 3 \\times 22 - 2 \\times 20 = 66 - 40 = 26\\).",
        ],
        answer: "26",
      },
      selfCheckExample: {
        prompt: "The mode is 30 and the median is 26. Find the mean.",
        steps: [
          "\\(30 = 78 - 2\\,\\text{Mean}\\).",
        ],
        answer: "24",
      },
      practiceSet: [
        { prompt: "Mode \\(-\\) Median \\(= 10\\). Find Median \\(-\\) Mean.", answer: "5" },
        { prompt: "The mean is 15 and the mode is 21. Find the median.", answer: "17" },
        { prompt: "A shop wants the shoe size it sells most. Which average does it need?", answer: "The mode" },
      ],
      pyqExampleId: "63842ef0-3eb5-4d9d-aff6-f4e870f3f88b",
      traps: [
        {
          title: "Swapping mean and median in the relation",
          body: "With mean 10 and median 11, the mode is 3 × 11 − 2 × 10 = 13, not 3 × 10 − 2 × 11 = 8 (board 2025 MCQ).",
        },
        {
          title: "Not halving the gap",
          body: "Mode − Median = 2(Median − Mean), so a gap of 24 between mode and median gives 12 between median and mean (board 2024 MCQ).",
        },
      ],
    },
  ],
};
