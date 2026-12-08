import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_NN_WHOLE_NOTE: SubtopicNote = {
  subtopicName: "Whole Numbers and Integers",
  title: "Whole Numbers and Integers",
  oneLineDefinition:
    "Natural numbers start at 1, whole numbers at 0, and integers add the negatives; the successor of a number is one more and the predecessor one less; subtracting a negative number is the same as adding it.",
  whyItMatters:
    "Twelve questions, ten EASY and two MODERATE. Seven are about natural and whole numbers (the smallest whole number, 0 divided by a number, successor and predecessor) and five add or subtract integers, such as the second number when the sum is 45 and one number is −211.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms6nnwh-whole",
      name: "Natural numbers, whole numbers, successor and predecessor",
      intuition:
        "Counting starts at 1: those are the natural numbers. Add 0 and you get the whole numbers. Every whole number has a successor, the next one, and every whole number except 0 has a predecessor, the one before.",
      definition:
        "- **Natural numbers**: 1, 2, 3, ... (the smallest is 1).\n" +
        "- **Whole numbers**: 0, 1, 2, 3, ... (the smallest is 0).\n" +
        "- **Integers**: ..., −2, −1, 0, 1, 2, ...\n" +
        "- **Successor** of n is n + 1; **predecessor** is n − 1. They differ by **2**.\n" +
        "- **0 divided by** any non-zero number is 0; dividing **by 0** is not defined. Any number times 0 is 0.",
      table: {
        columns: ["Set", "Starts at", "Includes 0?"],
        rows: [
          { cells: ["Natural numbers", "1", "No"] },
          { cells: ["Whole numbers", "0", "Yes"] },
          { cells: ["Integers", "No smallest", "Yes, and negatives"] },
        ],
        caption: "Every natural number is a whole number, and every whole number is an integer.",
      },
      selfCheckExample: {
        prompt: "What is the predecessor of 10000?",
        steps: ["One less."],
        answer: "9999",
      },
      practiceSet: [
        { prompt: "What is the successor of 99999?", answer: "100000" },
        { prompt: "Find the product of the predecessor and successor of 10.", answer: "9 × 11 = 99" },
        { prompt: "Is 0 a natural number?", answer: "No; it is a whole number" },
        { prompt: "What is 0 × 4567?", answer: "0" },
      ],
      pyqExampleId: "a944109f-3b93-4164-8a55-4118b46f6ebb",
      traps: [
        {
          title: "Counting 0 as a natural number",
          body: "Natural numbers start at 1. The smallest whole number minus the smallest natural number is 0 − 1 = −1, not 1.",
        },
        {
          title: "Saying the successor and predecessor differ by 1",
          body: "9,999 and 10,001 sit either side of 10,000: they differ by 2.",
        },
        {
          title: "Mixing up 0 ÷ n and n ÷ 0",
          body: "0 ÷ 845 = 0, but 845 ÷ 0 has no answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms6nnwh-integers",
      name: "Adding and subtracting integers",
      intuition:
        "Think of a number line. Adding a positive number moves right, adding a negative moves left. Subtracting a negative undoes a step left, so it moves right: minus a minus is a plus.",
      definition:
        "- **Same signs**: add the numbers and keep the sign (−12 + −19 = −31).\n" +
        "- **Different signs**: subtract the smaller from the bigger and keep the sign of the bigger (−36 + 29 = −7).\n" +
        "- **Subtracting a negative** is adding: \\(a - (-b) = a + b\\).\n" +
        "- **The difference of a and b** means \\(a - b\\), in that order.\n" +
        "- Work brackets from the **inside out**.",
      formula: {
        label: "Minus a minus",
        latex: "a - (-b) = a + b",
        symbols: [
          { symbol: "a, b", meaning: "any two integers" },
        ],
      },
      authoredExample: {
        prompt: "Find \\(-48 + 30 - (-15)\\).",
        steps: [
          "\\(-48 + 30 = -18\\).",
          "\\(-18 - (-15) = -18 + 15 = -3\\).",
        ],
        answer: "\\(-3\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(-25 + 60\\).",
        steps: ["Different signs: 60 − 25, sign of 60."],
        answer: "35",
      },
      practiceSet: [
        { prompt: "Find \\((-12) + (-19)\\).", answer: "\\(-31\\)" },
        { prompt: "Find \\(15 - (-8)\\).", answer: "23" },
        { prompt: "The sum of two integers is \\(-10\\). One of them is 14. Find the other.", answer: "\\(-10 - 14 = -24\\)" },
        { prompt: "Find \\(-(5 - (3 - 8))\\).", answer: "\\(3 - 8 = -5\\), \\(5 - (-5) = 10\\), so \\(-10\\)" },
      ],
      pyqExampleId: "2fba92d9-19c5-45ca-8398-558545a3ce8c",
      traps: [
        {
          title: "Subtracting a negative as if it were positive",
          body: "30 − (−120) is 30 + 120 = 150, not 30 − 120 = −90.",
        },
        {
          title: "Taking the difference the wrong way round",
          body: "The difference of 150 and 420 is 150 − 420 = −270, which is negative, not 270.",
        },
        {
          title: "Losing the outside minus",
          body: "In \\(-(4 - (1 - 6))\\) the bracket is 4 + 5 = 9, so the answer is −9; do not forget the sign in front.",
        },
      ],
    },
  ],
};
