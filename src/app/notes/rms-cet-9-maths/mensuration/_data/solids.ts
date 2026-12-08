import type { SubtopicNote } from "@/app/notes/_types";

export const RMS9_ME_SOLIDS_NOTE: SubtopicNote = {
  subtopicName: "Surface Area and Volume of Solids",
  title: "Surface Area and Volume of Solids",
  oneLineDefinition:
    "Volume is the space a solid fills, in cubic units; surface area is the area of all its faces, in square units; cubes, cuboids and cylinders each have a formula for both.",
  whyItMatters:
    "Twelve of the chapter's 21 questions are on solids: four on cubes and cuboids (volume, the longest pole in a room, a box painted on five faces, small cubes cut from a big one), five on cylinders (curved surface area, total surface area, and what happens when the radius and height change), and three on faces, edges and corners.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms9meso-cuboid",
      name: "Cubes and cuboids",
      intuition:
        "A box 4 cm long, 3 cm wide and 2 cm high holds 2 layers of 4 × 3 unit cubes, so 24 cm³. Its surface is six rectangles in three equal pairs: top and bottom, front and back, the two ends.",
      definition:
        "- **Cuboid**: volume = l × b × h; total surface area = 2(lb + bh + hl); diagonal = √(l² + b² + h²).\n" +
        "- **Cube of side a**: volume = a³; surface area = 6a²; diagonal = a√3.\n" +
        "- The **longest rod** that fits in a room lies along the room's diagonal.\n" +
        "- An open box (no top or no bottom) has **five** faces: lb + 2(l + b)h.\n" +
        "- The number of small cubes cut from a cuboid: divide **each** side by the small cube's side, then multiply.",
      formula: {
        label: "Cuboid",
        latex: "V = lbh \\qquad \\text{TSA} = 2(lb + bh + hl) \\qquad \\text{diagonal} = \\sqrt{l^2 + b^2 + h^2}",
        symbols: [
          { symbol: "l, b, h", meaning: "length, breadth and height" },
        ],
      },
      authoredExample: {
        prompt: "A room is 12 m long, 4 m wide and 3 m high. Find the length of the longest rod that fits in it.",
        steps: [
          "The longest rod lies along the diagonal.",
          "Diagonal \\(= \\sqrt{12^2 + 4^2 + 3^2} = \\sqrt{144 + 16 + 9} = \\sqrt{169} = 13\\) m.",
        ],
        answer: "13 m",
      },
      selfCheckExample: {
        prompt: "How many cubes of side 3 cm can be cut from a cuboid 9 cm by 6 cm by 3 cm?",
        steps: ["\\(3 \\times 2 \\times 1 = 6\\)."],
        answer: "6",
      },
      practiceSet: [
        { prompt: "A cube has a surface area of 150 cm². Find its volume.", answer: "6a² = 150, a = 5, volume 125 cm³" },
        { prompt: "A face of a cube has a perimeter of 24 cm. Find the cube's volume.", answer: "Side 6 cm, volume 216 cm³" },
        { prompt: "An open tank (no top) is 3 m by 2 m by 1 m. Find the area of its inside surface.", answer: "6 + 2(5)(1) = 16 m²" },
        { prompt: "Find the diagonal of a cube of side 4 cm.", answer: "4√3 cm" },
      ],
      pyqExampleId: "962e2459-7cb1-4a3a-a393-5f4a04811361",
      traps: [
        {
          title: "Dividing volumes when the sides do not divide evenly",
          body: "From a 10 × 10 × 10 box only 3 × 3 × 3 = 27 cubes of side 3 fit, though 1000 ÷ 27 is about 37. Divide side by side, and keep only whole numbers.",
        },
        {
          title: "Counting six faces for an open box",
          body: "Read whether the top or the bottom is missing. A box painted on the outside except its bottom has five faces painted.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms9meso-cylinder",
      name: "Cylinders",
      intuition:
        "Peel the label off a tin and unroll it: it is a rectangle as long as the circle's circumference, 2πr, and as tall as the tin, h. That rectangle is the curved surface. Add the two circular ends for the total surface. The volume is the circle's area stacked h high.",
      definition:
        "- **Curved surface area (CSA)** = 2πrh.\n" +
        "- **Total surface area (TSA)** = 2πrh + 2πr² = **2πr(r + h)**.\n" +
        "- **Volume** = πr²h.\n" +
        "- **Scaling**: the volume goes with r² × h and the CSA with r × h. Doubling r multiplies the volume by 4 but the CSA by 2.\n" +
        "- **Ratios** of two cylinders: volumes are in the ratio r₁²h₁ : r₂²h₂, and π cancels.",
      formula: {
        label: "Cylinder",
        latex: "\\text{CSA} = 2\\pi rh \\qquad \\text{TSA} = 2\\pi r(r + h) \\qquad V = \\pi r^2 h",
        symbols: [
          { symbol: "r", meaning: "radius of the base" },
          { symbol: "h", meaning: "height" },
        ],
      },
      authoredExample: {
        prompt: "A cylinder has radius 7 cm and volume 1540 cm³. Find its height and its curved surface area. (Take π = 22/7.)",
        steps: [
          "\\(\\pi r^2 = \\frac{22}{7} \\times 49 = 154\\), so \\(h = 1540 \\div 154 = 10\\) cm.",
          "CSA \\(= 2 \\times \\frac{22}{7} \\times 7 \\times 10 = 440\\ \\text{cm}^2\\).",
        ],
        answer: "h = 10 cm, CSA = 440 cm²",
      },
      selfCheckExample: {
        prompt: "The radius of a cylinder is tripled and its height kept the same. By what factor does its volume change?",
        steps: ["Volume goes with \\(r^2\\): \\(3^2 = 9\\)."],
        answer: "9 times",
      },
      practiceSet: [
        { prompt: "Find the curved surface area of a cylinder of radius 14 cm and height 5 cm. (π = 22/7)", answer: "440 cm²" },
        { prompt: "A cylinder of radius 7 cm has a total surface area of 616 cm². Find its height. (π = 22/7)", answer: "44(7 + h) = 616, h = 7 cm" },
        { prompt: "Two cylinders have radii in the ratio 1 : 2 and heights in the ratio 4 : 1. Find the ratio of their volumes.", answer: "1 × 4 : 4 × 1 = 1 : 1" },
        { prompt: "The height of a cylinder is halved and its radius kept the same. What happens to its curved surface area?", answer: "It is halved" },
      ],
      pyqExampleId: "ec15c19f-97ef-4035-be2e-b4ff61f682ad",
      traps: [
        {
          title: "Using diameter for radius",
          body: "If the question gives a diameter of 14 cm, the radius is 7 cm. Putting 14 into πr² makes the volume four times too big.",
        },
        {
          title: "Scaling the volume like the surface",
          body: "Volume has r SQUARED. Radius ×3 and height ×⅓ leaves r × h the same but makes r² × h three times as large.",
        },
        {
          title: "CSA when TSA is asked",
          body: "Total surface area adds the two circular ends: 2πr(r + h), not 2πrh.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms9meso-faces",
      name: "Faces, edges and corners: Euler's formula and painted cubes",
      intuition:
        "A cube has 6 faces, 12 edges and 8 corners, and 6 + 8 − 12 = 2. Every solid with flat faces and no holes gives 2 the same way, so if you know two of the three counts you can find the third. Painted cubes use the same picture: a small cube's painted faces depend on whether it sits at a corner, on an edge or in the middle of a face.",
      definition:
        "- **Euler's formula** for a polyhedron: **F + V − E = 2** (faces, vertices or corners, edges).\n" +
        "- A cube of side n cut into n³ unit cubes, painted on all faces:\n" +
        "- **3 faces painted**: the 8 corner cubes.\n" +
        "- **2 faces painted**: 12(n − 2), along the edges.\n" +
        "- **1 face painted**: 6(n − 2)², the middle of each face.\n" +
        "- **No face painted**: (n − 2)³, the inside.\n" +
        "- Cutting a solid makes a **new face** that was inside, so it is unpainted, and it brings new unpainted edges.",
      formula: {
        label: "Euler's formula and painted cubes",
        latex: "F + V - E = 2 \\qquad \\text{one face painted} = 6(n-2)^2",
        symbols: [
          { symbol: "F, V, E", meaning: "faces, vertices, edges" },
          { symbol: "n", meaning: "the big cube's side in unit cubes" },
        ],
      },
      authoredExample: {
        prompt: "A polyhedron has 8 faces and 12 vertices. How many edges does it have?",
        steps: [
          "\\(F + V - E = 2\\): \\(8 + 12 - E = 2\\).",
          "\\(E = 18\\).",
        ],
        answer: "18 edges",
      },
      selfCheckExample: {
        prompt: "A cube of side 4 cm, painted on all faces, is cut into 1 cm cubes. How many have no face painted?",
        steps: ["\\((4 - 2)^3 = 8\\)."],
        answer: "8",
      },
      practiceSet: [
        { prompt: "A polyhedron has 6 faces and 12 edges. How many vertices does it have?", answer: "8" },
        { prompt: "A painted cube of side 4 cm is cut into 1 cm cubes. How many have exactly two faces painted?", answer: "12 × 2 = 24" },
        { prompt: "A painted cube of side 6 cm is cut into 1 cm cubes. How many have exactly one face painted?", answer: "6 × 16 = 96" },
        { prompt: "A triangular prism has 5 faces and 6 vertices. Check Euler's formula by finding its edges.", answer: "5 + 6 − E = 2, E = 9" },
      ],
      pyqExampleId: "c3265505-ddbc-4463-a94e-1a33112ed8a8",
      traps: [
        {
          title: "Using n instead of n − 2",
          body: "On a face of a 4 × 4 painted cube, the one-face cubes are the middle 2 × 2 = 4, not 16: the border cubes touch an edge and have two painted faces.",
        },
        {
          title: "Flipping the signs in Euler's formula",
          body: "It is faces PLUS vertices MINUS edges equals 2. Edges are always the biggest of the three numbers.",
        },
      ],
    },
  ],
};
