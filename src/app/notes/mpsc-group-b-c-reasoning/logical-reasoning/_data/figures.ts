import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_LR_FIGURES_NOTE: SubtopicNote = {
  subtopicName: "Missing Numbers in Figures and Grids",
  title: "Missing Numbers in Figures and Grids",
  oneLineDefinition:
    "Find the rule that links the numbers in a grid's rows or columns, or the numbers around a circle or triangle to the one in its centre, and use it to fill the gap.",
  whyItMatters:
    "Twenty-seven questions in the bank: 17 hide a number in circles, triangles or other figures, and ten in a grid of rows and columns. Most show their numbers in a picture.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpscglrfi-grid",
      name: "Grids: a rule along every row or column",
      intuition:
        "A grid is two or three small sums set side by side. Find the rule on a complete row, check it on a second, and use it on the row with the gap.",
      definition:
        "1. Start with a complete row. Try: the sum, a difference, a product, half or twice one number plus another, a² + b².\n" +
        "2. Check the rule on a second complete row. If it fails, try the columns instead.\n" +
        "3. Apply the rule to the row or column with the gap.\n" +
        "- If no rule fits the rows or columns, look at all the numbers together: they may be one series (n² − 1, the squares) placed in the grid.\n" +
        "- A letter grid works the same way once the letters are turned into places (A = 1).",
      authoredExample: {
        prompt: "Find the missing number.\n\n| 4 | 5 | 41 |\n|---|---|---|\n| 3 | 6 | 45 |\n| 2 | 7 | ? |",
        steps: ["Row 1: 4² + 5² = 16 + 25 = 41.", "Row 2: 3² + 6² = 9 + 36 = 45, so the rule holds.", "Row 3: 2² + 7² = 4 + 49."],
        answer: "53",
      },
      selfCheckExample: {
        prompt: "Find the missing number.\n\n| 2 | 3 | 4 |\n|---|---|---|\n| 5 | 6 | 7 |\n| 10 | 18 | ? |",
        steps: ["Rows do not give one rule, so try columns.", "Column 1: 2 × 5 = 10; column 2: 3 × 6 = 18.", "Column 3: 4 × 7 = 28."],
        answer: "28",
      },
      practiceSet: [
        { prompt: "Every column of a grid adds to 20. One column reads 9, ?, 4 from top to bottom. Find the missing number.", answer: "7", method: "9 + 4 = 13 and 20 − 13 = 7." },
      ],
      pyqExampleId: "2f6791e8-aa35-42bb-9fef-b25336e473d2",
      traps: [
        {
          title: "A rule from one row only",
          body: "Many rules fit a single row. A rule counts only after it fits a second complete row or column.",
        },
        {
          title: "Rows when the rule is in the columns",
          body: "If two rows give two different rules, switch to the columns before trying harder sums.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscglrfi-circle",
      name: "Circles and triangles: the centre from the outer numbers",
      intuition:
        "In a figure, the outer numbers usually make the centre number, or the parts of one figure match the same parts of the others. Every figure follows the same rule.",
      definition:
        "1. Take a complete figure. Try, in order: the outer numbers added, multiplied, squared and added, or added and then doubled, halved or changed by a fixed number.\n" +
        "2. Check the rule on a second complete figure.\n" +
        "3. Use it on the figure with the gap, working backwards if the gap is an outer number.\n" +
        "- If the centre does not fit, compare the same part across figures (all the tops, all the left halves): it may be a series.",
      authoredExample: {
        prompt: "Around one circle are 3, 5, 7 and 9, with 24 in the centre. Around a second circle are 2, 4, 6 and ?, with 20 in the centre. Find the missing number.",
        steps: ["3 + 5 + 7 + 9 = 24: the outer numbers add to the centre.", "2 + 4 + 6 = 12, so the missing number is 20 − 12."],
        answer: "8",
      },
      selfCheckExample: {
        prompt: "Triangle 1 has corners 2, 3, 4 and centre 24. Triangle 2 has corners 1, 5, 3 and centre 15. Triangle 3 has corners 2, 2, 6. What is its centre?",
        steps: ["2 × 3 × 4 = 24 and 1 × 5 × 3 = 15: the corners are multiplied.", "2 × 2 × 6 = 24."],
        answer: "24",
      },
      practiceSet: [
        { prompt: "A circle with 4 and 6 outside has 52 in the centre. A circle with 3 and 5 outside follows the same rule. What is in its centre?", answer: "34", method: "4² + 6² = 52, so 3² + 5² = 9 + 25." },
      ],
      pyqExampleId: "f8d8e37b-7095-4d5c-ac1a-7dd01d322a18",
      traps: [
        {
          title: "Stopping at the first rule that fits",
          body: "The sum may fit one figure by chance. Test the rule on every complete figure before using it on the gap.",
        },
        {
          title: "Forgetting to work backwards",
          body: "When the gap is an outer number, undo the rule: if the outer numbers add to the centre, the gap is the centre minus the others.",
        },
      ],
    },
  ],
};
