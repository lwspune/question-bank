import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_ME_SURFACE_NOTE: SubtopicNote = {
  subtopicName: "Surface Area",
  title: "Surface Area",
  oneLineDefinition:
    "The surface area of a solid is the total area of all its faces: six squares for a cube, a curved rectangle and two circles for a cylinder, and a curved sector for a cone.",
  whyItMatters:
    "Seven of the chapter's 39 questions are on surface area. Three are on a cube (its volume from the lateral surface area, the side when surface area and volume are equal, and the ratio of volumes from the ratio of surface areas), three on a cylinder (total minus curved surface area, a square rolled into a cylinder, and a curved surface area from a link between the areas), and one on two cones with equal curved surfaces.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9mesu-cube",
      name: "Surface area of a cube and a cuboid",
      intuition:
        "Unfold a cube and you get 6 equal squares, so its surface area is 6a². The four walls alone, without the top and bottom, are 4 squares: that is the lateral surface area. A cuboid unfolds into three pairs of rectangles.",
      definition:
        "- **Cube of edge a**: total surface area = **6a²**, lateral surface area (the 4 side faces) = **4a²**, volume = a³.\n" +
        "- **Cuboid**: total surface area = **2(lb + bh + hl)**, lateral surface area = **2h(l + b)**.\n" +
        "- **Ratios of two cubes**: if the edges are in the ratio m : n, the surface areas are in **m² : n²** and the volumes in **m³ : n³**. From a ratio of areas, take square roots to get the edges, then cube.\n" +
        "- Surface area and volume have different units, so they can only be **numerically** equal: for a cube, 6a² = a³ gives a = 6.",
      formula: {
        label: "Cube and cuboid",
        latex: "\\text{TSA}_{\\text{cube}} = 6a^2 \\qquad \\text{LSA}_{\\text{cube}} = 4a^2 \\qquad \\text{TSA}_{\\text{cuboid}} = 2(lb + bh + hl)",
        symbols: [
          { symbol: "a", meaning: "edge of the cube" },
          { symbol: "l, b, h", meaning: "length, breadth and height of the cuboid" },
        ],
      },
      authoredExample: {
        prompt: "The total surface area of a cube is 294 cm². Find its volume.",
        steps: [
          "\\(6a^2 = 294\\), so \\(a^2 = 49\\) and \\(a = 7\\) cm.",
          "Volume \\(= 7^3 = 343\\ \\text{cm}^3\\).",
        ],
        answer: "343 cm³",
      },
      selfCheckExample: {
        prompt: "Two cubes have edges in the ratio 3 : 4. Find the ratio of their total surface areas.",
        steps: ["Surface area goes with the edge squared: \\(3^2 : 4^2\\)."],
        answer: "9 : 16",
      },
      practiceSet: [
        { prompt: "Find the total surface area of a cube of edge 5 cm.", answer: "6 × 25 = 150 cm²" },
        { prompt: "The lateral surface area of a cube is 100 cm². Find its edge.", answer: "4a² = 100, so a = 5 cm" },
        { prompt: "Two cubes have volumes in the ratio 1 : 27. Find the ratio of their surface areas.", answer: "Edges 1 : 3, so areas 1 : 9" },
        { prompt: "Find the total surface area of a cuboid 6 cm × 4 cm × 3 cm.", answer: "2(24 + 12 + 18) = 108 cm²" },
      ],
      pyqExampleId: "bf432b30-d2c2-4df8-ade3-edecf719d963",
      traps: [
        {
          title: "Using 6a² when only the walls are meant",
          body: "Lateral surface area leaves out the top and bottom, so it is 4a². A cube with lateral surface area 36 cm² has a² = 9, not 6.",
        },
        {
          title: "Using the ratio of areas as the ratio of volumes",
          body: "Areas in the ratio 1 : 4 mean edges 1 : 2, so volumes 1 : 8. Take the square root first, then cube.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9mesu-cylinder",
      name: "Surface area of a cylinder",
      intuition:
        "Peel the label off a tin and lay it flat: it is a rectangle. One side is the distance round the tin, 2πr, and the other is the tin's height h. So the curved surface is 2πrh. Add the two circular ends, πr² each, for the total surface.",
      definition:
        "- **Curved surface area (CSA)** = 2πrh.\n" +
        "- **Total surface area (TSA)** = 2πrh + 2πr² = **2πr(r + h)**.\n" +
        "- **TSA − CSA = 2πr²**, the two circular ends.\n" +
        "- **Rolling a sheet into a cylinder**: the side that is rolled round becomes the circumference, 2πr = that side. The other side becomes the height.\n" +
        "- Take π = 22/7 when the radius is a multiple of 7; otherwise leave π in the answer if the options do.",
      formula: {
        label: "Cylinder",
        latex: "\\text{CSA} = 2\\pi rh \\qquad \\text{TSA} = 2\\pi r(r + h) \\qquad \\text{TSA} - \\text{CSA} = 2\\pi r^2",
        symbols: [
          { symbol: "r", meaning: "radius of the base" },
          { symbol: "h", meaning: "height of the cylinder" },
        ],
      },
      authoredExample: {
        prompt: "A cylinder has radius 7 cm and height 10 cm. Find its curved and total surface areas. (Use π = 22/7.)",
        steps: [
          "CSA \\(= 2 \\times \\frac{22}{7} \\times 7 \\times 10 = 440\\ \\text{cm}^2\\).",
          "The two ends: \\(2 \\times \\frac{22}{7} \\times 49 = 308\\ \\text{cm}^2\\).",
          "TSA \\(= 440 + 308 = 748\\ \\text{cm}^2\\).",
        ],
        answer: "CSA 440 cm², TSA 748 cm²",
      },
      selfCheckExample: {
        prompt: "A rectangular sheet 44 cm by 20 cm is rolled along its 44 cm side into a cylinder 20 cm tall. Find the radius. (Use π = 22/7.)",
        steps: ["The 44 cm side goes round: \\(2 \\times \\frac{22}{7} \\times r = 44\\)."],
        answer: "7 cm",
      },
      practiceSet: [
        { prompt: "Find the curved surface area of a cylinder of radius 3.5 cm and height 10 cm. (Use π = 22/7.)", answer: "220 cm²" },
        { prompt: "A cylinder has curved surface area 880 cm² and radius 7 cm. Find its height. (Use π = 22/7.)", answer: "44h = 880, so h = 20 cm" },
        { prompt: "Find the total area of the two circular ends of a cylinder of radius 14 cm. (Use π = 22/7.)", answer: "2 × 22/7 × 196 = 1232 cm²" },
        { prompt: "The curved surface area of a cylinder equals the total area of its two ends. How are its radius and height related?", answer: "2πrh = 2πr², so h = r" },
      ],
      pyqExampleId: "eb36ac8f-2a1d-4e39-ab85-4e9d3f8030b3",
      traps: [
        {
          title: "Using the diameter as the radius",
          body: "A cylinder with base diameter 14 cm has r = 7 cm. Halve the diameter before you use any formula.",
        },
        {
          title: "Giving the curved area when the total is asked",
          body: "The total surface area adds both circular ends, 2πr², to the curved surface 2πrh.",
        },
        {
          title: "Rolling along the wrong side",
          body: "Only the side that wraps round becomes 2πr. The other side of the sheet is the height of the cylinder.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9mesu-cone",
      name: "Curved surface area of a cone",
      intuition:
        "A cone's curved surface is a sloping sheet. Its area depends on the radius of the base and the slant height l, the distance from the tip down the side to the rim. The slant height, the height and the radius form a right triangle.",
      definition:
        "- **Slant height**: l = √(r² + h²).\n" +
        "- **Curved surface area** = **πrl**. **Total surface area** = πrl + πr² = πr(l + r).\n" +
        "- If two cones have **equal curved surface areas**, then r₁l₁ = r₂l₂, so the **radii are in the inverse ratio of the slant heights**.",
      formula: {
        label: "Cone",
        latex: "l = \\sqrt{r^2 + h^2} \\qquad \\text{CSA} = \\pi r l \\qquad \\text{TSA} = \\pi r(l + r)",
        symbols: [
          { symbol: "r", meaning: "radius of the base" },
          { symbol: "h", meaning: "height, straight up from the base to the tip" },
          { symbol: "l", meaning: "slant height, along the side" },
        ],
      },
      authoredExample: {
        prompt: "A cone has radius 6 cm and height 8 cm. Find its slant height and its curved surface area, leaving π in the answer.",
        steps: [
          "\\(l = \\sqrt{6^2 + 8^2} = \\sqrt{100} = 10\\) cm.",
          "CSA \\(= \\pi \\times 6 \\times 10 = 60\\pi\\ \\text{cm}^2\\).",
        ],
        answer: "l = 10 cm, CSA = 60π cm²",
      },
      selfCheckExample: {
        prompt: "A cone has radius 7 cm and slant height 10 cm. Find its curved surface area. (Use π = 22/7.)",
        steps: ["\\(\\frac{22}{7} \\times 7 \\times 10\\)."],
        answer: "220 cm²",
      },
      practiceSet: [
        { prompt: "Find the slant height of a cone with radius 5 cm and height 12 cm.", answer: "√(25 + 144) = 13 cm" },
        { prompt: "Find the total surface area of a cone with radius 3 cm and slant height 5 cm, leaving π in the answer.", answer: "π × 3 × (5 + 3) = 24π cm²" },
        { prompt: "Two cones have equal curved surface areas and radii in the ratio 2 : 3. Find the ratio of their slant heights.", answer: "3 : 2" },
        { prompt: "A cone has curved surface area 66π cm² and radius 6 cm. Find its slant height.", answer: "6l = 66, so l = 11 cm" },
      ],
      pyqExampleId: "7a43430c-34ae-4b58-b156-b96f6e0e4215",
      traps: [
        {
          title: "Using the height instead of the slant height",
          body: "The curved surface uses l, the slant height. With r = 6 and h = 8, use l = 10 in πrl, not 8.",
        },
        {
          title: "Keeping the ratio the same way round",
          body: "Equal areas make r and l trade off: the cone with the longer slant has the smaller radius. Slant heights 2 : 5 give radii 5 : 2.",
        },
      ],
    },
  ],
};
