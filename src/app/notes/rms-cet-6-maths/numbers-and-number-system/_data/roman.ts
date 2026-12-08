import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_NN_ROMAN_NOTE: SubtopicNote = {
  subtopicName: "Roman Numerals and Number Patterns",
  title: "Roman Numerals and Number Patterns",
  oneLineDefinition:
    "Roman numerals use seven letters, adding a letter after a bigger one and subtracting it before; a number pattern is found from the differences between terms, or by spotting squares and cubes.",
  whyItMatters:
    "Ten questions, all EASY. Five convert or subtract Roman numerals (XL to a number, 67 to Roman, CDXCVIII minus XCVIII) and five continue a pattern: the cubes 1, 8, 27, 64, the growing gaps of 2, 5, 9, 14, 20, and the smallest 3-digit number that reads the same backwards.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms6nnro-roman",
      name: "Roman numerals",
      intuition:
        "Roman numerals are built by adding letters: VI is 5 + 1. A smaller letter placed before a bigger one is taken away instead: IV is 5 − 1. Read left to right, adding, and subtract wherever a letter is smaller than the one after it.",
      definition:
        "- A letter **after** a bigger or equal letter is **added** (LX = 60).\n" +
        "- A letter **before** a bigger letter is **subtracted** (XL = 40). Only six such pairs are used: **IV, IX, XL, XC, CD, CM**.\n" +
        "- I, X, C, M may repeat up to **three times**; **V, L, D never repeat**.\n" +
        "- Build a number place by place: 78 = 70 + 8 = LXX + VIII = LXXVIII.",
      table: {
        columns: ["Letter", "Value"],
        rows: [
          { cells: ["I", "1"] },
          { cells: ["V", "5"] },
          { cells: ["X", "10"] },
          { cells: ["L", "50"] },
          { cells: ["C", "100"] },
          { cells: ["D", "500"] },
          { cells: ["M", "1000"] },
        ],
        caption: "The six subtraction pairs: IV 4, IX 9, XL 40, XC 90, CD 400, CM 900.",
      },
      selfCheckExample: {
        prompt: "Write XLIV as a number.",
        steps: ["XL = 40 and IV = 4."],
        answer: "44",
      },
      practiceSet: [
        { prompt: "Write 89 in Roman numerals.", answer: "LXXXIX" },
        { prompt: "Find CD − L in Roman numerals.", answer: "400 − 50 = 350 = CCCL" },
        { prompt: "Write MCM as a number.", answer: "1900" },
        { prompt: "Write 74 in Roman numerals.", answer: "LXXIV" },
      ],
      pyqExampleId: "912d835b-02c1-4988-a30a-aefec7299286",
      traps: [
        {
          title: "Writing 49 as IL",
          body: "I is only put before V or X. 49 is 40 + 9 = XLIX.",
        },
        {
          title: "Reading XL as 60",
          body: "The smaller letter comes first, so subtract: XL is 40. LX, with the smaller letter after, is 60.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms6nnro-patterns",
      name: "Number patterns",
      intuition:
        "Write the gaps between the numbers underneath them. If the gaps are all the same, keep adding it. If the gaps grow by the same amount, grow the next gap too. If nothing fits, check squares (1, 4, 9, 16) and cubes (1, 8, 27, 64).",
      definition:
        "- **Equal gaps**: 3, 7, 11, 15 go up by 4, so the next is 19.\n" +
        "- **Growing gaps**: 4, 6, 9, 13 have gaps 2, 3, 4, so the next gap is 5.\n" +
        "- **Multiplying**: 2, 6, 18, 54 are each 3 times the last.\n" +
        "- **Squares** \\(1, 4, 9, 16, 25\\) and **cubes** \\(1, 8, 27, 64, 125\\).\n" +
        "- A **palindrome** reads the same backwards: 101, 1221.",
      formula: {
        label: "Next term from the gaps",
        latex: "\\text{next} = \\text{last} + \\text{next gap}",
        symbols: [
          { symbol: "gap", meaning: "the difference between two neighbouring terms" },
        ],
      },
      authoredExample: {
        prompt: "Find the next number: 3, 7, 13, 21, 31, ?",
        steps: [
          "Gaps: 4, 6, 8, 10, growing by 2.",
          "Next gap 12: \\(31 + 12 = 43\\).",
        ],
        answer: "43",
      },
      selfCheckExample: {
        prompt: "Find the next number: 1, 4, 9, 16, ?",
        steps: ["These are squares; next is \\(5^2\\)."],
        answer: "25",
      },
      practiceSet: [
        { prompt: "Find the next number: 5, 11, 17, 23, ?", answer: "29" },
        { prompt: "Find the next number: 2, 6, 18, 54, ?", answer: "162" },
        { prompt: "What is the smallest 4-digit palindrome?", answer: "1001" },
        { prompt: "What is the sixth cube number?", answer: "\\(6^3 = 216\\)" },
      ],
      pyqExampleId: "f48c1440-e584-456a-a16a-1c23df0e0cea",
      traps: [
        {
          title: "Using one gap when the gaps grow",
          body: "In 3, 7, 13, 21 the gaps are 4, 6, 8, so the next gap is 10, not 8 again.",
        },
        {
          title: "Counting 100 as a palindrome",
          body: "100 backwards is 001, which is 1. The smallest 3-digit palindrome is 101.",
        },
      ],
    },
  ],
};
