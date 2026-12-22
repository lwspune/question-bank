import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_ST_MODE_NOTE: SubtopicNote = {
  subtopicName: "Mode of Grouped Data",
  title: "Mode of Grouped Data and the Empirical Relation",
  oneLineDefinition:
    "In grouped data the mode lies in the modal class, the class with the highest frequency, and a formula places it inside that class; the empirical relation 3 Median = Mode + 2 Mean links the three averages.",
  whyItMatters:
    "2 questions. A short answer in 2024 found the mode of a table of seven classes, and a 2026 MCQ gave the mean and the mode and asked for the median.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmst-mode-formula",
      name: "The mode formula",
      intuition:
        "The mode sits inside the tallest class, but not always at its middle. It leans towards whichever neighbour class is bigger, and the formula measures that lean.",
      definition:
        "- **Modal class:** the class with the highest frequency. Find it first.\n" +
        "- \\(l\\) = lower limit of the modal class, \\(h\\) = class size.\n" +
        "- \\(f_1\\) = frequency of the modal class, \\(f_0\\) = of the class just before it, \\(f_2\\) = of the class just after it.\n" +
        "- If the modal class is the first class, \\(f_0 = 0\\); if it is the last, \\(f_2 = 0\\).\n" +
        "- Write \\(l, h, f_1, f_0, f_2\\) on one line, then put them in. The answer must lie inside the modal class.",
      formula: {
        label: "Mode of grouped data",
        latex: "\\text{Mode} = l + \\left(\\frac{f_1 - f_0}{2f_1 - f_0 - f_2}\\right) \\times h",
      },
      authoredExample: {
        prompt: "Find the mode: classes 10-20, 20-30, 30-40, 40-50, 50-60 with frequencies 6, 11, 21, 13, 9.",
        steps: [
          "The highest frequency is 21, so the modal class is 30-40.",
          "\\(l = 30\\), \\(h = 10\\), \\(f_1 = 21\\), \\(f_0 = 11\\), \\(f_2 = 13\\).",
          "Mode \\(= 30 + \\dfrac{21 - 11}{42 - 11 - 13} \\times 10 = 30 + \\dfrac{10}{18} \\times 10\\).",
          "\\(= 30 + 5.56 = 35.56\\) (to two decimal places).",
        ],
        answer: "about 35.56",
      },
      selfCheckExample: {
        prompt: "Find the mode: classes 0-5, 5-10, 10-15, 15-20 with frequencies 7, 12, 8, 3.",
        steps: [
          "Modal class 5-10: \\(l = 5\\), \\(h = 5\\), \\(f_1 = 12\\), \\(f_0 = 7\\), \\(f_2 = 8\\).",
          "Mode \\(= 5 + \\dfrac{5}{24 - 15} \\times 5 = 5 + \\dfrac{25}{9}\\).",
        ],
        answer: "about 7.78",
      },
      practiceSet: [
        {
          prompt: "The modal class is 40-48 with \\(f_1 = 20\\); the class before it has frequency 14 and the class after it 12. Find the mode.",
          answer: "\\(40 + \\dfrac{6}{14} \\times 8 = 40 + \\dfrac{24}{7} \\approx 43.43\\)",
        },
      ],
      pyqExampleId: "bcf603e3-c8a7-4da1-99ea-15fb2f4c035f",
      traps: [
        {
          title: "Swapping f₀ and f₂",
          body: "f₀ is the class BEFORE the modal class and f₂ the class AFTER it. In the worked example f₀ = 11 and f₂ = 13; swapping them changes the top of the fraction from 10 to 8 and the answer to about 34.44.",
        },
        {
          title: "Writing the highest frequency as the mode",
          body: "The highest frequency only picks the modal class. The mode is a value inside that class, found by the formula.",
        },
        {
          title: "A wrong bottom line",
          body: "The bottom is 2f₁ − f₀ − f₂. A mode that falls outside the modal class tells you the bottom line or l is wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmst-empirical-median",
      name: "The empirical relation between the three averages",
      intuition:
        "For most tables that are only a little lopsided, the mean, median and mode keep a near fixed pattern. If you know two of them, the relation gives the third without any table.",
      definition:
        "- **Empirical relation:** \\(3\\,\\text{Median} = \\text{Mode} + 2\\,\\text{Mean}\\).\n" +
        "- The same relation written for the mode: \\(\\text{Mode} = 3\\,\\text{Median} - 2\\,\\text{Mean}\\).\n" +
        "- For the median: \\(\\text{Median} = \\dfrac{\\text{Mode} + 2\\,\\text{Mean}}{3}\\).\n" +
        "- Put the numbers in the form you remember, then solve for the one that is missing.",
      formula: {
        label: "Empirical relation",
        latex: "3\\,\\text{Median} = \\text{Mode} + 2\\,\\text{Mean}",
      },
      authoredExample: {
        prompt: "The mean of a distribution is 45 and its median is 42. Find its mode.",
        steps: [
          "\\(\\text{Mode} = 3\\,\\text{Median} - 2\\,\\text{Mean}\\).",
          "\\(= 3 \\times 42 - 2 \\times 45 = 126 - 90 = 36\\).",
        ],
        answer: "36",
      },
      selfCheckExample: {
        prompt: "The mode of a distribution is 30 and its mean is 36. Find its median.",
        steps: ["\\(3\\,\\text{Median} = 30 + 72 = 102\\)."],
        answer: "34",
      },
      practiceSet: [
        {
          prompt: "In a distribution the mean and the median are both 25. Find the mode.",
          answer: "\\(3 \\times 25 - 2 \\times 25 = 25\\)",
        },
      ],
      pyqExampleId: "8119f2e1-6874-4767-ae56-f1e915a1028a",
      traps: [
        {
          title: "Putting the 2 on the wrong average",
          body: "The 2 goes with the MEAN and the 3 with the MEDIAN. Writing 3 Mean = Mode + 2 Median gives a wrong answer that is often printed as an option.",
        },
      ],
    },
  ],
};
