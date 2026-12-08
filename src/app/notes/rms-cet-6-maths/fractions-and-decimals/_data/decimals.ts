import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_FD_DECIMALS_NOTE: SubtopicNote = {
  subtopicName: "Decimals",
  title: "Decimals",
  oneLineDefinition:
    "A decimal writes tenths, hundredths and thousandths after a point, so 2.864 is 2 + 8 tenths + 6 hundredths + 4 thousandths; a fraction becomes a decimal by dividing its top by its bottom.",
  whyItMatters:
    "Six of the fifteen questions are on this page, five EASY and one MODERATE. Three are about place value (a number built from tenths, hundredths and thousandths, 30 + 7 + 2/100, and 3/8 as a decimal) and three multiply decimals: 8.680 × 12, 67.395 × 7 and 3.92 × 4.08.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms6fdde-place",
      name: "Decimal place value and fractions as decimals",
      intuition:
        "One rupee has 100 paise, so 37 rupees and 2 paise is Rs 37.02: the 2 sits in the hundredths place because 2 paise is 2/100 of a rupee. Each place to the right of the point is ten times smaller than the one before.",
      definition:
        "- Places after the point: **tenths** (1/10 = 0.1), **hundredths** (1/100 = 0.01), **thousandths** (1/1000 = 0.001).\n" +
        "- **2/100 = 0.02**, not 0.2: two places after the point for hundredths.\n" +
        "- A **fraction to a decimal**: divide the numerator by the denominator (3 ÷ 8 = 0.375).\n" +
        "- Zeros at the END of a decimal change nothing: 8.680 = 8.68.",
      table: {
        columns: ["Fraction", "Decimal"],
        rows: [
          { cells: ["1/2", "0.5"] },
          { cells: ["1/4", "0.25"] },
          { cells: ["3/4", "0.75"] },
          { cells: ["1/5", "0.2"] },
          { cells: ["1/8", "0.125"] },
          { cells: ["3/8", "0.375"] },
          { cells: ["5/8", "0.625"] },
          { cells: ["1/10", "0.1"] },
          { cells: ["1/100", "0.01"] },
          { cells: ["1/1000", "0.001"] },
        ],
        caption: "Eighths come up often: each eighth is 0.125.",
      },
      selfCheckExample: {
        prompt: "Write 5 + 3/10 + 7/1000 as a decimal.",
        steps: ["5 ones, 3 tenths, 0 hundredths, 7 thousandths."],
        answer: "5.307",
      },
      practiceSet: [
        { prompt: "Write 1/4 as a decimal.", answer: "0.25" },
        { prompt: "Write 40 + 6 + 9/100 as a decimal.", answer: "46.09" },
        { prompt: "Find \\(3 + (5 \\times 0.1) + (2 \\times 0.01)\\).", answer: "3.52" },
        { prompt: "Write 5/8 as a decimal.", answer: "0.625" },
      ],
      pyqExampleId: "87e29426-1717-412d-87fc-38722a042142",
      traps: [
        {
          title: "Putting hundredths in the tenths place",
          body: "2/100 is 0.02, so 30 + 7 + 2/100 is 37.02, not 37.2.",
        },
        {
          title: "Writing the fraction's digits after the point",
          body: "3/8 is not 3.8 or 0.38. Divide: 3 ÷ 8 = 0.375.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms6fdde-multiply",
      name: "Multiplying decimals",
      intuition:
        "Ignore the points, multiply as whole numbers, then count how many digits were after the points in the question and put the point back so the answer has that many. A quick estimate (67 × 7 is about 470) tells you at once which option is sensible.",
      definition:
        "- Multiply as **whole numbers**, ignoring the points.\n" +
        "- **Decimal places in the answer = total decimal places in the numbers multiplied.** 67.395 (3 places) × 7 (0 places) has 3 places: 471.765.\n" +
        "- **Estimate** first by rounding: 8.68 × 12 is about 9 × 12 = 108, so 104.16 fits and 1041.6 does not.\n" +
        "- Numbers just either side of a round number: \\((a - b)(a + b) = a^2 - b^2\\), so 3.92 × 4.08 = 16 − 0.0064.",
      formula: {
        label: "A product near a round number",
        latex: "(a - b)(a + b) = a^2 - b^2",
        symbols: [
          { symbol: "a", meaning: "the round number in the middle (4 for 3.92 and 4.08)" },
          { symbol: "b", meaning: "how far each number is from it (0.08)" },
        ],
      },
      authoredExample: {
        prompt: "Find \\(2.35 \\times 6\\).",
        steps: [
          "\\(235 \\times 6 = 1410\\).",
          "2.35 has 2 decimal places, so the answer has 2: 14.10 = 14.1. Estimate: 2 × 6 = 12, close.",
        ],
        answer: "14.1",
      },
      selfCheckExample: {
        prompt: "Find \\(0.4 \\times 0.3\\).",
        steps: ["4 × 3 = 12, and there are 2 decimal places in all: 0.12."],
        answer: "0.12",
      },
      practiceSet: [
        { prompt: "Find \\(1.25 \\times 8\\).", answer: "10" },
        { prompt: "Find \\(4.06 \\times 5\\).", answer: "20.3" },
        { prompt: "Find \\(5.9 \\times 6.1\\).", answer: "36 − 0.01 = 35.99" },
        { prompt: "Find \\(0.05 \\times 0.2\\).", answer: "0.01" },
      ],
      pyqExampleId: "fa19bb4b-a168-45c0-b069-76603edf852d",
      traps: [
        {
          title: "Putting the point in the wrong place",
          body: "Count the decimal places in the question. 67.395 × 7 has 3, so the answer is 471.765, not 4717.65.",
        },
        {
          title: "Not estimating",
          body: "8.68 × 12 is close to 9 × 12 = 108. An option of 10.416 or 1041.6 is impossible at a glance.",
        },
      ],
    },
  ],
};
