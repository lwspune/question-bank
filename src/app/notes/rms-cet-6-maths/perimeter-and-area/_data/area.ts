import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_PA_AREA_NOTE: SubtopicNote = {
  subtopicName: "Perimeter, Area and Tiles",
  title: "Perimeter, Area and Tiles",
  oneLineDefinition:
    "Perimeter is the length of the boundary of a flat figure and area is the surface it covers; for a rectangle they are 2 × (length + breadth) and length × breadth.",
  whyItMatters:
    "All six questions of the chapter are on this page. Five work with a rectangle or a square: the name for the surface enclosed, the area of an 8 cm by 5 cm rectangle, a length from the area, a square park's area from its perimeter, and what doubling both sides does to the perimeter. One asks how many small tiles cover a lane.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms6paar-rectangle",
      name: "Perimeter and area of a rectangle and a square",
      intuition:
        "Walk once round the edge of a field: the distance you walk is its perimeter. Cover the field with 1 m by 1 m mats: the number of mats is its area. A rectangle 8 m by 5 m takes 8 mats in each of 5 rows, so 40 mats.",
      definition:
        "- **Perimeter**: the total length of the boundary. Rectangle: **2 × (l + b)**. Square: **4 × side**.\n" +
        "- **Area**: the amount of surface enclosed by a closed flat figure. Rectangle: **l × b**. Square: **side × side**.\n" +
        "- Perimeter is in units of length (m, cm); area is in **square units** (m², cm²).\n" +
        "- A missing side: **length = area ÷ breadth**; a square's **side = perimeter ÷ 4**.\n" +
        "- If both sides are **doubled**, the perimeter **doubles** but the area becomes **four times** as big.",
      formula: {
        label: "Rectangle and square",
        latex: "P_{\\text{rect}} = 2(l + b) \\quad A_{\\text{rect}} = l \\times b \\quad P_{\\text{sq}} = 4a \\quad A_{\\text{sq}} = a^2",
        symbols: [
          { symbol: "l, b", meaning: "length and breadth of the rectangle" },
          { symbol: "a", meaning: "side of the square" },
        ],
      },
      authoredExample: {
        prompt: "The perimeter of a square garden is 120 m. Find its area.",
        steps: [
          "Side \\(= 120 \\div 4 = 30\\) m.",
          "Area \\(= 30 \\times 30 = 900\\) square metres.",
        ],
        answer: "900 square metres",
      },
      selfCheckExample: {
        prompt: "Find the perimeter of a rectangle 9 cm long and 4 cm wide.",
        steps: ["\\(2 \\times (9 + 4) = 26\\)."],
        answer: "26 cm",
      },
      practiceSet: [
        { prompt: "Find the area of a rectangle 12 cm long and 7 cm wide.", answer: "84 square cm" },
        { prompt: "A rectangular field has area 600 square metres and breadth 20 m. Find its length.", answer: "30 m" },
        { prompt: "The side of a square is doubled. What happens to its area?", answer: "It becomes four times as big" },
        { prompt: "What is the length of the boundary of a closed figure called?", answer: "Its perimeter" },
      ],
      pyqExampleId: "046d24d9-2f17-421f-9eb1-971a93e63018",
      traps: [
        {
          title: "Mixing up perimeter and area",
          body: "Perimeter is the boundary, a length. Area is the surface enclosed, in square units.",
        },
        {
          title: "Thinking doubling the sides doubles the area",
          body: "Doubling both sides doubles the perimeter but makes the area four times as big: 2l × 2b = 4lb.",
        },
        {
          title: "Using the perimeter as the side",
          body: "A square park with perimeter 640 m has side 640 ÷ 4 = 160 m, and area 160 × 160 = 25600 square metres.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms6paar-tiles",
      name: "How many tiles cover a floor",
      intuition:
        "Each tile covers a small patch. The number of tiles is how many of those patches fit into the floor, so divide the floor's area by one tile's area. The only trap is units: a floor in metres and a tile in centimetres must be put in the same unit first.",
      definition:
        "- **Number of tiles = area of the floor ÷ area of one tile.**\n" +
        "- Change both to the **same unit** first: 1 m = 100 cm, so 1 m² = 10000 cm².\n" +
        "- When the tile fits along each side exactly, you can also count: (floor length ÷ tile length) × (floor breadth ÷ tile breadth).",
      formula: {
        label: "Tiles",
        latex: "\\text{number of tiles} = \\frac{\\text{area of the floor}}{\\text{area of one tile}}",
        symbols: [
          { symbol: "areas", meaning: "both in the same square unit" },
        ],
      },
      authoredExample: {
        prompt: "A floor 4 m long and 3 m wide is covered with square tiles of side 20 cm. How many tiles are needed?",
        steps: [
          "Floor in cm: 400 cm by 300 cm.",
          "Along the length: \\(400 \\div 20 = 20\\) tiles; along the width: \\(300 \\div 20 = 15\\) tiles.",
          "Tiles \\(= 20 \\times 15 = 300\\).",
        ],
        answer: "300 tiles",
      },
      selfCheckExample: {
        prompt: "How many tiles of 1 m² cover a room 5 m by 4 m?",
        steps: ["The room's area is 20 m², and each tile covers 1 m²."],
        answer: "20",
      },
      practiceSet: [
        { prompt: "How many square tiles of side 50 cm cover a floor 2 m by 3 m?", answer: "4 × 6 = 24" },
        { prompt: "How many square centimetres are there in one square metre?", answer: "10000" },
        { prompt: "A wall 6 m long and 2 m high is covered with tiles 30 cm by 20 cm. How many tiles?", answer: "120000 ÷ 600 = 200" },
        { prompt: "How many tiles of 10 cm by 10 cm cover a table top 1 m by 50 cm?", answer: "10 × 5 = 50" },
      ],
      pyqExampleId: "d0a15bd5-bd20-434a-b1dc-e4e11389eefd",
      traps: [
        {
          title: "Dividing metres by centimetres",
          body: "Put the floor and the tile in the same unit first. A lane 150 m by 9 m is 15000 cm by 900 cm before you divide by a tile measured in cm.",
        },
        {
          title: "Thinking 1 m² is 100 cm²",
          body: "1 m is 100 cm, so 1 m² is 100 × 100 = 10000 cm².",
        },
      ],
    },
  ],
};
