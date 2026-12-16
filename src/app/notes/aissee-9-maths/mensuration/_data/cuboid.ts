import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_ME_CUBOID_NOTE: SubtopicNote = {
  subtopicName: "Volume of Cubes and Cuboids",
  title: "Volume of Cubes and Cuboids",
  oneLineDefinition:
    "The volume of a cuboid is length times breadth times height, a cube's is its edge cubed, and melting or joining solids never changes the total volume.",
  whyItMatters:
    "Five of the chapter's 39 questions are on cubes and cuboids. One joins equal cuboids side by side, one asks how many cuboids make a cube, one counts the unpainted small cubes inside a painted cube, and two melt solids into a single cube and ask for its edge.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9mecu-volume",
      name: "Volume of a cuboid and a cube",
      intuition:
        "A box 4 cm long, 3 cm wide and 2 cm high holds 2 layers of 4 × 3 = 12 unit cubes, so 24 unit cubes in all. Its volume is 24 cm³. Put two such boxes side by side and you simply have 48 unit cubes: joining solids adds their volumes.",
      definition:
        "- **Cuboid**: volume = l × b × h. **Cube of edge a**: volume = a³.\n" +
        "- **Joining** solids side by side: the new volume is the **sum** of the volumes.\n" +
        "- **How many small cubes fit** in a box: divide each side of the box by the small cube's edge, then multiply the three answers.\n" +
        "- **Units**: 1 m = 100 cm, so **1 m³ = 100 × 100 × 100 = 10,00,000 cm³**. Also 1 litre = 1000 cm³.",
      formula: {
        label: "Cuboid and cube",
        latex: "V_{\\text{cuboid}} = l \\times b \\times h \\qquad V_{\\text{cube}} = a^3",
        symbols: [
          { symbol: "l, b, h", meaning: "length, breadth and height" },
          { symbol: "a", meaning: "edge of the cube" },
        ],
      },
      authoredExample: {
        prompt: "Three equal boxes, each 5 cm × 7 cm × 4 cm, are placed end to end. Find the volume of the solid formed.",
        steps: [
          "One box: \\(5 \\times 7 \\times 4 = 140\\ \\text{cm}^3\\).",
          "Placing them end to end adds the volumes: \\(3 \\times 140 = 420\\ \\text{cm}^3\\).",
        ],
        answer: "420 cm³",
      },
      selfCheckExample: {
        prompt: "How many cubes of edge 2 cm fit exactly into a box 10 cm × 6 cm × 4 cm?",
        steps: ["\\(10 \\div 2 = 5\\), \\(6 \\div 2 = 3\\), \\(4 \\div 2 = 2\\), and \\(5 \\times 3 \\times 2\\)."],
        answer: "30",
      },
      practiceSet: [
        { prompt: "Find the volume of a cuboid 12 cm long, 5 cm wide and 3 cm high.", answer: "180 cm³" },
        { prompt: "Find the volume of a cube of edge 7 cm.", answer: "343 cm³" },
        { prompt: "Express 2.5 m³ in cm³.", answer: "25,00,000 cm³" },
        { prompt: "Five equal cubes of edge 3 cm are joined in a row. Find the volume of the solid.", answer: "5 × 27 = 135 cm³" },
      ],
      pyqExampleId: "915a25c8-7488-4994-bfc0-d6e0a2be22ed",
      traps: [
        {
          title: "Thinking that joining changes the volume",
          body: "Joining solids hides some faces, so the surface area changes, but the volume is just the sum of the pieces.",
        },
        {
          title: "Converting cubic metres by 100",
          body: "1 m³ is 100 cm by 100 cm by 100 cm, which is 10,00,000 cm³. So 3 m³ is 30,00,000 cm³, not 300 cm³.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9mecu-painted",
      name: "Painted cubes cut into small cubes",
      intuition:
        "Paint a big cube and cut it into small cubes. The corner pieces have paint on three faces, the pieces along the edges on two, the pieces in the middle of each face on one, and the pieces buried inside have no paint at all. Peel one layer off every face and what is left is the unpainted inner cube.",
      definition:
        "- A cube of edge n units, painted on all faces, is cut into n³ cubes of edge 1 unit.\n" +
        "- **3 faces painted**: the **8** corner cubes, whatever n is.\n" +
        "- **2 faces painted**: **12(n − 2)**, along the 12 edges.\n" +
        "- **1 face painted**: **6(n − 2)²**, in the middle of the 6 faces.\n" +
        "- **No face painted**: **(n − 2)³**, the inner cube.\n" +
        "- If the small cubes have edge 2 cm, first find n = big edge ÷ 2.",
      formula: {
        label: "Painted cube of edge n",
        latex: "\\text{3 faces: } 8 \\qquad \\text{2 faces: } 12(n-2) \\qquad \\text{1 face: } 6(n-2)^2 \\qquad \\text{none: } (n-2)^3",
        symbols: [
          { symbol: "n", meaning: "how many small cubes fit along one edge" },
        ],
      },
      authoredExample: {
        prompt: "A cube of edge 4 cm is painted on all faces and cut into 1 cm cubes. How many small cubes have paint on 3, 2, 1 and 0 faces?",
        steps: [
          "Here \\(n = 4\\), so \\(n - 2 = 2\\).",
          "3 faces: 8. 2 faces: \\(12 \\times 2 = 24\\). 1 face: \\(6 \\times 2^2 = 24\\). None: \\(2^3 = 8\\).",
          "Check: \\(8 + 24 + 24 + 8 = 64 = 4^3\\).",
        ],
        answer: "8, 24, 24 and 8",
      },
      selfCheckExample: {
        prompt: "A cube of edge 6 cm is painted on all faces and cut into 1 cm cubes. How many small cubes have no paint?",
        steps: ["\\((6 - 2)^3 = 4^3\\)."],
        answer: "64",
      },
      practiceSet: [
        { prompt: "A cube of edge 3 cm, painted on all faces, is cut into 1 cm cubes. How many have paint on exactly one face?", answer: "6 × 1² = 6" },
        { prompt: "A cube of edge 7 cm, painted on all faces, is cut into 1 cm cubes. How many have no paint?", answer: "5³ = 125" },
        { prompt: "A cube of edge 10 cm, painted on all faces, is cut into 1 cm cubes. How many have paint on three faces?", answer: "8" },
        { prompt: "A cube of edge 8 cm, painted on all faces, is cut into 1 cm cubes. How many have paint on exactly two faces?", answer: "12 × 6 = 72" },
      ],
      pyqExampleId: "3eafacd1-dcf6-42f5-8f92-d93c92b4ab75",
      traps: [
        {
          title: "Using n instead of n − 2",
          body: "The inner cube loses one layer on each side, so its edge is n − 2. For a cube of edge 6, the unpainted cubes are 4³ = 64, not 6³.",
        },
        {
          title: "Taking away only one layer",
          body: "Each edge loses a layer at both ends, so subtract 2, not 1. A cube of edge 9 has an inner cube of edge 7.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9mecu-recast",
      name: "Melting and recasting into a cube",
      intuition:
        "Melt some metal and pour it into a new shape: not a drop is lost, so the new solid has exactly the volume of the old ones put together. Find the total volume first, then the edge of a cube with that volume.",
      definition:
        "- **Volume before melting = volume after.** Add the volumes of all the pieces melted.\n" +
        "- **Edge of the new cube = cube root of the total volume.**\n" +
        "- **Number of small solids made = big volume ÷ volume of one small solid.**\n" +
        "- Know these cubes: 6³ = 216, 8³ = 512, 10³ = 1000, 11³ = 1331, 12³ = 1728, 20³ = 8000.",
      formula: {
        label: "Recasting",
        latex: "\\text{volume before} = \\text{volume after} \\qquad a = \\sqrt[3]{V}",
        symbols: [
          { symbol: "V", meaning: "total volume of the metal" },
          { symbol: "a", meaning: "edge of the new cube" },
        ],
      },
      authoredExample: {
        prompt: "Three metal cubes of edges 3 cm, 4 cm and 5 cm are melted and made into one cube. Find its edge.",
        steps: [
          "Total volume \\(= 3^3 + 4^3 + 5^3 = 27 + 64 + 125 = 216\\ \\text{cm}^3\\).",
          "Edge \\(= \\sqrt[3]{216} = 6\\) cm.",
        ],
        answer: "6 cm",
      },
      selfCheckExample: {
        prompt: "A metal block 25 cm × 10 cm × 4 cm is melted into a cube. Find the edge of the cube.",
        steps: ["Volume \\(= 1000\\ \\text{cm}^3\\), and \\(\\sqrt[3]{1000} = 10\\)."],
        answer: "10 cm",
      },
      practiceSet: [
        { prompt: "How many cubes of edge 2 cm can be cast by melting a cube of edge 8 cm?", answer: "512 ÷ 8 = 64" },
        { prompt: "A cuboid 50 cm × 20 cm × 8 cm is melted into a cube. Find the edge of the cube.", answer: "8000 cm³, edge 20 cm" },
        { prompt: "Eight cubes of edge 5 cm are melted into one cube. Find its edge.", answer: "8 × 125 = 1000 cm³, edge 10 cm" },
        { prompt: "A cube of edge 1 m is melted into cubes of edge 10 cm. How many cubes are made?", answer: "10,00,000 ÷ 1000 = 1000" },
      ],
      pyqExampleId: "9fe183a3-ed6b-4543-961e-eb15d90e9366",
      traps: [
        {
          title: "Adding the edges",
          body: "Cubes of edges 3, 4 and 5 cm make a cube of edge 6 cm, not 12 cm. Add the volumes, then take the cube root.",
        },
        {
          title: "Answering in the wrong unit",
          body: "If the sides are in cm and the options are in m, convert at the end: an edge of 200 cm is 2 m.",
        },
      ],
    },
  ],
};
