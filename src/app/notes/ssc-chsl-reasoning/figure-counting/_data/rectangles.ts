import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_RFC_RECTANGLES_NOTE: SubtopicNote = {
  subtopicName: "Counting Rectangles and Quadrilaterals",
  title: "Counting Rectangles and Quadrilaterals",
  oneLineDefinition:
    "Find how many rectangles or four-sided shapes a drawing holds by counting pairs of lines in a grid, and by adding overlaps and joined pieces where no grid fits.",
  whyItMatters:
    "Five questions in the bank, all from the 2024 shifts, with 1 EASY and 4 MODERATE. Four ask for rectangles and one for quadrilaterals. A grid has an exact count, so the work is spotting the grid and then adding the shapes that sit outside it.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslrfcre-lines",
      name: "Rectangles from crossing straight lines",
      intuition:
        "Every rectangle is fixed by four lines: a top, a bottom, a left side and a right side. So instead of hunting for shapes, count the lines. Pick any 2 horizontal lines and any 2 vertical lines that cross them, and you have exactly one rectangle.",
      definition:
        "- **A full grid:** if h horizontal lines and v vertical lines each run the whole width or height, the outer sides included, the grid holds \\(\\frac{h(h-1)}{2} \\times \\frac{v(v-1)}{2}\\) rectangles, squares included.\n" +
        "- **Strips one way only:** a rectangle cut by lines in one direction is a grid with h = 2, so count just the lines in that direction, the two outer sides included.\n" +
        "- Diagonals and circles drawn over a grid add no rectangles.\n" +
        "- **When it breaks:** the formula needs every line to run the full length. A line that stops early closes only the part it reaches, so count that part on its own and add it.\n" +
        "- **Fast route:** count lines, not shapes, and remember that 5 strips need 6 lines.",
      formula: {
        label: "Rectangles in a full grid",
        latex: "\\frac{h(h-1)}{2} \\times \\frac{v(v-1)}{2}",
        symbols: [
          { symbol: "h", meaning: "the horizontal lines, top and bottom sides included" },
          { symbol: "v", meaning: "the vertical lines, left and right sides included" },
        ],
      },
      authoredExample: {
        prompt:
          "A rectangle is cut into a grid by 3 horizontal lines and 2 vertical lines, each running from side to side. How many rectangles, squares included, are there?",
        steps: [
          "Horizontal lines: the 3 inside, with the top and bottom sides, make \\(h = 5\\).",
          "Vertical lines: the 2 inside, with the two sides, make \\(v = 4\\).",
          "Pairs: \\(\\frac{5 \\times 4}{2} = 10\\) and \\(\\frac{4 \\times 3}{2} = 6\\), so \\(10 \\times 6 = 60\\).",
        ],
        answer: "60",
      },
      selfCheckExample: {
        prompt: "A rectangle is cut into 5 strips by 4 vertical lines. How many rectangles are there?",
        steps: [
          "The 4 inner lines and the 2 sides make 6 vertical lines.",
          "Any 2 of them close a rectangle: \\(\\frac{6 \\times 5}{2} = 15\\).",
        ],
        answer: "15",
      },
      practiceSet: [
        {
          prompt: "A grid has 4 horizontal lines and 4 vertical lines, each running the full length, sides included. How many rectangles does it hold?",
          answer: "36",
          method: "\\(6 \\times 6 = 36\\).",
        },
        {
          prompt: "A rectangle is cut into 6 strips by 5 vertical lines, and one diagonal of the whole rectangle is drawn. How many rectangles are there?",
          answer: "21",
          method: "7 lines give \\(\\frac{7 \\times 6}{2} = 21\\); the diagonal adds none.",
        },
        {
          prompt: "A grid has 2 horizontal lines and 5 vertical lines, each running the full length, sides included. How many rectangles does it hold?",
          answer: "10",
          method: "\\(1 \\times 10 = 10\\).",
        },
        { prompt: "When a question asks for rectangles, are squares counted too?", answer: "Yes. A square is a rectangle with equal sides." },
      ],
      pyqExampleId: "27d1e5e8-5756-4518-918d-38a581406476",
      traps: [
        {
          title: "Counting strips instead of lines",
          body:
            "A rectangle cut into 5 strips has 6 vertical lines, because the two outer sides count. Putting 5 into the formula gives 10 where the answer is 15.",
        },
        {
          title: "Finding rectangles in the diagonals",
          body:
            "Diagonals drawn across a grid cut the cells into triangles, but they make no new rectangle. Leave them out of a rectangle count.",
        },
        {
          title: "Using the grid formula on a line that stops short",
          body:
            "If a line ends partway across, it does not pair with every other line. Count the grid of full lines first, then add the shapes the short line closes.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrfcre-overlap",
      name: "Overlapping and irregular figures, and quadrilaterals",
      intuition:
        "When rectangles overlap at their corners, or a drawing has slanting or curved ends, no formula covers it. Count the whole shapes first, then the shapes made where two of them overlap, then any pieces that join along a straight side into a bigger shape.",
      definition:
        "1. Count each whole rectangle that is drawn.\n" +
        "2. Where two rectangles overlap, the shared part is one more rectangle.\n" +
        "3. Look for pieces that join across a shared line into a bigger rectangle.\n" +
        "4. A piece closed by a curve or a slanting line is not a rectangle.\n" +
        "- **Quadrilateral** means any closed shape with four straight sides: rectangles, squares, trapeziums and kites all count. So a figure holds at least as many quadrilaterals as rectangles.\n" +
        "- **Fast route:** count the rectangles first, then add the four-sided shapes that use a slanting line.",
      authoredExample: {
        prompt:
          "Three rectangles of different heights are drawn in a row. The first overlaps the second at a corner, and the second overlaps the third at a corner; the first and the third do not meet. How many rectangles are there?",
        steps: [
          "Whole rectangles: 3.",
          "Each corner overlap is a small rectangle, and there are 2 overlaps: 2 more.",
          "The heights differ, so no two rectangles join into a bigger one: \\(3 + 2 = 5\\).",
        ],
        answer: "5",
      },
      selfCheckExample: {
        prompt: "A trapezium is cut by one line joining the middles of its two parallel sides. How many quadrilaterals are there?",
        steps: [
          "Each of the two pieces has four straight sides: 2.",
          "The whole trapezium is one more: \\(2 + 1 = 3\\).",
        ],
        answer: "3",
      },
      practiceSet: [
        { prompt: "When a question asks for quadrilaterals, is a trapezium counted?", answer: "Yes. It has four straight sides." },
        { prompt: "One end of a long strip in a drawing is closed by a curved line. Is the strip a rectangle?", answer: "No. A rectangle has four straight sides." },
        {
          prompt: "Four rectangles are drawn, and exactly two pairs of them overlap, each in a rectangle-shaped part. No other shapes join. How many rectangles are there?",
          answer: "6",
          method: "4 whole and 2 overlaps.",
        },
        {
          prompt: "A rectangle is cut by three vertical lines into 4 strips. How many quadrilaterals does it hold?",
          answer: "10",
          method: "Every rectangle is a quadrilateral, and 5 lines give \\(\\frac{5 \\times 4}{2} = 10\\).",
        },
      ],
      pyqExampleId: "1499e27b-9dab-4fdd-850d-108428115757",
      traps: [
        {
          title: "Forgetting the overlap rectangles",
          body:
            "Where two rectangles overlap at a corner, the shared part is a rectangle of its own. Count the whole shapes, then add one for each overlap.",
        },
        {
          title: "Counting a piece with a curved side",
          body:
            "A strip that ends in a curve, or a part cut off by a slanting line, has a side that is not straight and square to the others. It is not a rectangle.",
        },
        {
          title: "Counting only rectangles in a quadrilateral question",
          body:
            "A quadrilateral is any four-sided shape, so the trapeziums made by slanting lines count too. A count of rectangles alone falls short.",
        },
      ],
    },
  ],
};
