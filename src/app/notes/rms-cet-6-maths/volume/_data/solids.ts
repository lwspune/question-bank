import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_VL_SOLIDS_NOTE: SubtopicNote = {
  subtopicName: "Solid Shapes and Volume",
  title: "Solid Shapes and Volume",
  oneLineDefinition:
    "A solid shape is described by its flat or curved faces, the edges where faces meet and the corners (vertices); its volume is the space it fills, measured in cubic units.",
  whyItMatters:
    "All five questions of the chapter are on this page. Three are about faces, edges and vertices (which solid has the most faces, the faces of a cuboid, and faces plus edges plus vertices of a cuboid) and two find a volume: a water tank 6 m by 3 m by 2 m and a cube of side 3 cm.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms6vlso-faces",
      name: "Faces, edges and vertices of solids",
      intuition:
        "Pick up a matchbox. Each flat side you can lay it on is a face, each straight line where two faces meet is an edge, and each corner where edges meet is a vertex. Count them on the box and you have the cuboid's numbers: 6, 12 and 8.",
      definition:
        "- **Face**: a flat (or curved) surface of the solid.\n" +
        "- **Edge**: a line where two faces meet.\n" +
        "- **Vertex** (plural vertices): a corner where edges meet.\n" +
        "- A **cube** and a **cuboid** have the same counts: 6 faces, 12 edges, 8 vertices. A cube's faces are all squares.\n" +
        "- For any solid with only flat faces: **faces + vertices − edges = 2** (cuboid: 6 + 8 − 12 = 2).",
      table: {
        columns: ["Solid", "Faces", "Edges", "Vertices"],
        rows: [
          { cells: ["Cube", "6 (all squares)", "12", "8"] },
          { cells: ["Cuboid", "6 (rectangles)", "12", "8"] },
          { cells: ["Triangular prism", "5", "9", "6"] },
          { cells: ["Square pyramid", "5", "8", "5"] },
          { cells: ["Triangular pyramid", "4", "6", "4"] },
          { cells: ["Cylinder", "3 (2 flat, 1 curved)", "2 (curved)", "0"] },
          { cells: ["Cone", "2 (1 flat, 1 curved)", "1 (curved)", "1"] },
          { cells: ["Sphere", "1 (curved)", "0", "0"] },
        ],
        caption: "The counts most papers ask about. A curved face counts as a face.",
      },
      selfCheckExample: {
        prompt: "How many edges does a cube have?",
        steps: ["A cube is a cuboid with square faces: 12 edges."],
        answer: "12",
      },
      practiceSet: [
        { prompt: "How many vertices does a triangular prism have?", answer: "6" },
        { prompt: "Which has more faces, a square pyramid or a cylinder?", answer: "A square pyramid (5 faces against 3)" },
        { prompt: "How many vertices does a sphere have?", answer: "None" },
        { prompt: "Find the sum of the faces, edges and vertices of a cube.", answer: "6 + 12 + 8 = 26" },
      ],
      pyqExampleId: "939a2c02-ff98-48c3-a5b6-9d7b3562bade",
      traps: [
        {
          title: "Forgetting the curved face",
          body: "A cylinder has 3 faces: two flat circles and one curved surface. A cone has 2: one flat circle and one curved surface.",
        },
        {
          title: "Giving a cuboid fewer faces than a cube",
          body: "A cuboid and a cube both have 6 faces, 12 edges and 8 vertices. Only the shape of the faces differs.",
        },
        {
          title: "Mixing up edges and vertices",
          body: "Edges are the lines (a cuboid has 12); vertices are the corners (a cuboid has 8).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms6vlso-volume",
      name: "Volume of a cube and a cuboid",
      intuition:
        "Fill a box with 1 cm cubes. A box 4 cm long and 3 cm wide holds 4 × 3 = 12 cubes in one layer. If it is 2 cm tall there are 2 layers, so 24 cubes. That count of unit cubes is the volume: 24 cubic centimetres.",
      definition:
        "- **Volume** is the space a solid fills, or what a box can hold.\n" +
        "- It is measured in **cubic units**: cubic centimetres (cm³), cubic metres (m³).\n" +
        "- **Cuboid: volume = length × breadth × height.**\n" +
        "- **Cube: volume = side × side × side.**\n" +
        "- All three lengths must be in the **same unit** before you multiply.",
      formula: {
        label: "Volume",
        latex: "V_{\\text{cuboid}} = l \\times b \\times h \\qquad V_{\\text{cube}} = a \\times a \\times a = a^3",
        symbols: [
          { symbol: "l, b, h", meaning: "length, breadth and height of the cuboid" },
          { symbol: "a", meaning: "side of the cube" },
        ],
      },
      authoredExample: {
        prompt: "A box is 10 cm long, 4 cm wide and 5 cm high. Find its volume.",
        steps: ["\\(V = 10 \\times 4 \\times 5 = 200\\)."],
        answer: "200 cubic cm",
      },
      selfCheckExample: {
        prompt: "Find the volume of a cube of side 4 cm.",
        steps: ["\\(4 \\times 4 \\times 4 = 64\\)."],
        answer: "64 cubic cm",
      },
      practiceSet: [
        { prompt: "A tank is 5 m long, 2 m wide and 3 m deep. How much water can it hold?", answer: "30 cubic metres" },
        { prompt: "Find the volume of a cube of side 5 cm.", answer: "125 cubic cm" },
        { prompt: "How many 1 cm cubes fill a box 6 cm by 2 cm by 2 cm?", answer: "24" },
        { prompt: "A cuboid has volume 60 cubic cm, length 5 cm and breadth 4 cm. Find its height.", answer: "3 cm" },
      ],
      pyqExampleId: "465f79db-003a-4141-9a08-4db69a6fd5e3",
      traps: [
        {
          title: "Adding instead of multiplying",
          body: "Volume multiplies the three lengths. A tank 6 m by 3 m by 2 m holds 36 cubic metres, not 6 + 3 + 2 = 11.",
        },
        {
          title: "Squaring the side of a cube",
          body: "A cube's volume is side × side × side. A side of 3 cm gives 27 cubic cm; 3 × 3 = 9 is the area of one face.",
        },
        {
          title: "Writing square units for a volume",
          body: "Volume is in cubic units (cm³, m³). Square units (cm², m²) are for area.",
        },
      ],
    },
  ],
};
