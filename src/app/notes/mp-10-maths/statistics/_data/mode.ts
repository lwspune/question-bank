import type { SubtopicNote } from "@/app/notes/_types";

export const MT_MA_ST_MODE_NOTE: SubtopicNote = {
  subtopicName: "Mode of Grouped Data",
  title: "Mode of Grouped Data: Finding the Most Common Value",
  oneLineDefinition:
    "The mode is the value that occurs most often; in grouped data it lies in the modal class, the class with the highest frequency, and a formula fixes it inside that class.",
  whyItMatters:
    "6 questions. Four were 4-mark questions finding the mode of a table: the lifetimes of electrical components (2023 and 2024), family size in a locality (2025) and the ages of hospital patients (2026). The two objective parts asked whether the mean is the value that occurs most often (2024, false) and the name of the class of maximum frequency (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtmst-averages",
      name: "Mean, median, mode and the modal class",
      intuition:
        "The three averages answer three different questions. The mean shares the total out equally, the median is the middle value, and the mode is the most common one. Keep the words apart and the one-mark parts are easy.",
      definition:
        "- **Mode:** the value among the observations that occurs most often.\n" +
        "- **Modal class:** in grouped data, the class with the maximum frequency. The mode lies inside it.\n" +
        "- A one-word answer wants the name of the term; a true or false wants you to spot which term the sentence really describes.",
      table: {
        columns: ["Term", "What it is", "How you find it"],
        rows: [
          {
            cells: ["Mean", "The total of all the values shared out equally", "Sum of f times x divided by the sum of f"],
          },
          {
            cells: ["Median", "The middle value when the data are in order", "From the class where the middle observation falls"],
          },
          {
            cells: ["Mode", "The value that occurs most often", "By the mode formula, inside the modal class"],
            noteAmber: "Board 2024 asked true or false: the mean is the value that occurs most often. False: that is the mode.",
            pyqExampleId: "34f97e11-347b-4656-adcb-d48ce6764fc6",
          },
          {
            cells: ["Modal class", "The class with the maximum frequency", "Pick the largest number in the frequency row and write its class"],
            noteAmber: "Board 2026 asked what the class of maximum frequency is called.",
            pyqExampleId: "afc771be-1940-4b9c-9903-0aa2881de47b",
          },
        ],
      },
      practiceSet: [
        { prompt: "Classes 2-4, 4-6, 6-8, 8-10 have frequencies 9, 15, 13, 5. Write the modal class.", answer: "4-6" },
        { prompt: "True or false: the modal class is always the middle class of a table.", answer: "False. It is the class with the highest frequency, wherever it sits." },
        { prompt: "Which average tells a shop the shirt size it sells most often?", answer: "The mode" },
      ],
      pyqExampleId: "afc771be-1940-4b9c-9903-0aa2881de47b",
      traps: [
        {
          title: "Writing the frequency instead of the class",
          body: "For frequencies 9, 15, 13, 5 the modal class is 4-6, not 15. The question asks for a class.",
        },
        {
          title: "Mixing up mean and mode",
          body: "The value that occurs most often is the mode. A sentence that gives this to the mean or the median is false.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtmst-mode-formula",
      name: "The mode formula",
      intuition:
        "The mode sits inside the modal class, pulled towards the bigger of its two neighbours. The formula compares how far the modal class rises above the class before it and the class after it.",
      definition:
        "- Find the modal class first: the class with the highest frequency.\n" +
        "- \\(l\\) = lower limit of the modal class, \\(h\\) = class size.\n" +
        "- \\(f_1\\) = frequency of the modal class, \\(f_0\\) = of the class before it, \\(f_2\\) = of the class after it.\n" +
        "- If the modal class is the first class, \\(f_0 = 0\\); if it is the last, \\(f_2 = 0\\).\n" +
        "- Write the values of \\(l, h, f_1, f_0, f_2\\) on a line before you put them in.",
      formula: {
        label: "Mode of grouped data",
        latex: "\\text{Mode} = l + \\left(\\frac{f_1 - f_0}{2f_1 - f_0 - f_2}\\right) \\times h",
      },
      authoredExample: {
        prompt: "Find the mode: classes 30-35, 35-40, 40-45, 45-50, 50-55 with frequencies 4, 9, 18, 12, 7.",
        steps: [
          "The highest frequency is 18, so the modal class is 40-45.",
          "\\(l = 40\\), \\(h = 5\\), \\(f_1 = 18\\), \\(f_0 = 9\\), \\(f_2 = 12\\).",
          "Mode \\(= 40 + \\dfrac{18 - 9}{36 - 9 - 12} \\times 5 = 40 + \\dfrac{9}{15} \\times 5\\).",
          "\\(= 40 + 3 = 43\\).",
        ],
        answer: "43",
      },
      selfCheckExample: {
        prompt: "Find the mode: classes 0-4, 4-8, 8-12, 12-16 with frequencies 16, 9, 7, 3.",
        steps: [
          "The modal class is 0-4, the first class, so \\(f_0 = 0\\).",
          "\\(l = 0\\), \\(h = 4\\), \\(f_1 = 16\\), \\(f_2 = 9\\).",
          "Mode \\(= 0 + \\dfrac{16 - 0}{32 - 0 - 9} \\times 4 = \\dfrac{64}{23}\\).",
        ],
        answer: "about 2.78",
      },
      practiceSet: [
        { prompt: "The modal class 60-75 has \\(f_1 = 24\\); the class before it has 15 and the class after it 18. Find the mode.", answer: "\\(60 + \\dfrac{9}{15} \\times 15 = 69\\)" },
        { prompt: "Family sizes 0-2, 2-4, 4-6 have frequencies 9, 13, 5. Find the mode.", answer: "\\(2 + \\dfrac{4}{12} \\times 2 = \\dfrac{8}{3} \\approx 2.67\\)" },
        { prompt: "In the mode formula, if \\(f_0 = f_2\\), where does the mode lie in the modal class?", answer: "Exactly at its middle" },
      ],
      pyqExampleId: "2805ed07-7e32-4f64-9658-9e545161e279",
      traps: [
        {
          title: "Swapping f₀ and f₂",
          body: "f₀ belongs to the class before the modal class and f₂ to the class after it. In the worked example f₀ = 9 and f₂ = 12; swapping them gives 42, which is wrong.",
        },
        {
          title: "Using the upper limit as l",
          body: "l is the lower limit of the modal class. Check the answer lies inside the modal class: 43 lies in 40-45, so it can be right.",
        },
        {
          title: "Getting the bottom line wrong",
          body: "The denominator is 2f₁ − f₀ − f₂, the same as (f₁ − f₀) + (f₁ − f₂): here 9 + 6 = 15. Writing only f₁ − f₀ − f₂ gives 18 − 9 − 12 = −3 and a mode outside the class.",
        },
        {
          title: "Forgetting f₀ = 0 for the first class",
          body: "When the modal class is the first class there is no class before it, so f₀ = 0. Do not borrow a frequency from the class after it.",
        },
      ],
    },
  ],
};
