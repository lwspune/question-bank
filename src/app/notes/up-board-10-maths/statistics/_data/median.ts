import type { SubtopicNote } from "@/app/notes/_types";

export const UT_MA_ST_MEDIAN_NOTE: SubtopicNote = {
  subtopicName: "Median of Grouped Data",
  title: "Median of Grouped Data",
  oneLineDefinition:
    "The median class is the first class whose cumulative frequency passes n/2, and the median inside it is l + (n/2 − cf)/f × h.",
  whyItMatters:
    "24 questions, the busiest page of the chapter. Twelve are one-mark MCQs asking for the median class, and one finds the median from the mode and mean. The written ones find the median of a table, such as the weights of a class, and three work backwards from a given median to missing frequencies.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utmst-median-class",
      name: "The median class",
      intuition:
        "The median is the middle observation. Count up through the classes with a running total and stop at the class where the total first goes past half the observations.",
      definition:
        "- Make the **cumulative frequency** (cf) column: a running total of f.\n" +
        "- Find \\(\\tfrac{n}{2}\\), where n = Σf.\n" +
        "- The **median class** is the first class whose cf is **greater than** \\(\\tfrac{n}{2}\\).",
      formula: {
        label: "Median class",
        latex: "\\text{first class with } cf > \\tfrac{n}{2}",
      },
      authoredExample: {
        prompt: "Classes 0-10, 10-20, 20-30, 30-40, 40-50 have frequencies 4, 6, 10, 8, 2. What is the median class?",
        steps: [
          "n = 30, so \\(\\tfrac{n}{2} = 15\\).",
          "cf: 4, 10, 20, 28, 30. The first cf above 15 is 20.",
        ],
        answer: "20-30",
      },
      practiceSet: [
        { prompt: "Classes 0-5, 5-10, 10-15 with frequencies 7, 2, 3. Median class?", answer: "0-5 (n/2 = 6, and cf 7 already passes it)" },
      ],
      pyqExampleId: "feef46db-9602-41f9-8eb3-a7e11835d46f",
      traps: [
        {
          title: "Taking the modal class",
          body: "The class with the biggest frequency is the modal class. The median class comes from the running total, and the two are often different.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utmst-median-formula",
      name: "Median by the formula",
      intuition:
        "By the start of the median class, cf observations are already counted. We need n/2 − cf more, out of the f in this class, so we move that fraction of the width h into the class.",
      definition:
        "- l = lower limit of the median class, h = its width.\n" +
        "- cf = cumulative frequency of the class **before** the median class.\n" +
        "- f = frequency of the median class.\n" +
        "- If the mode and mean are known instead, use 3 Median = Mode + 2 Mean from the mode page.",
      formula: {
        label: "Median",
        latex: "\\text{Median} = l + \\frac{\\tfrac{n}{2} - cf}{f} \\times h",
      },
      authoredExample: {
        prompt: "Find the median: classes 0-10, 10-20, 20-30, 30-40, 40-50 with frequencies 4, 6, 10, 8, 2.",
        steps: [
          "Median class 20-30: l = 20, cf = 10, f = 10, h = 10, \\(\\tfrac{n}{2} = 15\\).",
          "\\(20 + \\dfrac{15 - 10}{10} \\times 10\\).",
        ],
        answer: "25",
      },
      selfCheckExample: {
        prompt: "Find the median: classes 0-6, 6-12, 12-18, 18-24 with frequencies 2, 5, 8, 5.",
        steps: [
          "n = 20, \\(\\tfrac{n}{2} = 10\\); cf 2, 7, 15, so the median class is 12-18.",
          "\\(12 + \\dfrac{10 - 7}{8} \\times 6 = 12 + 2.25\\).",
        ],
        answer: "14.25",
      },
      practiceSet: [
        { prompt: "Classes 50-60, 60-70, 70-80, 80-90 with frequencies 5, 10, 15, 10. Median?", answer: "\\(70 + \\dfrac{20 - 15}{15} \\times 10 \\approx 73.33\\)" },
      ],
      pyqExampleId: "c582065f-05bb-479b-bdf4-5dacd9d21db6",
      traps: [
        {
          title: "cf of the median class itself",
          body: "cf in the formula is the running total BEFORE the median class. Using the median class's own cf gives an answer below its lower limit.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utmst-median-missing",
      name: "Missing frequencies from a given median",
      intuition:
        "The given median tells you which class is the median class. Write the formula with the unknown inside cf or n, and solve the linear equation.",
      definition:
        "- The given median lies in a class: that is the median class.\n" +
        "- Write n and the cf before it in terms of the unknowns.\n" +
        "- If n is also given and two frequencies are missing, the total gives a second equation.\n" +
        "- Check afterwards that n/2 really falls in that class.",
      formula: {
        label: "Equation from the median",
        latex: "\\text{Median} = l + \\frac{\\tfrac{n}{2} - cf}{f} \\times h",
      },
      authoredExample: {
        prompt: "The median of the data is 23. Find x. Classes 0-10, 10-20, 20-30, 30-40 with frequencies 5, x, 10, 5.",
        steps: [
          "23 lies in 20-30: l = 20, f = 10, cf = 5 + x, n = 20 + x.",
          "\\(23 = 20 + \\dfrac{\\tfrac{20 + x}{2} - (5 + x)}{10} \\times 10\\), so \\(3 = 5 - \\tfrac{x}{2}\\).",
          "x = 4. Check: n = 24, n/2 = 12, cf before is 9 and after is 19. ✓",
        ],
        answer: "x = 4",
      },
      practiceSet: [
        { prompt: "In the example above, what would x be if the median were 22?", answer: "\\(2 = 5 - \\tfrac{x}{2}\\), so x = 6" },
      ],
      pyqExampleId: "37c969a6-b220-4e49-9cb6-a1d068cd1648",
      traps: [
        {
          title: "Forgetting the unknown in n",
          body: "A missing frequency changes n as well as cf. Leave it out of n and n/2 is wrong from the start.",
        },
      ],
    },
  ],
};
