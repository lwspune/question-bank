import type { SubtopicNote } from "@/app/notes/_types";

export const C2_MA_NS_WHOLE_NOTE: SubtopicNote = {
  subtopicName: "Whole Numbers",
  title: "Whole Numbers",
  oneLineDefinition:
    "A long expression in whole numbers has one value only when the operations are done in a fixed order: brackets, then of, then division and multiplication from left to right, then addition and subtraction from left to right.",
  whyItMatters:
    "1 question, from the July 2024 paper: a long expression with a square root, division, multiplication, addition and subtraction, to be worked out in the right order. Expect the same kind of item again: it is quick marks once the order is fixed in your mind.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "c2mnswh-bodmas",
      name: "Order of operations (BODMAS)",
      intuition:
        "Division and multiplication are partners of equal rank, and so are addition and subtraction. Partners are worked from left to right, in the order they come.",
      definition:
        "- **B**rackets first. A square root works like a bracket: find \\(\\sqrt{441} = 21\\) before using it.\n" +
        "- **O**f next: 'of' means multiply, and it is done before the other operations.\n" +
        "- **D**ivision and **M**ultiplication next, from **left to right**, whichever comes first.\n" +
        "- **A**ddition and **S**ubtraction last, again from **left to right**.\n" +
        "- Write the value of each part on a new line. This keeps each step small and easy to check.",
      formula: {
        label: "Order of operations",
        latex: "\\text{Brackets} \\rightarrow \\text{of} \\rightarrow \\div, \\times \\ (\\text{left to right}) \\rightarrow +, - \\ (\\text{left to right})",
      },
      authoredExample: {
        prompt: "Find the value of \\(48 \\div 6 \\times 4 + \\sqrt{144} \\div 3 - 7 \\times 2\\).",
        steps: [
          "Square root first: \\(\\sqrt{144} = 12\\).",
          "Division and multiplication from left to right: \\(48 \\div 6 = 8\\), then \\(8 \\times 4 = 32\\).",
          "Next, \\(12 \\div 3 = 4\\) and \\(7 \\times 2 = 14\\).",
          "Addition and subtraction from left to right: \\(32 + 4 - 14 = 22\\).",
        ],
        answer: "22",
      },
      selfCheckExample: {
        prompt: "Find the value of \\(60 \\div 5 \\times 2 - 3 \\times (4 + 1)\\).",
        steps: [
          "Bracket: \\(4 + 1 = 5\\).",
          "Left to right: \\(60 \\div 5 = 12\\), \\(12 \\times 2 = 24\\), and \\(3 \\times 5 = 15\\).",
          "\\(24 - 15 = 9\\).",
        ],
        answer: "9",
      },
      practiceSet: [
        { prompt: "Find \\(18 + 6 \\div 3 \\times 2\\).", answer: "22", method: "\\(6 \\div 3 = 2\\), \\(2 \\times 2 = 4\\), \\(18 + 4 = 22\\)." },
        { prompt: "Find \\(100 - 64 \\div 8 \\times 5\\).", answer: "60", method: "\\(64 \\div 8 = 8\\), \\(8 \\times 5 = 40\\), \\(100 - 40 = 60\\)." },
        { prompt: "Find \\(7 \\times 8 - 36 \\div 4 + 1\\).", answer: "48", method: "\\(56 - 9 + 1 = 48\\)." },
        { prompt: "Find \\(\\sqrt{81} \\times 3 \\div 9 + 10\\).", answer: "13", method: "\\(9 \\times 3 = 27\\), \\(27 \\div 9 = 3\\), \\(3 + 10 = 13\\)." },
      ],
      pyqExampleId: "1e32e126-64b1-4e14-aba8-6a0e892f7ee4",
      traps: [
        {
          title: "Division does not always come before multiplication",
          body: "They have equal rank, so work from left to right. \\(24 \\div 4 \\times 2 = 6 \\times 2 = 12\\), not \\(24 \\div 8 = 3\\).",
        },
        {
          title: "Addition does not always come before subtraction",
          body: "Again work from left to right: \\(20 - 5 + 3 = 15 + 3 = 18\\), not \\(20 - 8 = 12\\).",
        },
      ],
    },
  ],
};
