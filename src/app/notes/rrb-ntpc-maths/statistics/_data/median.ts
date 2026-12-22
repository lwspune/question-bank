import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_ST_MEDIAN_NOTE: SubtopicNote = {
  subtopicName: "Median of Lists and Frequency Tables",
  title: "Median of Lists and Frequency Tables",
  oneLineDefinition:
    "The median is the middle value once the data is in order: half the values lie at or below it and half at or above it.",
  whyItMatters:
    "Seven questions in the bank, each from a different shift. Four are EASY: sort a list or run down a frequency table and pick the middle. The other three are grouped tables that need the median formula, and one of them has classes of different widths, which is where most students slip.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbstmd-list",
      name: "Median of a list or a frequency table of values",
      intuition:
        "Line the values up from smallest to largest and stand in the middle of the line. With an odd count one value stands there; with an even count two values share the middle, and the median is halfway between them.",
      definition:
        "- **Sort first.** The middle of an unsorted list means nothing.\n" +
        "- \\(n\\) odd: the median is the \\(\\left(\\frac{n + 1}{2}\\right)\\)th value.\n" +
        "- \\(n\\) even: the median is the mean of the \\(\\left(\\frac{n}{2}\\right)\\)th and \\(\\left(\\frac{n}{2} + 1\\right)\\)th values.\n" +
        "- **Frequency table of values:** keep a running total of the frequencies (the cumulative frequency). The median is the value where the running total first reaches the middle position.\n" +
        "- **Speed move:** you only need the values near the middle. Count in from both ends instead of rewriting the whole list.",
      formula: {
        label: "Position of the median",
        latex:
          "n \\text{ odd: } \\left(\\tfrac{n+1}{2}\\right)^{\\text{th}} \\text{ value} \\qquad n \\text{ even: mean of the } \\left(\\tfrac{n}{2}\\right)^{\\text{th}} \\text{ and } \\left(\\tfrac{n}{2}+1\\right)^{\\text{th}} \\text{ values}",
      },
      authoredExample: {
        prompt: "Find the median of 34, 19, 27, 41, 22, 30, 38, 25.",
        steps: [
          "Sorted: 19, 22, 25, 27, 30, 34, 38, 41.",
          "There are 8 values, an even count, so take the 4th and 5th: 27 and 30.",
          "Median \\(= \\frac{27 + 30}{2} = 28.5\\).",
        ],
        answer: "28.5",
      },
      selfCheckExample: {
        prompt:
          "Find the median of this distribution.\n\n| x | 2 | 3 | 4 | 5 | 6 |\n|---|---|---|---|---|---|\n| f | 3 | 7 | 9 | 6 | 5 |",
        steps: [
          "\\(N = 30\\), so the middle is the 15th and 16th values.",
          "Running totals: 3, 10, 19, 25, 30. Both the 15th and the 16th fall where the total passes 10 and reaches 19, at \\(x = 4\\).",
        ],
        answer: "4",
      },
      practiceSet: [
        { prompt: "Find the median of 13, 8, 21, 17, 5, 11, 19.", answer: "Sorted, the 4th of 7 values: 13" },
        { prompt: "Find the median of 6, 9, 14, 3, 12, 10.", answer: "\\(\\frac{9 + 10}{2} = 9.5\\)" },
        {
          prompt: "The list 4, 7, 9, 12, 15 has median 9. The value 20 is added to it. What is the new median?",
          answer: "Six values now: \\(\\frac{9 + 12}{2} = 10.5\\)",
        },
        {
          prompt: "The values 1, 2, 3 and 4 have frequencies 5, 8, 6 and 3. Find the median.",
          answer: "\\(N = 22\\); the 11th and 12th values are both 2",
        },
      ],
      pyqExampleId: "37171af7-16c0-459b-a5af-6d958bc62ae4",
      traps: [
        {
          title: "Taking the middle of the list as printed",
          body:
            "A list is often printed out of order. The median is the middle value after sorting, and the value that happens to sit in the middle of the printed list is a common wrong option.",
        },
        {
          title: "Using one middle value for an even count",
          body:
            "With 12 values there is no single middle value: the median is the mean of the 6th and 7th. Picking only the 6th or only the 7th gives a wrong answer whenever they differ.",
        },
        {
          title: "Picking the middle column of a table",
          body:
            "In a frequency table the middle position is found from the running total of the frequencies, not by choosing the value printed in the middle of the x row.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbstmd-grouped",
      name: "Median of grouped data",
      intuition:
        "In a grouped table you can find the class that holds the middle value, but not the exact value. The formula assumes the values in that class are spread evenly across it, and walks the right share of the way into the class.",
      definition:
        "- Find \\(N = \\sum f\\) and the middle position \\(\\frac{N}{2}\\).\n" +
        "- Write the running totals. The **median class** is the first class whose running total reaches \\(\\frac{N}{2}\\).\n" +
        "- \\(l\\) is its lower limit, \\(f\\) its frequency, \\(h\\) its width, and \\(cf\\) the running total of the class **before** it.\n" +
        "- Read \\(h\\) from the median class itself: in a table with unequal classes, the width changes from class to class.\n" +
        "- **Speed move:** the answer must lie inside the median class. Cross out every option outside it before you calculate.",
      formula: {
        label: "Median of grouped data",
        latex: "\\text{Median} = l + \\frac{\\frac{N}{2} - cf}{f} \\times h",
        symbols: [
          { symbol: "\\(l\\)", meaning: "lower limit of the median class" },
          { symbol: "\\(cf\\)", meaning: "running total of the classes before it" },
          { symbol: "\\(f\\)", meaning: "frequency of the median class" },
          { symbol: "\\(h\\)", meaning: "width of the median class" },
        ],
      },
      authoredExample: {
        prompt:
          "Find the median of this distribution.\n\n| Class | 0-20 | 20-40 | 40-60 | 60-80 | 80-100 |\n|---|---|---|---|---|---|\n| Frequency | 7 | 13 | 20 | 6 | 4 |",
        steps: [
          "\\(N = 50\\), so \\(\\frac{N}{2} = 25\\).",
          "Running totals: 7, 20, 40, 46, 50. The total first reaches 25 in the class 40-60.",
          "\\(l = 40\\), \\(cf = 20\\), \\(f = 20\\), \\(h = 20\\).",
          "Median \\(= 40 + \\frac{25 - 20}{20} \\times 20 = 40 + 5 = 45\\).",
        ],
        answer: "45",
      },
      selfCheckExample: {
        prompt:
          "Find the median.\n\n| Class | 10-20 | 20-30 | 30-40 | 40-50 |\n|---|---|---|---|---|\n| Frequency | 4 | 10 | 8 | 2 |",
        steps: [
          "\\(N = 24\\), \\(\\frac{N}{2} = 12\\). Running totals: 4, 14, 22, 24, so the median class is 20-30.",
          "Median \\(= 20 + \\frac{12 - 4}{10} \\times 10 = 28\\).",
        ],
        answer: "28",
      },
      practiceSet: [
        {
          prompt: "The classes 0-5, 5-10, 10-15 and 15-20 have frequencies 2, 6, 9 and 3. Find the median.",
          answer: "Median class 10-15: \\(10 + \\frac{10 - 8}{9} \\times 5 \\approx 11.11\\)",
        },
        {
          prompt:
            "In a grouped table N is 60, the median class is 30-40, the running total of the classes before it is 22 and its own frequency is 16. Find the median.",
          answer: "\\(30 + \\frac{30 - 22}{16} \\times 10 = 35\\)",
        },
        {
          prompt: "The classes 0-10, 10-40 and 40-50 have frequencies 5, 12 and 3. Find the median.",
          answer: "Median class 10-40, width 30: \\(10 + \\frac{10 - 5}{12} \\times 30 = 22.5\\)",
        },
      ],
      pyqExampleId: "d28e20e5-1fa1-43cf-b23e-4087ea7b7744",
      traps: [
        {
          title: "Using the median class's own running total",
          body:
            "In the formula, cf is the running total of the classes before the median class. Using the running total that includes the median class makes the bracket negative or too small.",
        },
        {
          title: "Taking the width as 10 out of habit",
          body:
            "When the classes have different widths, h is the width of the median class only. A class 30-60 has width 30, and using 10 there pulls the answer too close to the lower limit.",
        },
      ],
    },
  ],
};
