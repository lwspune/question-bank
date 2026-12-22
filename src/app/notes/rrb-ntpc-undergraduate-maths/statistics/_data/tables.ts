import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_ST_TABLES_NOTE: SubtopicNote = {
  subtopicName: "Frequency Tables and Grouped Data",
  title: "Frequency Tables and Grouped Data",
  oneLineDefinition:
    "A frequency table lists each value or class with how many times it occurs; the mean comes from the sum of f times x over the sum of f, and the median and mode of classes come from two standard formulas.",
  whyItMatters:
    "Nine questions in the bank give a frequency table, three EASY and six MODERATE, which makes this the harder half of the chapter. Two ask for the mean, two for a missing frequency when the mean is given, three for the median of grouped data (one of them with a missing frequency) and two for the grouped mode. Each formula takes four numbers read off the table, so the marks are lost in reading the wrong row or the wrong class, not in the arithmetic.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrusttb-mean",
      name: "Mean of a frequency table",
      intuition:
        "A frequency of 12 against a value means that value is in the data 12 times. So multiply each value by its frequency to get its share of the total, add the shares, and divide by the total number of items, not by the number of columns.",
      definition:
        "- Make a row of \\(f \\times x\\) under the table. Add it for \\(\\sum fx\\), and add the frequencies for \\(\\sum f\\).\n" +
        "- Mean \\(= \\frac{\\sum fx}{\\sum f}\\).\n" +
        "- **Classes (0-8, 8-16, ...):** use each class mark, the middle of the class: \\(\\frac{\\text{lower} + \\text{upper}}{2}\\). For 8-16 it is 12.\n" +
        "- **Fast route (assumed mean):** pick a middle value A, multiply each gap \\(x - A\\) by its frequency, add, and divide by \\(\\sum f\\). Mean \\(= A + \\frac{\\sum f(x - A)}{\\sum f}\\). The products stay small.\n" +
        "- **Fast route:** if the frequencies are the same on both sides of a middle value (5, 10, 10, 5), the mean is that middle value and nothing needs adding. This only holds when the values are evenly spaced too.",
      formula: {
        label: "Mean of a frequency table",
        latex: "\\bar{x} = \\frac{\\sum fx}{\\sum f} \\qquad \\text{class mark} = \\frac{\\text{lower limit} + \\text{upper limit}}{2}",
        symbols: [
          { symbol: "x", meaning: "a value, or the class mark of a class" },
          { symbol: "f", meaning: "how many times that value or class occurs" },
        ],
      },
      authoredExample: {
        prompt:
          "The number of children in 40 families is shown below. Find the mean number of children per family.\n\n| Children | 0 | 1 | 2 | 3 | 4 |\n|---|---|---|---|---|---|\n| Families | 5 | 12 | 14 | 6 | 3 |",
        steps: [
          "\\(\\sum f = 5 + 12 + 14 + 6 + 3 = 40\\).",
          "\\(\\sum fx = 0 + 12 + 28 + 18 + 12 = 70\\).",
          "Mean \\(= \\frac{70}{40} = 1.75\\).",
          "Check with A = 2: \\(5(-2) + 12(-1) + 0 + 6(1) + 3(2) = -10\\), and \\(2 + \\frac{-10}{40} = 1.75\\).",
        ],
        answer: "1.75 children",
      },
      selfCheckExample: {
        prompt:
          "Find the mean of the distribution below.\n\n| Class | 0-10 | 10-20 | 20-30 | 30-40 |\n|---|---|---|---|---|\n| Frequency | 3 | 8 | 6 | 3 |",
        steps: [
          "Class marks: 5, 15, 25, 35. \\(\\sum f = 20\\).",
          "\\(\\sum fx = 15 + 120 + 150 + 105 = 390\\).",
          "Mean \\(= \\frac{390}{20} = 19.5\\).",
        ],
        answer: "19.5",
      },
      practiceSet: [
        {
          prompt: "Find the mean.\n\n| x | 2 | 4 | 6 | 8 |\n|---|---|---|---|---|\n| f | 3 | 5 | 8 | 4 |",
          answer: "5.3",
          method: "\\(\\sum fx = 106\\), \\(\\sum f = 20\\).",
        },
        { prompt: "Find the class mark of the class 35-47.", answer: "41", method: "\\(\\frac{35 + 47}{2}\\)." },
        {
          prompt: "Find the mean.\n\n| Class | 10-20 | 20-30 | 30-40 | 40-50 |\n|---|---|---|---|---|\n| Frequency | 5 | 10 | 10 | 5 |",
          answer: "30",
          method: "The frequencies mirror about 30; check: \\(\\frac{900}{30} = 30\\).",
        },
        {
          prompt: "Find the mean mark.\n\n| Marks | 50 | 60 | 70 | 80 |\n|---|---|---|---|---|\n| Students | 4 | 6 | 7 | 3 |",
          answer: "64.5",
          method: "With A = 60: \\(-40 + 0 + 70 + 60 = 90\\), and \\(60 + \\frac{90}{20}\\).",
        },
      ],
      pyqExampleId: "d7797969-b1a0-48b0-a726-bcc2f6841a9a",
      traps: [
        {
          title: "Dividing by the number of columns",
          body: "A table with five columns of values and 40 families is divided by 40, the sum of the frequencies. Dividing \\(\\sum fx\\) by 5 gives a number far outside the data.",
        },
        {
          title: "Using a class limit instead of the class mark",
          body: "For the class 8-16 the value to multiply by is 12, its middle. Using 8 or 16 shifts the whole mean down or up by half a class width.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrusttb-missing",
      name: "Missing frequency from the mean",
      intuition:
        "If the mean is known, the values above it and the values below it must balance exactly. So the unknown frequency is whatever makes the pull on one side equal the pull on the other.",
      definition:
        "- **Full method:** write \\(\\sum f\\) and \\(\\sum fx\\) with the unknown in both, set \\(\\frac{\\sum fx}{\\sum f}\\) equal to the given mean, and solve.\n" +
        "- **Fast route (balance):** the frequency-weighted gaps from the true mean add to zero: \\(\\sum f(x - \\bar{x}) = 0\\). Write each gap \\(x - \\bar{x}\\), multiply by its frequency, and solve one short equation.\n" +
        "- **Fast route:** with only two values, a mean exactly halfway between them means the two frequencies are equal.\n" +
        "- **When it breaks:** the gaps add to zero only when measured from the given mean. Gaps from any other value do not balance.\n" +
        "- For classes, use the class marks as x, as for any grouped mean.",
      formula: {
        label: "Balance about the mean",
        latex: "\\sum f(x - \\bar{x}) = 0",
        symbols: [{ symbol: "\\(\\bar{x}\\)", meaning: "the mean given in the question" }],
      },
      authoredExample: {
        prompt:
          "The mean of the data below is 11. Find k.\n\n| x | 5 | 10 | 15 | 20 |\n|---|---|---|---|---|\n| f | 4 | 6 | k | 2 |",
        steps: [
          "Gaps from 11: \\(-6, -1, +4, +9\\).",
          "Balance: \\(4(-6) + 6(-1) + 4k + 2(9) = 0\\), so \\(-12 + 4k = 0\\).",
          "So \\(k = 3\\).",
          "Check: \\(\\sum f = 15\\), \\(\\sum fx = 20 + 60 + 45 + 40 = 165\\), and \\(165 \\div 15 = 11\\).",
        ],
        answer: "3",
      },
      selfCheckExample: {
        prompt: "The values 20 and 30 have frequencies 6 and m, and their mean is 26. Find m.",
        steps: [
          "Gaps from 26: \\(-6\\) and \\(+4\\).",
          "Balance: \\(6(-6) + 4m = 0\\), so \\(m = 9\\).",
          "Check: \\(\\frac{120 + 270}{15} = 26\\).",
        ],
        answer: "9",
      },
      practiceSet: [
        {
          prompt: "The values 8 and 12 have frequencies 7 and q, and their mean is 10. Find q.",
          answer: "7",
          method: "10 is halfway between 8 and 12, so the frequencies are equal.",
        },
        {
          prompt: "The mean of the data below is 24. Find f.\n\n| x | 10 | 20 | 30 | 40 |\n|---|---|---|---|---|\n| Frequency | 3 | 5 | f | 2 |",
          answer: "5",
          method: "\\(3(-14) + 5(-4) + 6f + 2(16) = 0\\), so \\(6f = 30\\).",
        },
        {
          prompt: "The mean of the data below is 1.8. Find p.\n\n| x | 1 | 2 | 3 |\n|---|---|---|---|\n| f | 4 | p | 2 |",
          answer: "4",
          method: "\\(4(-0.8) + 0.2p + 2(1.2) = 0\\), so \\(0.2p = 0.8\\).",
        },
        {
          prompt: "The mean of the distribution below is 7. Find k.\n\n| Class | 0-4 | 4-8 | 8-12 |\n|---|---|---|---|\n| Frequency | 2 | 5 | k |",
          answer: "5",
          method: "Class marks 2, 6, 10: \\(2(-5) + 5(-1) + 3k = 0\\).",
        },
      ],
      pyqExampleId: "bb54c389-ea32-4424-b079-bad265191382",
      traps: [
        {
          title: "Leaving the unknown out of the total frequency",
          body: "If one frequency is f, the total frequency is the known sum plus f. Writing \\(\\sum f = 14\\) instead of \\(14 + f\\) breaks the equation, and the answer it gives matches no option or the wrong one.",
        },
        {
          title: "Balancing about the wrong value",
          body: "The weighted gaps add to zero only about the mean the question gives. Measuring gaps from the middle column or from a round number and setting their sum to zero gives a wrong frequency.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrusttb-median",
      name: "Median of grouped data",
      intuition:
        "The median is the value with half the items below it. A running total of the frequencies shows which class the halfway item falls in, and the formula then walks part of the way into that class.",
      definition:
        "- **Step 1:** Add the frequencies: N. Find \\(\\frac{N}{2}\\).\n" +
        "- **Step 2:** Write the running totals (cumulative frequencies). The median class is the first class whose running total reaches \\(\\frac{N}{2}\\).\n" +
        "- **Step 3:** Read four numbers: l, the lower limit of that class; cf, the running total of the classes BEFORE it; f, its own frequency; h, its width.\n" +
        "- **Step 4:** Median \\(= l + \\frac{\\frac{N}{2} - cf}{f} \\times h\\).\n" +
        "- **Missing frequency:** when the median is given, its value names the median class. Write N and cf with the unknown in them and solve.\n" +
        "- **Fast check:** the answer must lie inside the median class. A value outside it means a wrong cf or a wrong class.",
      formula: {
        label: "Median of grouped data",
        latex: "\\text{Median} = l + \\frac{\\frac{N}{2} - cf}{f} \\times h",
        symbols: [
          { symbol: "l", meaning: "the lower limit of the median class" },
          { symbol: "N", meaning: "the total of all the frequencies" },
          { symbol: "cf", meaning: "the running total of the classes before the median class" },
          { symbol: "f", meaning: "the frequency of the median class" },
          { symbol: "h", meaning: "the width of the class" },
        ],
      },
      authoredExample: {
        prompt:
          "Find the median of the distribution below.\n\n| Class | 10-20 | 20-30 | 30-40 | 40-50 | 50-60 |\n|---|---|---|---|---|---|\n| Frequency | 4 | 9 | 15 | 8 | 4 |",
        steps: [
          "\\(N = 40\\), so \\(\\frac{N}{2} = 20\\). Running totals: 4, 13, 28, 36, 40.",
          "The first total to reach 20 is 28, so the median class is 30-40: \\(l = 30\\), \\(cf = 13\\), \\(f = 15\\), \\(h = 10\\).",
          "Median \\(= 30 + \\frac{20 - 13}{15} \\times 10 = 30 + 4.67 = 34.67\\).",
          "Check: 34.67 lies inside 30-40.",
        ],
        answer: "34.67",
      },
      selfCheckExample: {
        prompt:
          "Find the median of the distribution below.\n\n| Class | 0-5 | 5-10 | 10-15 | 15-20 |\n|---|---|---|---|---|\n| Frequency | 6 | 10 | 8 | 6 |",
        steps: [
          "\\(N = 30\\), \\(\\frac{N}{2} = 15\\). Running totals: 6, 16, 24, 30.",
          "Median class 5-10: \\(l = 5\\), \\(cf = 6\\), \\(f = 10\\), \\(h = 5\\).",
          "Median \\(= 5 + \\frac{15 - 6}{10} \\times 5 = 9.5\\).",
        ],
        answer: "9.5",
      },
      practiceSet: [
        {
          prompt:
            "For the classes 0-10, 10-20, 20-30, 30-40 and 40-50 the running totals of the frequencies are 8, 19, 33, 44 and 50. Which class is the median class?",
          answer: "20-30",
          method: "\\(\\frac{N}{2} = 25\\), and 33 is the first total to reach it.",
        },
        {
          prompt: "Find the median.\n\n| Class | 20-30 | 30-40 | 40-50 | 50-60 |\n|---|---|---|---|---|\n| Frequency | 6 | 12 | 8 | 4 |",
          answer: "37.5",
          method: "\\(\\frac{N}{2} = 15\\); median class 30-40 with \\(cf = 6\\): \\(30 + \\frac{9}{12} \\times 10\\).",
        },
        {
          prompt:
            "A distribution has N = 60. Its median class is 40-48, with frequency 10, and the classes before it hold 22 items. Find the median.",
          answer: "46.4",
          method: "\\(40 + \\frac{30 - 22}{10} \\times 8\\).",
        },
        {
          prompt:
            "The median of the distribution below is 25. Find k.\n\n| Class | 0-10 | 10-20 | 20-30 | 30-40 |\n|---|---|---|---|---|\n| Frequency | 4 | k | 10 | 6 |",
          answer: "2",
          method: "Median class 20-30: \\(5 = \\frac{\\frac{20 + k}{2} - (4 + k)}{10} \\times 10 = 6 - \\frac{k}{2}\\).",
        },
      ],
      pyqExampleId: "3d3c8cbe-1347-42e9-a26f-a115047f9364",
      traps: [
        {
          title: "Taking the tallest class as the median class",
          body: "The class with the biggest frequency is the modal class. The median class is the one where the running total first reaches half of N, and the two are often different classes.",
        },
        {
          title: "Counting the median class into cf",
          body: "cf is the running total of the classes before the median class. When the running totals are 4, 13 and 28 and the third class is the median class, its cf is 13, not 28.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrusttb-mode",
      name: "Mode of grouped data",
      intuition:
        "The mode sits in the class with the biggest frequency, but not at its exact middle. It leans towards whichever neighbouring class is the bigger, and the formula measures how far.",
      definition:
        "- **Step 1:** The modal class is the class with the highest frequency.\n" +
        "- **Step 2:** Read l, the lower limit of the modal class; \\(f_1\\), its frequency; \\(f_0\\), the frequency of the class just before it; \\(f_2\\), the frequency of the class just after it; h, the width.\n" +
        "- **Step 3:** Mode \\(= l + \\frac{f_1 - f_0}{2f_1 - f_0 - f_2} \\times h\\).\n" +
        "- **Fast check:** if \\(f_0 = f_2\\), the mode is the middle of the modal class. If the class before is the bigger neighbour, the mode is in the lower half of the class; if the class after is bigger, in the upper half. This rules out options quickly.\n" +
        "- The answer must lie inside the modal class.",
      formula: {
        label: "Mode of grouped data",
        latex: "\\text{Mode} = l + \\frac{f_1 - f_0}{2f_1 - f_0 - f_2} \\times h",
        symbols: [
          { symbol: "l", meaning: "the lower limit of the modal class" },
          { symbol: "\\(f_1\\)", meaning: "the frequency of the modal class" },
          { symbol: "\\(f_0\\)", meaning: "the frequency of the class before it" },
          { symbol: "\\(f_2\\)", meaning: "the frequency of the class after it" },
          { symbol: "h", meaning: "the width of the class" },
        ],
      },
      authoredExample: {
        prompt:
          "Find the mode of the distribution below.\n\n| Class | 0-20 | 20-40 | 40-60 | 60-80 |\n|---|---|---|---|---|\n| Frequency | 7 | 12 | 20 | 8 |",
        steps: [
          "The modal class is 40-60 (frequency 20): \\(l = 40\\), \\(f_1 = 20\\), \\(f_0 = 12\\), \\(f_2 = 8\\), \\(h = 20\\).",
          "Mode \\(= 40 + \\frac{20 - 12}{40 - 12 - 8} \\times 20 = 40 + \\frac{8}{20} \\times 20 = 48\\).",
          "Check: the class before (12) is bigger than the class after (8), so the mode should be below the middle, 50. It is.",
        ],
        answer: "48",
      },
      selfCheckExample: {
        prompt:
          "Find the mode of the distribution below.\n\n| Class | 10-15 | 15-20 | 20-25 | 25-30 |\n|---|---|---|---|---|\n| Frequency | 3 | 9 | 15 | 6 |",
        steps: [
          "Modal class 20-25: \\(l = 20\\), \\(f_1 = 15\\), \\(f_0 = 9\\), \\(f_2 = 6\\), \\(h = 5\\).",
          "Mode \\(= 20 + \\frac{6}{30 - 9 - 6} \\times 5 = 20 + \\frac{6}{15} \\times 5 = 22\\).",
        ],
        answer: "22",
      },
      practiceSet: [
        {
          prompt: "The classes 0-10, 10-20, 20-30 and 30-40 have frequencies 5, 11, 9 and 4. Which is the modal class?",
          answer: "10-20",
          method: "It has the highest frequency, 11.",
        },
        {
          prompt: "For a modal class with l = 60, h = 10, \\(f_1 = 16\\), \\(f_0 = 10\\) and \\(f_2 = 12\\), find the mode.",
          answer: "66",
          method: "\\(60 + \\frac{6}{32 - 22} \\times 10\\).",
        },
        {
          prompt: "Find the mode.\n\n| Class | 0-6 | 6-12 | 12-18 | 18-24 |\n|---|---|---|---|---|\n| Frequency | 4 | 10 | 7 | 3 |",
          answer: "10",
          method: "\\(6 + \\frac{10 - 4}{20 - 4 - 7} \\times 6 = 6 + 4\\).",
        },
        {
          prompt: "Find the mode.\n\n| Class | 30-40 | 40-50 | 50-60 |\n|---|---|---|---|\n| Frequency | 8 | 14 | 8 |",
          answer: "45",
          method: "\\(f_0 = f_2\\), so the mode is the middle of 40-50.",
        },
      ],
      pyqExampleId: "ef870d95-2b78-4cd0-96ce-9b3ad0528728",
      traps: [
        {
          title: "Swapping the two neighbours",
          body: "\\(f_0\\) belongs to the class before the modal class and \\(f_2\\) to the class after. Swapping them changes the top of the fraction and moves the mode to the wrong side of the class middle.",
        },
        {
          title: "Adding a neighbour in the denominator",
          body: "The denominator is \\(2f_1 - f_0 - f_2\\): both neighbours are subtracted. Writing \\(2f_1 - f_0 + f_2\\) makes the fraction too small and pulls the mode towards the lower limit.",
        },
      ],
    },
  ],
};
