import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_OD_CC_SHAPES_NOTE: SubtopicNote = {
  subtopicName: "Counting Shapes in a Figure",
  title: "Counting Shapes in a Figure",
  oneLineDefinition:
    "Counting every triangle, square, rectangle, line or crossing in a line figure without missing or double counting one.",
  whyItMatters:
    "This page has 18 questions, from 2015 to 2026, 12 of them HARD, and nearly all are numerical answers with no options. Only a system (label points, list lines, count by size) gets the exact number.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucocc-triangles",
      name: "Counting triangles systematically",
      intuition:
        "Eyeballing triangles always misses the big ones that span several regions. Turn the figure into a list: name the points, list which points lie on each straight line, and count the triples that make a triangle.",
      definition:
        "- **Label every point** where lines meet or end. **List every straight line** with the points on it (a line through four points is one line, not three).\n" +
        "- **A triangle** is three points, each pair joined by a drawn straight line, and not all three on one line.\n" +
        "- **Count by size:** single regions first, then triangles made of 2 regions, 3 regions, and so on up to the largest. Tick each off.\n" +
        "- **Use symmetry:** count one half or one quarter carefully and multiply, then add the triangles that cross the axis.\n" +
        "- **Fan rule:** a triangle with lines from its apex to points on the base: if the base has \\(p\\) points (including both ends), there are \\(\\binom{p}{2}\\) triangles with that apex.\n" +
        "- **Curved and broken edges** do not make a triangle; only straight, drawn sides do.",
      table: {
        columns: ["Figure", "Count"],
        rows: [
          { cells: ["Triangle with 1 line from apex to base", "3"] },
          { cells: ["Triangle with 2 lines from apex to base", "6"] },
          { cells: ["Square with both diagonals", "8"] },
          { cells: ["Triangle split into 4 by joining side midpoints", "5"] },
        ],
      },
      selfCheckExample: {
        prompt: "A triangle has three lines drawn from its apex to the base. How many triangles are there?",
        steps: [
          "The base now has 2 end points and 3 inner points: 5 points.",
          "Each pair of base points with the apex makes a triangle: \\(\\binom{5}{2} = 10\\).",
        ],
        answer: "10",
      },
      practiceSet: [
        { prompt: "How many triangles in a square with both diagonals drawn?", answer: "8" },
        { prompt: "Joining the midpoints of a triangle's sides gives how many triangles in all?", answer: "5" },
        { prompt: "Can three points on one straight line make a triangle?", answer: "No" },
      ],
      pyqExampleId: "046b3f8b-364c-4c60-9b43-5cb545cac894",
      traps: [
        {
          title: "The big ones",
          body: "Triangles that span several regions are the ones people miss. Count by size up to the whole figure.",
        },
        {
          title: "Straight sides only",
          body: "A shape with a curved or broken edge is not a triangle. Check every side is one drawn straight line.",
        },
        {
          title: "One line, many points",
          body: "A straight line through four points is a single line. Treating its pieces as different lines invents triangles that are really flat.",
        },
        {
          title: "Right angles need a check",
          body: "For right-angled triangles only, find each corner where a vertical meets a horizontal, and count the triangles closed by a slanting line there.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ucocc-squares-lines",
      name: "Squares, rectangles, lines and crossings",
      intuition:
        "A grid has a formula for its rectangles and squares; an irregular figure needs a careful list. For lines and crossings, count something you cannot double count: line ends, or meeting points one curve at a time.",
      definition:
        "- **Rectangles in a grid** of \\(m\\) by \\(n\\) cells: choose 2 of the \\(m+1\\) vertical lines and 2 of the \\(n+1\\) horizontal lines.\n" +
        "- **Squares in an \\(n \\times n\\) grid:** \\(1^2 + 2^2 + \\dots + n^2\\). Add tilted squares if the points allow them.\n" +
        "- **Parallelograms** in a figure of two sets of parallel lines: two lines from each set, but only where the drawn segments cover all four sides.\n" +
        "- **Lines:** count the free ends and halve (each straight line has two ends).\n" +
        "- **Intersections:** go curve by curve, marking each crossing point once; a point where three curves meet is one intersection.\n" +
        "- **Reflections and clones:** draw the finished figure first, then count; shapes can form across the mirror line.",
      formula: {
        label: "Rectangles and squares in a grid",
        latex: "\\text{rectangles} = \\binom{m+1}{2}\\binom{n+1}{2}, \\qquad \\text{squares in } n\\times n = \\sum_{k=1}^{n} k^2",
      },
      authoredExample: {
        prompt: "How many rectangles (squares included) are there in a grid of 2 by 3 cells?",
        steps: [
          "There are 3 vertical lines (for 2 columns) and 4 horizontal lines (for 3 rows).",
          "Choose 2 vertical: \\(\\binom{3}{2} = 3\\). Choose 2 horizontal: \\(\\binom{4}{2} = 6\\).",
          "Rectangles \\(= 3 \\times 6 = 18\\).",
        ],
        answer: "18",
      },
      selfCheckExample: {
        prompt: "How many squares are there in a 3 by 3 grid of cells?",
        steps: ["\\(1 \\times 1\\): 9, \\(2 \\times 2\\): 4, \\(3 \\times 3\\): 1.", "\\(9 + 4 + 1 = 14\\)."],
        answer: "14",
      },
      practiceSet: [
        { prompt: "How many squares in a 4 by 4 grid?", answer: "30" },
        { prompt: "A figure has 18 free line ends and no closed curves. How many straight lines?", answer: "9" },
        { prompt: "How many rectangles in a 1 by 3 strip of cells?", answer: "6" },
      ],
      pyqExampleId: "45aa590d-d045-407f-a01c-03a991fae3fa",
      traps: [
        {
          title: "Squares are rectangles",
          body: "When asked for rectangles, include the squares. When asked for squares, include the large ones and any tilted ones.",
        },
        {
          title: "Three curves, one point",
          body: "Where three curves pass through one point, that is one intersection, not three. Mark points, not pairs of curves.",
        },
        {
          title: "Ends, not lines",
          body: "Crossing lines are easy to count twice. Counting free ends and halving cannot double count.",
        },
        {
          title: "Tilted squares",
          body: "On a grid of points, squares can stand on their corners. Check sides like one step across and one up before stopping.",
        },
      ],
    },
  ],
};
