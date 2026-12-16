import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_VL_CUBES_NOTE: SubtopicNote = {
  subtopicName: "Cubes and Cuboids",
  title: "Cubes and Cuboids",
  oneLineDefinition:
    "The volume of a cuboid is length × breadth × height and of a cube side × side × side; joining, cutting or melting solids keeps the total volume the same.",
  whyItMatters:
    "All ten questions of the chapter are on this page. Four find a volume, the side of a cube or a missing length, four join small cubes together or cut a big cube into small ones, and two melt one solid and make another.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais6vlcu-volume",
      name: "Volume of a cube and a cuboid",
      intuition:
        "Volume is the space a solid fills, counted in small unit cubes. A box 4 cm long, 3 cm wide and 2 cm high holds one layer of 4 × 3 = 12 one-centimetre cubes, and 2 such layers, so 24 cubes. That is 24 cm³.",
      definition:
        "- **Volume of a cuboid = length × breadth × height.**\n" +
        "- **Volume of a cube = side × side × side** (all three edges are equal).\n" +
        "- Volume is in **cubic units**: cm³ (cu. cm) or m³.\n" +
        "- **Side of a cube from its volume**: find the number that, multiplied by itself three times, gives the volume. Learn 1, 8, 27, 64, 125, 216, 343, 512, 729, 1000 (the cubes of 1 to 10).\n" +
        "- **Missing length of a cuboid = volume ÷ (the other two lengths multiplied).**\n" +
        "- The **perimeter of a face** is 2 × (its two sides added). Use it to find a missing side first.\n" +
        "- **1 m = 100 cm**, and 1 litre = 1000 cm³.",
      formula: {
        label: "Volume of a cuboid and a cube",
        latex: "V_{\\text{cuboid}} = l \\times b \\times h \\qquad V_{\\text{cube}} = a \\times a \\times a = a^3",
        symbols: [
          { symbol: "l, b, h", meaning: "length, breadth (width) and height of the cuboid" },
          { symbol: "a", meaning: "the side (edge) of the cube" },
        ],
      },
      authoredExample: {
        prompt: "Find the volume of a cuboid 12 cm long, 5 cm wide and 4 cm high. Then find the side of a cube whose volume is 125 cm³.",
        steps: [
          "Cuboid: \\(12 \\times 5 \\times 4 = 240\\) cm³.",
          "Cube: which number times itself three times gives 125? \\(5 \\times 5 \\times 5 = 125\\), so the side is 5 cm.",
        ],
        answer: "240 cm³; 5 cm",
      },
      selfCheckExample: {
        prompt: "A box is 15 cm long and 6 cm high, and it holds 720 cm³. How wide is it?",
        steps: ["Width \\(= 720 \\div (15 \\times 6) = 720 \\div 90\\)."],
        answer: "8 cm",
      },
      practiceSet: [
        { prompt: "Find the volume of a cube of side 7 cm.", answer: "343 cm³" },
        { prompt: "The volume of a cube is 27 cm³. Find its side.", answer: "3 cm" },
        { prompt: "A cuboid is 20 cm long and 5 cm wide, and its volume is 1500 cm³. Find its height.", answer: "1500 ÷ 100 = 15 cm" },
        { prompt: "One face of a cuboid is a rectangle 9 cm long with a perimeter of 30 cm. The cuboid is 5 cm high. Find its volume.", answer: "Breadth 6 cm, so 9 × 6 × 5 = 270 cm³" },
      ],
      pyqExampleId: "a06e8211-ee9f-4537-81b9-76b4823f3597",
      traps: [
        {
          title: "Squaring instead of cubing",
          body: "A cube of side 5 cm has volume 5 × 5 × 5 = 125 cm³. 5 × 5 = 25 is the area of one face, not the volume.",
        },
        {
          title: "Dividing the volume by 3 to get the side",
          body: "The side of a cube of volume 64 cm³ is 4 cm (4 × 4 × 4 = 64), not 64 ÷ 3.",
        },
        {
          title: "Answering in the wrong unit",
          body: "If the answer comes out as 100 cm but the options are in metres, write it as 1 m. Check the units in the options.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6vlcu-join",
      name: "Joining and cutting cubes",
      intuition:
        "Gluing cubes together does not add or lose any space, so the new solid's volume is all the small volumes added. Cutting a big cube into small ones is the same in reverse: the small volumes add back up to the big one.",
      definition:
        "- **Joining**: volume of the new solid = volume of one piece × number of pieces.\n" +
        "- Three cubes of side \\(a\\) in a row make a cuboid \\(3a\\) long, \\(a\\) wide and \\(a\\) high.\n" +
        "- **Cutting**: number of small cubes = big volume ÷ small volume.\n" +
        "- The same count: (big side ÷ small side) along each edge, multiplied three times.\n" +
        "- **8 small cubes** make one cube with **double the side**; 27 make one with three times the side.",
      formula: {
        label: "Number of small cubes",
        latex: "\\text{number of small cubes} = \\frac{\\text{volume of the big cube}}{\\text{volume of one small cube}} = \\left(\\frac{A}{a}\\right)^3",
        symbols: [
          { symbol: "A", meaning: "side of the big cube" },
          { symbol: "a", meaning: "side of each small cube" },
        ],
      },
      authoredExample: {
        prompt: "Five cubes of edge 3 cm are joined in a row. Find the length, breadth and height of the cuboid formed, and its volume.",
        steps: [
          "In a row the lengths add: \\(5 \\times 3 = 15\\) cm long, 3 cm wide and 3 cm high.",
          "Volume \\(= 15 \\times 3 \\times 3 = 135\\) cm³.",
          "Check: one cube is \\(3 \\times 3 \\times 3 = 27\\) cm³, and \\(5 \\times 27 = 135\\) cm³.",
        ],
        answer: "15 cm × 3 cm × 3 cm; 135 cm³",
      },
      selfCheckExample: {
        prompt: "A cube of side 8 cm is cut into small cubes of side 4 cm. How many small cubes are made?",
        steps: ["Along each edge \\(8 \\div 4 = 2\\) cubes, so \\(2 \\times 2 \\times 2\\)."],
        answer: "8",
      },
      practiceSet: [
        { prompt: "Two cubes of edge 5 cm are joined end to end. Find the volume of the cuboid formed.", answer: "2 × 125 = 250 cm³" },
        { prompt: "27 small cubes of edge 1 cm are arranged into one large cube. What is the edge of the large cube?", answer: "3 cm" },
        { prompt: "How many cubes of side 3 cm can be cut from a cube of side 12 cm?", answer: "4 × 4 × 4 = 64" },
        { prompt: "A cuboid 6 cm long, 4 cm wide and 2 cm high is cut into cubes of side 2 cm. How many cubes are made?", answer: "3 × 2 × 1 = 6" },
      ],
      pyqExampleId: "363e3304-08e3-4501-9070-fe4affa754ae",
      traps: [
        {
          title: "Making every edge of the joined solid longer",
          body: "Three cubes of edge 5 cm in a row make a cuboid 15 cm × 5 cm × 5 cm. Only the length grows, not the width and height.",
        },
        {
          title: "Counting along one edge only",
          body: "A cube of side 9 cm cut into 3 cm cubes gives 3 cubes along one edge, but 3 × 3 × 3 = 27 cubes in all.",
        },
        {
          title: "Giving one piece's volume",
          body: "When cubes are joined, the new volume is all of them together. One cube's volume is only part of it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6vlcu-melt",
      name: "Melting one solid into another",
      intuition:
        "When a block of metal or wax is melted and poured into a new shape, none of it is lost. The shape changes, but the amount of material, the volume, stays exactly the same.",
      definition:
        "- **Melting and recasting keeps the volume the same.**\n" +
        "- Step 1: find the volume of the solid that is melted.\n" +
        "- Step 2: set the new solid's volume equal to it.\n" +
        "- **New cube**: find the side whose cube is that volume.\n" +
        "- **New cuboid with two lengths known**: missing length = volume ÷ (the two known lengths multiplied).",
      formula: {
        label: "Melting and recasting",
        latex: "\\text{volume of the new solid} = \\text{volume of the solid melted}",
        symbols: [{ symbol: "volume", meaning: "length × breadth × height, or side × side × side" }],
      },
      authoredExample: {
        prompt: "A metal cuboid 5 cm long, 5 cm wide and 40 cm high is melted and made into a cube. Find the side of the cube.",
        steps: [
          "Volume of the cuboid: \\(5 \\times 5 \\times 40 = 1000\\) cm³.",
          "The cube has the same volume, 1000 cm³.",
          "\\(10 \\times 10 \\times 10 = 1000\\), so the side is 10 cm.",
        ],
        answer: "10 cm",
      },
      selfCheckExample: {
        prompt: "A cube of side 4 cm is melted and made into a cuboid 8 cm long and 4 cm wide. Find the height of the cuboid.",
        steps: ["Volume \\(= 64\\) cm³, and \\(64 \\div (8 \\times 4) = 64 \\div 32\\)."],
        answer: "2 cm",
      },
      practiceSet: [
        { prompt: "A metal cuboid 2 cm × 4 cm × 8 cm is melted and made into a cube. Find the side of the cube.", answer: "Volume 64 cm³, so 4 cm" },
        { prompt: "A cube of side 10 cm is melted and made into a cuboid 25 cm long and 8 cm wide. Find the height of the cuboid.", answer: "1000 ÷ 200 = 5 cm" },
        { prompt: "A metal cube of side 6 cm is melted and made into small cubes of side 3 cm. How many small cubes are made?", answer: "216 ÷ 27 = 8" },
        { prompt: "A metal block 9 cm × 3 cm × 1 cm is melted and made into a cube. Find the side of the cube.", answer: "Volume 27 cm³, so 3 cm" },
      ],
      pyqExampleId: "0a659a4f-deba-4afd-ba5b-8b1aff20b173",
      traps: [
        {
          title: "Keeping the old lengths",
          body: "Melting keeps the volume, not the lengths. A cuboid 5 cm × 5 cm × 40 cm becomes a cube of side 10 cm, not 5 cm or 40 cm.",
        },
        {
          title: "Adding the lengths instead of multiplying",
          body: "The volume of a 2 cm × 4 cm × 8 cm block is 2 × 4 × 8 = 64 cm³. Adding 2 + 4 + 8 = 14 gives nothing useful.",
        },
      ],
    },
  ],
};
