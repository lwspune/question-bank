import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_NV_EMBEDDED_NOTE: SubtopicNote = {
  subtopicName: "Embedded Figures and Counting",
  title: "Embedded Figures and Counting",
  oneLineDefinition:
    "An embedded figure is a small shape hidden inside a bigger drawing, with the same size, angles and turn; counting figures means finding every triangle or square the lines make, small and large.",
  whyItMatters:
    "Five of the fifteen questions, all MODERATE, and each needs its picture. Four ask which shape is hidden in a figure, or which figure hides a given shape, and one asks how many triangles a square with lines inside it holds.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais6nvem-hidden",
      name: "Finding a hidden shape",
      intuition:
        "Trace the small shape with your eyes, one line at a time, inside the big drawing. Every line of the small shape must be there, at the same angle and in the same position. Extra lines in the big drawing do not matter; a missing line does.",
      definition:
        "- Pick the **most unusual part** of the small shape (a slanting line, a point where three lines meet) and look for it first.\n" +
        "- Every line of the small shape must appear in the big figure, **same direction, same place**.\n" +
        "- The shape may **not** be turned or flipped unless the question says so.\n" +
        "- **Extra lines** in the big figure are allowed; a **missing line** rules the option out.",
      table: {
        columns: ["Check", "Why it matters"],
        rows: [
          { cells: ["Where lines meet", "a point where three lines meet must also be in the big figure"] },
          { cells: ["Slant of each line", "a line sloping the other way is a different shape"] },
          { cells: ["Full or half lines", "a line that runs only halfway cannot make a full-length side"] },
          { cells: ["Size", "the hidden shape is the same size, not bigger or smaller"] },
        ],
        caption: "Rule out options one by one: one missing line is enough to reject a figure.",
      },
      selfCheckExample: {
        prompt: "A big square has both its diagonals drawn and nothing else. Is a small square with a cross through its middle (one upright and one level line) hidden in it?",
        steps: ["The big figure has no upright or level line through the middle."],
        answer: "No",
      },
      practiceSet: [
        { prompt: "A rectangle has one diagonal from its top left to its bottom right corner. Is a right-angled triangle hidden in it?", answer: "Yes: the diagonal cuts the rectangle into two right-angled triangles" },
        { prompt: "A square has one upright line through its middle. Is a smaller rectangle hidden in it?", answer: "Yes: each half is a rectangle" },
        { prompt: "A triangle has one line from its top corner straight down to the middle of its base. Can a square be found in it?", answer: "No: there are only triangles" },
        { prompt: "A figure has extra lines that the small shape does not have, but every line of the small shape is there in place. Is the small shape hidden in it?", answer: "Yes: extra lines do not matter" },
      ],
      pyqExampleId: "5b070fd6-258b-4858-953a-e132867d66bf",
      traps: [
        {
          title: "Rejecting a figure because of extra lines",
          body: "The big figure usually has more lines than the small one. That is fine, as long as none of the small shape's lines is missing.",
        },
        {
          title: "Accepting a half line",
          body: "If the small shape needs an upright line through the whole square and the figure has it only in the bottom half, that figure is wrong.",
        },
        {
          title: "Turning the shape to make it fit",
          body: "The hidden shape keeps its turn. A triangle pointing up does not match a triangle pointing down.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6nvem-count",
      name: "Counting triangles",
      intuition:
        "Count in order of size so that nothing is missed or counted twice. First the smallest triangles, then the ones made of two small pieces, then three, and so on up to the biggest. Label the corners with letters if it helps.",
      definition:
        "- Count the **smallest** triangles first.\n" +
        "- Then count triangles made of **two** small pieces, then **three**, then the **largest**.\n" +
        "- A triangle is counted only if **all three sides are drawn lines**.\n" +
        "- Name each triangle by its **corners** (ABC) so none is counted twice.\n" +
        "- A triangle cut by lines from its top corner into n small triangles side by side holds \\(\\frac{n(n+1)}{2}\\) triangles in all.",
      formula: {
        label: "Triangles from one corner",
        latex: "\\text{triangles} = \\frac{n(n+1)}{2}",
        symbols: [{ symbol: "n", meaning: "the number of small triangles side by side, all sharing the top corner" }],
      },
      authoredExample: {
        prompt: "A square has both of its diagonals drawn. How many triangles are there?",
        steps: [
          "The diagonals cross in the middle and make 4 small triangles.",
          "Each diagonal cuts the square into 2 big triangles, each made of two small ones: 2 for one diagonal and 2 for the other, so 4 more.",
          "Total: \\(4 + 4 = 8\\).",
        ],
        answer: "8",
      },
      selfCheckExample: {
        prompt: "A rectangle has one diagonal drawn. How many triangles are there?",
        steps: ["The diagonal makes two triangles and there is nothing smaller."],
        answer: "2",
      },
      practiceSet: [
        { prompt: "A triangle is cut by one line from its top corner to its base. How many triangles are there?", answer: "3", method: "2 small and 1 big; n = 2 gives 2 × 3 ÷ 2." },
        { prompt: "A triangle is cut by two lines from its top corner to its base. How many triangles are there?", answer: "6", method: "n = 3 gives 3 × 4 ÷ 2." },
        { prompt: "A triangle is cut by three lines from its top corner to its base. How many triangles are there?", answer: "10", method: "n = 4 gives 4 × 5 ÷ 2." },
        { prompt: "A square is cut into 4 equal small squares by one upright and one level line through its middle. How many squares are there in all?", answer: "5", method: "4 small squares and the big one." },
      ],
      pyqExampleId: "9d5581f6-ba8e-4913-9b48-7b936f44e54c",
      traps: [
        {
          title: "Counting only the smallest triangles",
          body: "Big triangles made of two or more small pieces count too. Go through every size before you stop.",
        },
        {
          title: "Counting a shape with a missing side",
          body: "Three corners are not enough: all three sides must be drawn. If one side is not a line in the figure, it is not a triangle.",
        },
      ],
    },
  ],
};
