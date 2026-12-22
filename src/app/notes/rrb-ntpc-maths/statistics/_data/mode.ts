import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_ST_MODE_NOTE: SubtopicNote = {
  subtopicName: "Mode of Lists and Frequency Tables",
  title: "Mode of Lists and Frequency Tables",
  oneLineDefinition:
    "The mode is the value that occurs most often; in a grouped table it is estimated inside the class with the highest frequency.",
  whyItMatters:
    "Twelve questions in the bank. Two are EASY counting questions on a list or a table of values. The other ten are grouped tables, and eight of those are the same job: find the modal class and put four numbers into one formula. The last two test the details: classes printed with gaps, and a missing frequency worked back from a given mode.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbstmo-raw",
      name: "Mode of a list or a table of values",
      intuition:
        "The mode is the most popular value: the shoe size a shop sells most, the score most students got. You do not add or divide anything, you only count.",
      definition:
        "- **List:** count how many times each value appears. The value with the largest count is the mode.\n" +
        "- **Table of values:** the mode is the value in the x row above the largest frequency.\n" +
        "- A list can have two modes (two values tie for the largest count), or none worth naming if every value appears once.\n" +
        "- **Speed move:** in a sorted list, repeats sit side by side, so scan for the longest run instead of tallying every value.",
      authoredExample: {
        prompt: "Find the mode of 3, 8, 5, 8, 2, 5, 8, 9, 5, 8.",
        steps: [
          "Counts: 8 appears 4 times, 5 appears 3 times, and 2, 3 and 9 appear once each.",
          "The largest count is 4, for the value 8.",
        ],
        answer: "8",
      },
      selfCheckExample: {
        prompt:
          "A shop's sales of shoes are shown below. Find the modal shoe size.\n\n| Size | 5 | 6 | 7 | 8 | 9 |\n|---|---|---|---|---|---|\n| Pairs sold | 4 | 11 | 15 | 9 | 3 |",
        steps: ["The largest frequency is 15.", "It belongs to size 7."],
        answer: "Size 7",
      },
      practiceSet: [
        { prompt: "Find the mode of 12, 15, 12, 18, 15, 12, 20.", answer: "12 (three times)" },
        {
          prompt: "The values 40, 50, 60 and 70 have frequencies 9, 14, 6 and 11. Find the mode.",
          answer: "50",
        },
        { prompt: "Find the modes of 2, 3, 3, 4, 4, 5.", answer: "3 and 4 (each appears twice)" },
      ],
      pyqExampleId: "6060f05d-a9b3-4754-a056-259e8e05a7c0",
      traps: [
        {
          title: "Giving the frequency instead of the value",
          body:
            "The mode is a value of the data, such as a height or a score. The largest frequency only tells you where to look; it is not the answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbstmo-formula",
      name: "Mode of grouped data",
      intuition:
        "The modal class is the busiest class, but where inside it does the peak sit? It leans towards whichever neighbour is busier. The formula measures that lean using the two neighbouring frequencies.",
      definition:
        "- The **modal class** is the class with the highest frequency.\n" +
        "- \\(l\\) is its lower limit, \\(h\\) its width, \\(f_1\\) its frequency, \\(f_0\\) the frequency of the class **before** it and \\(f_2\\) the frequency of the class **after** it.\n" +
        "- If the modal class is the first class, take \\(f_0 = 0\\); if it is the last, take \\(f_2 = 0\\).\n" +
        "- **Speed move (lean test):** the mode is below the middle of the modal class when \\(f_0 > f_2\\), above it when \\(f_2 > f_0\\), and exactly at the middle when they are equal. This often leaves only one or two options standing before you calculate.",
      formula: {
        label: "Mode of grouped data",
        latex: "\\text{Mode} = l + \\frac{f_1 - f_0}{2f_1 - f_0 - f_2} \\times h",
        symbols: [
          { symbol: "\\(l\\)", meaning: "lower limit of the modal class" },
          { symbol: "\\(f_1\\)", meaning: "frequency of the modal class" },
          { symbol: "\\(f_0\\)", meaning: "frequency of the class before it" },
          { symbol: "\\(f_2\\)", meaning: "frequency of the class after it" },
          { symbol: "\\(h\\)", meaning: "width of the modal class" },
        ],
      },
      authoredExample: {
        prompt:
          "Find the mode, correct to two decimal places.\n\n| Class | 0-10 | 10-20 | 20-30 | 30-40 | 40-50 |\n|---|---|---|---|---|---|\n| Frequency | 6 | 11 | 19 | 15 | 5 |",
        steps: [
          "Modal class 20-30: \\(l = 20\\), \\(f_1 = 19\\), \\(f_0 = 11\\), \\(f_2 = 15\\), \\(h = 10\\).",
          "Lean test: \\(f_2 > f_0\\), so the mode is above 25.",
          "Mode \\(= 20 + \\frac{19 - 11}{38 - 11 - 15} \\times 10 = 20 + \\frac{8}{12} \\times 10 = 20 + 6.67 = 26.67\\).",
        ],
        answer: "26.67",
      },
      selfCheckExample: {
        prompt:
          "Find the mode, correct to two decimal places.\n\n| Class | 5-15 | 15-25 | 25-35 | 35-45 |\n|---|---|---|---|---|\n| Frequency | 7 | 16 | 12 | 4 |",
        steps: [
          "Modal class 15-25: \\(f_1 = 16\\), \\(f_0 = 7\\), \\(f_2 = 12\\).",
          "Mode \\(= 15 + \\frac{9}{32 - 7 - 12} \\times 10 = 15 + \\frac{90}{13} = 15 + 6.92 = 21.92\\).",
        ],
        answer: "21.92",
      },
      practiceSet: [
        {
          prompt: "The classes 100-120, 120-140, 140-160 and 160-180 have frequencies 8, 14, 20 and 10. Find the mode.",
          answer: "\\(140 + \\frac{6}{16} \\times 20 = 147.5\\)",
        },
        {
          prompt: "The classes 0-4, 4-8, 8-12 and 12-16 have frequencies 3, 9, 5 and 2. Find the mode.",
          answer: "\\(4 + \\frac{6}{10} \\times 4 = 6.4\\)",
        },
        {
          prompt: "The classes 10-20, 20-30 and 30-40 have frequencies 12, 8 and 3. Find the mode.",
          answer: "First class is modal, \\(f_0 = 0\\): \\(10 + \\frac{12}{16} \\times 10 = 17.5\\)",
        },
      ],
      pyqExampleId: "375fed83-2212-40d6-89f2-36e53455f82d",
      traps: [
        {
          title: "Swapping the two neighbours",
          body:
            "\\(f_0\\) is the class before the modal class and \\(f_2\\) the class after it. Swapping them changes the top of the fraction, and the wrong answer usually sits among the options.",
        },
        {
          title: "Choosing the modal class by position",
          body:
            "The modal class is the one with the highest frequency, wherever it sits in the table. It is not the middle class, and it is not the class with the largest class mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbstmo-reverse",
      name: "Classes with gaps, and a missing frequency from the mode",
      intuition:
        "Classes like 35-44, 45-54 leave a gap between 44 and 45. Before using the formula, close the gap by moving each limit half a unit, so the classes touch. And when the mode is given, the same formula works backwards to find a hidden frequency.",
      definition:
        "- **Gapped classes:** find the gap between one class's upper limit and the next class's lower limit (usually 1). Subtract half of it from each lower limit and add half to each upper limit. So 45-54 becomes 44.5-54.5, with width 10.\n" +
        "- Use the new lower boundary as \\(l\\) and the new width as \\(h\\).\n" +
        "- **Missing frequency from the mode:** the given mode tells you the modal class (the class it falls in). Put every known number into the formula, keep the unknown as a letter, and solve.\n" +
        "- Check that your answer keeps the modal class the busiest one. If it does not, the answer is wrong.",
      authoredExample: {
        prompt:
          "Find the mode.\n\n| Class | 20-29 | 30-39 | 40-49 | 50-59 |\n|---|---|---|---|---|\n| Frequency | 5 | 12 | 18 | 9 |",
        steps: [
          "The classes have a gap of 1, so the modal class 40-49 becomes 39.5-49.5, with \\(l = 39.5\\) and \\(h = 10\\).",
          "\\(f_1 = 18\\), \\(f_0 = 12\\), \\(f_2 = 9\\).",
          "Mode \\(= 39.5 + \\frac{6}{36 - 21} \\times 10 = 39.5 + 4 = 43.5\\).",
        ],
        answer: "43.5",
      },
      selfCheckExample: {
        prompt:
          "The mode of this distribution is 24. Find k.\n\n| Class | 0-10 | 10-20 | 20-30 | 30-40 |\n|---|---|---|---|---|\n| Frequency | 5 | 8 | 12 | k |",
        steps: [
          "24 lies in 20-30, so \\(l = 20\\), \\(f_1 = 12\\), \\(f_0 = 8\\), \\(f_2 = k\\).",
          "\\(24 = 20 + \\frac{4}{24 - 8 - k} \\times 10\\), so \\(4 = \\frac{40}{16 - k}\\) and \\(16 - k = 10\\).",
          "\\(k = 6\\). Check: 12 is still the highest frequency.",
        ],
        answer: "k = 6",
      },
      practiceSet: [
        {
          prompt: "The classes 1-5, 6-10, 11-15 and 16-20 have frequencies 4, 10, 7 and 3. Find the mode, correct to two decimal places.",
          answer: "Boundaries 5.5 to 10.5: \\(5.5 + \\frac{6}{9} \\times 5 = 8.83\\)",
        },
        {
          prompt:
            "The classes 10-20, 20-30, 30-40 and 40-50 have frequencies 3, p, 15 and 9, and the mode is 36. Find p.",
          answer: "\\(6(21 - p) = 10(15 - p)\\), so \\(p = 6\\)",
        },
        {
          prompt: "For the classes 50-59, 60-69 and 70-79, what are the lower boundary and the width of the class 60-69?",
          answer: "Lower boundary 59.5, width 10",
        },
      ],
      pyqExampleId: "b1d63501-180a-4c52-98c4-0c7fbf675360",
      traps: [
        {
          title: "Using the printed lower limit of a gapped class",
          body:
            "When classes are printed as 55-64, 65-74, the lower boundary of 55-64 is 54.5, not 55. Using 55 moves the mode up by half a unit, and that wrong value is often an option.",
        },
        {
          title: "Taking the width of a gapped class as 9",
          body:
            "The class 30-39 looks 9 wide, but after the gaps are closed it runs from 29.5 to 39.5, so its width is 10.",
        },
      ],
    },
  ],
};
