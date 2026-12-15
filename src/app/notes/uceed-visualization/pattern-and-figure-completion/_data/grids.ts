import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_VS_PC_GRIDS_NOTE: SubtopicNote = {
  subtopicName: "Grid and Row Rules",
  title: "Grid and Row Rules",
  oneLineDefinition:
    "A grid of figures where a rule links each row: each item once per row, counts that rise, or a third figure made by overlaying the first two.",
  whyItMatters:
    "This page has 12 questions, from 2015 to 2024, 9 of them MODERATE. Read a complete row first to find the rule, then apply it to the row with the gap.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucvpc-row-logic",
      name: "Rules across rows and columns",
      intuition:
        "In a grid, the rule lives in each row (or column). The full rows tell you the rule; the row with the question mark only needs it applied.",
      definition:
        "- **Each item once:** often every row and every column holds each symbol exactly once, like a sudoku.\n" +
        "- **Counts:** the number of one shape may rise by one across a row while another falls by one.\n" +
        "- **Row to row:** one row may be the row above changed by a fixed rule (shifted, swapped or turned).\n" +
        "- **Same both ways:** some grids read the same down the columns as across the rows; checking a column confirms the answer.\n" +
        "- **Whole-grid turns:** a mark that moves from one corner to the opposite corner shows the grid was turned 180 degrees.",
      table: {
        columns: ["Rule", "Check"],
        rows: [
          { cells: ["Each symbol once", "Find the symbol missing from the row and column"] },
          { cells: ["Rising and falling counts", "Count each shape in every cell"] },
          { cells: ["Shifted rows", "Compare a row with the one above"] },
        ],
      },
      selfCheckExample: {
        prompt: "A 3 by 3 grid uses circle, square and triangle once in each row and column. Row 3 reads triangle, ?, square, and column 2 above it has square and triangle. What fills the gap?",
        steps: ["Row 3 is missing a circle.", "Column 2 also lacks a circle."],
        answer: "Circle",
      },
      practiceSet: [
        { prompt: "Across a row, circles go 3, 4, 5 and triangles 5, 4, ?. What is missing?", answer: "3 triangles" },
        { prompt: "How do you confirm a sudoku-style answer?", answer: "Check both its row and its column" },
        { prompt: "A mark in the top-left corner ends in the bottom-right. What happened to the grid?", answer: "It was turned 180 degrees" },
      ],
      pyqExampleId: "b9841098-2b14-428d-9716-b81b573e22e9",
      traps: [
        {
          title: "Using the gap row",
          body: "Find the rule from complete rows, not from the row with the question mark.",
        },
        {
          title: "Rows only",
          body: "Columns often carry the same rule. When two options fit a row, the column decides.",
        },
        {
          title: "Similar symbols",
          body: "Symbols that differ by one small detail are easy to confuse. Name each one before you start.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucvpc-combining",
      name: "Overlaying and combining figures",
      intuition:
        "Many grids make the third figure by laying the first two on top of each other and keeping some of the lines: all of them, only the shared ones, or only those that are not shared.",
      definition:
        "- **Keep all:** the third figure has every line or cell of either figure.\n" +
        "- **Keep shared only:** the third figure has only what both figures have.\n" +
        "- **Keep unshared only:** lines in both figures cancel; lines in exactly one stay.\n" +
        "- **Overlay without clashes:** two coloured grids laid together, each cell taking the colour that is there.\n" +
        "- **Overlapping shapes at a point:** place two shapes so a marked point coincides, and keep the part they share.\n" +
        "- **Find the rule:** test all three rules on a complete row; only one will fit.",
      table: {
        columns: ["Rule", "Line in both", "Line in one only"],
        rows: [
          { cells: ["Keep all", "Kept", "Kept"] },
          { cells: ["Keep shared only", "Kept", "Dropped"] },
          { cells: ["Keep unshared only", "Dropped", "Kept"] },
        ],
      },
      selfCheckExample: {
        prompt: "Figure 1 has the top and left sides of a square; figure 2 has the left and bottom sides. Figure 3 has top and bottom only. Which rule is it?",
        steps: ["The left side is in both and has gone.", "Top and bottom are each in one figure and stay."],
        answer: "Keep unshared only",
      },
      practiceSet: [
        { prompt: "Two dot grids: red has dots at A, B, C; blue at B, C, D. Keep shared only. Which dots?", answer: "B and C" },
        { prompt: "Same grids, keep all. Which dots?", answer: "A, B, C and D" },
        { prompt: "How many complete rows should you test a rule on?", answer: "All of them, at least two" },
      ],
      pyqExampleId: "6c3ea785-d8e1-413e-946e-903b98ad39f0",
      traps: [
        {
          title: "One row is not enough",
          body: "Two rules can fit one row by chance. Confirm the rule on every complete row.",
        },
        {
          title: "Colour of lines",
          body: "When lines are coloured, two lines in the same place but of different colours are different lines.",
        },
        {
          title: "Order of the figures",
          body: "Combining rules ignore order, but overlap-at-a-point rules depend on which point you line up. Use the marked point.",
        },
      ],
    },
  ],
};
