import type { SubtopicNote } from "@/app/notes/_types";

export const UT_MA_ST_MODE_NOTE: SubtopicNote = {
  subtopicName: "Mode of Grouped Data",
  title: "Mode of Grouped Data",
  oneLineDefinition:
    "The modal class is the class with the highest frequency, and the mode inside it is found with l + (f₁ − f₀)/(2f₁ − f₀ − f₂) × h.",
  whyItMatters:
    "20 questions. Ten are one-mark MCQs asking for the modal class of a table, and four more use the relation 3 median = mode + 2 mean. The written ones find the mode with the formula, once for family sizes in 20 households and once, with the median, for the ages of hospital patients.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utmst-modal-class",
      name: "The modal class",
      intuition:
        "Mode means the most common. In grouped data that is the class holding the most observations, so read the frequency row and pick the largest.",
      definition:
        "- **Modal class:** the class with the **highest frequency**.\n" +
        "- Write the class, not the frequency.\n" +
        "- If the classes are not in order, find the largest frequency anyway; position does not matter.",
      formula: {
        label: "Modal class",
        latex: "\\text{modal class} = \\text{class with the largest } f",
      },
      authoredExample: {
        prompt: "Classes 10-20, 20-30, 30-40, 40-50, 50-60 have frequencies 5, 9, 14, 11, 6. What is the modal class?",
        steps: ["The largest frequency is 14."],
        answer: "30-40",
      },
      practiceSet: [
        { prompt: "Classes 0-6, 6-12, 12-18 with frequencies 9, 4, 7. Modal class?", answer: "0-6" },
      ],
      pyqExampleId: "c9db4268-3b37-4274-a133-a1427e4b1fa5",
      traps: [
        {
          title: "Answering the frequency",
          body: "The question asks for a class. 14 is a frequency; the answer is the class beside it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utmst-mode-formula",
      name: "Mode by the formula",
      intuition:
        "The mode leans towards whichever neighbouring class is bigger. The formula measures how much taller the modal class is than each neighbour and places the mode that far along the class.",
      definition:
        "- l = lower limit of the modal class, h = class width.\n" +
        "- \\(f_1\\) = frequency of the modal class, \\(f_0\\) = of the class before, \\(f_2\\) = of the class after.\n" +
        "- If the modal class is the first, \\(f_0 = 0\\); if it is the last, \\(f_2 = 0\\).\n" +
        "- For a table of single values written as classes (1-3, 3-5, ...), h is still the width.",
      formula: {
        label: "Mode",
        latex: "\\text{Mode} = l + \\frac{f_1 - f_0}{2f_1 - f_0 - f_2} \\times h",
      },
      authoredExample: {
        prompt: "Find the mode: classes 10-20, 20-30, 30-40, 40-50, 50-60 with frequencies 5, 9, 14, 11, 6.",
        steps: [
          "Modal class 30-40: l = 30, f₁ = 14, f₀ = 9, f₂ = 11, h = 10.",
          "\\(30 + \\dfrac{14 - 9}{28 - 9 - 11} \\times 10 = 30 + \\dfrac{5}{8} \\times 10\\).",
        ],
        answer: "36.25",
      },
      selfCheckExample: {
        prompt: "Find the mode: classes 0-5, 5-10, 10-15, 15-20 with frequencies 3, 8, 12, 7.",
        steps: [
          "l = 10, f₁ = 12, f₀ = 8, f₂ = 7, h = 5.",
          "\\(10 + \\dfrac{4}{24 - 15} \\times 5 = 10 + \\dfrac{20}{9}\\).",
        ],
        answer: "about 12.22",
      },
      practiceSet: [
        { prompt: "Classes 0-20, 20-40, 40-60, 60-80 with frequencies 6, 10, 16, 8. Mode?", answer: "\\(40 + \\dfrac{6}{14} \\times 20 \\approx 48.57\\)" },
      ],
      pyqExampleId: "09f46b7f-aebb-488d-9e2c-0447d0e6720a",
      traps: [
        {
          title: "Mixing up f₀ and f₂",
          body: "f₀ is the class BEFORE the modal class and f₂ the class AFTER. In the numerator only f₀ appears.",
        },
        {
          title: "The modal class's upper limit as l",
          body: "l is the LOWER limit of the modal class. The answer must lie inside that class; if it does not, recheck l and the signs.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utmst-empirical",
      name: "3 Median = Mode + 2 Mean",
      intuition:
        "For a moderately lopsided distribution the three averages sit in a fixed pattern: the median is a third of the way from the mean to the mode. Knowing any two gives the third.",
      definition:
        "- **Empirical relation:** \\(3\\,\\text{Median} = \\text{Mode} + 2\\,\\text{Mean}\\).\n" +
        "- Mode \\(= 3\\,\\text{Median} - 2\\,\\text{Mean}\\).\n" +
        "- Mean \\(= \\dfrac{3\\,\\text{Median} - \\text{Mode}}{2}\\).\n" +
        "- Median \\(= \\dfrac{\\text{Mode} + 2\\,\\text{Mean}}{3}\\).",
      formula: {
        label: "Empirical relation",
        latex: "3\\,\\text{Median} = \\text{Mode} + 2\\,\\text{Mean}",
      },
      authoredExample: {
        prompt: "The mean of a distribution is 30 and its median is 28. Find the mode.",
        steps: ["Mode \\(= 3(28) - 2(30) = 84 - 60\\)."],
        answer: "24",
      },
      selfCheckExample: {
        prompt: "The mode is 15 and the median is 18. Find the mean.",
        steps: ["Mean \\(= \\dfrac{3(18) - 15}{2} = \\dfrac{39}{2}\\)."],
        answer: "19.5",
      },
      practiceSet: [
        { prompt: "Mean 20, mode 14. Median?", answer: "\\(\\dfrac{14 + 40}{3} = 18\\)" },
      ],
      pyqExampleId: "8ea1e46b-1bab-444c-b6a1-494b366d70fa",
      traps: [
        {
          title: "The 2 on the wrong average",
          body: "The 3 goes with the median and the 2 with the mean. Writing 3 mean = mode + 2 median gives a wrong option that is always offered.",
        },
      ],
    },
  ],
};
