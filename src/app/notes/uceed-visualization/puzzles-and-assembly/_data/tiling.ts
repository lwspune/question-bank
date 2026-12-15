import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_VS_PA_TILING_NOTE: SubtopicNote = {
  subtopicName: "Tiling and Packing",
  title: "Tiling and Packing",
  oneLineDefinition:
    "Covering a grid or shape with tiles without gaps or overlaps, dividing a figure into equal parts, and finding how many shapes fit in a space.",
  whyItMatters:
    "This page has 16 questions, from 2015 to 2026, 7 of them HARD. Area gives a quick limit, but the shapes decide what really fits.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucvpa-tiling",
      name: "Tiling without gaps",
      intuition:
        "Tiles cover a space only if their total area matches and their shapes lock together. Divide the area by the tile's area to find how many, then check the shape can actually fill the corners and edges.",
      definition:
        "- **Area count:** a grid of N squares tiled by pieces of k squares needs N ÷ k pieces; if k does not divide N, squares are left over.\n" +
        "- **Equal parts with symbols:** to cut a figure into parts each holding one of every symbol, each part's size is the total ÷ number of parts.\n" +
        "- **Seamless tiles:** a bump on one edge must fit a dent of the same shape on the opposite edge (for sliding copies) or on the edge it is turned onto.\n" +
        "- **Four copies to a square:** each copy has a quarter of the square's area and must lock with the next one turned.\n" +
        "- **Some shapes never fill a rectangle:** S and Z shaped tetrominoes alone always leave gaps.\n" +
        "- **Rep-tiles:** a shape that can be cut into smaller copies of itself with nothing left over.\n" +
        "- **Counting patterns:** a tile split diagonally into two colours can sit in 4 positions; with several tiles, multiply the positions of each.",
      table: {
        columns: ["Grid", "Tile size", "Tiles needed"],
        rows: [
          { cells: ["4 by 4 = 16", "4 squares", "4"] },
          { cells: ["6 by 5 = 30", "5 squares", "6"] },
          { cells: ["8 by 4 = 32", "4 squares", "8"] },
        ],
      },
      selfCheckExample: {
        prompt: "A 6 by 4 grid is to be covered by L-shaped pieces of 3 squares each. How many pieces?",
        steps: ["6 × 4 = 24 squares.", "24 ÷ 3 = 8."],
        answer: "8, if the shapes fit",
      },
      practiceSet: [
        { prompt: "Can 5-square pieces exactly cover a 6 by 6 grid?", answer: "No, 36 is not a multiple of 5" },
        { prompt: "A square is made from 4 copies of a piece. What is each piece's area?", answer: "A quarter of the square" },
        { prompt: "Can S-shaped tetrominoes alone tile a rectangle?", answer: "No" },
      ],
      pyqExampleId: "03fbb639-614b-4a66-8ee5-2fc7af9eedb0",
      traps: [
        {
          title: "Area is not enough",
          body: "The area can match and the shape still fail at a corner. After the count, try placing the corner pieces.",
        },
        {
          title: "Flip allowed or not",
          body: "Read whether tiles may be flipped. A shape that tiles only with mirror copies fails if flips are banned.",
        },
        {
          title: "Bumps on adjacent edges",
          body: "For sliding copies, a bump fits a dent on the opposite edge. For turned copies, it can fit the adjacent edge instead.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucvpa-packing",
      name: "Packing the most shapes",
      intuition:
        "How many shapes fit in a space? Area gives an upper limit. The real answer is often lower, because shapes leave gaps, and sometimes higher than a neat row layout, because tilting or mixing directions uses the space better.",
      definition:
        "- **Upper limit:** big area ÷ small area, rounded down. No packing can beat it.\n" +
        "- **Row layout:** count how many fit along each side; this gives a lower answer that is always possible.\n" +
        "- **Better packings:** turning some shapes, or alternating their direction, can fill gaps a row layout wastes.\n" +
        "- **Triangles in a triangle:** equilateral triangles fit point up and point down in rows; check how many full rows the side allows.\n" +
        "- **Shrinking copies:** shapes scaled towards a point (as between two converging edges) fit in ever smaller copies until a stated limit is reached.",
      table: {
        columns: ["Estimate", "What it gives"],
        rows: [
          { cells: ["Area ÷ area", "An upper limit"] },
          { cells: ["Rows along each side", "A layout that surely works"] },
          { cells: ["Turned or mixed layout", "Often more than rows"] },
        ],
      },
      selfCheckExample: {
        prompt: "Squares of side 2 cm are packed into a rectangle 7 cm by 5 cm without turning. How many fit?",
        steps: ["Along 7 cm: 3 fit (6 cm).", "Along 5 cm: 2 fit (4 cm).", "3 × 2 = 6. The area limit is 35 ÷ 4 = 8.75, but squares cannot use the 1 cm strips."],
        answer: "6",
      },
      practiceSet: [
        { prompt: "What does big area ÷ small area give?", answer: "An upper limit on how many fit" },
        { prompt: "Circles of diameter 2 cm in a 6 cm by 2 cm strip. How many?", answer: "3" },
        { prompt: "Can tilting shapes ever fit more than a row layout?", answer: "Yes, often" },
      ],
      pyqExampleId: "99655eb6-0cdf-4c4a-9c44-605b47e6804c",
      traps: [
        {
          title: "Taking the area answer",
          body: "Area ÷ area is a ceiling, rarely the answer. Shapes waste space at the edges.",
        },
        {
          title: "Stopping at rows",
          body: "A neat row layout is not always the best. Try turning or mixing directions before settling.",
        },
        {
          title: "Rounding up",
          body: "Only whole shapes count. Always round the number of shapes down.",
        },
      ],
    },
  ],
};
