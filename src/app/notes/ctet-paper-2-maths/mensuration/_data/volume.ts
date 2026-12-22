import type { SubtopicNote } from "@/app/notes/_types";

export const C2_MA_ME_VOLUME_NOTE: SubtopicNote = {
  subtopicName: "Surface Area and Volume",
  title: "Surface Area and Volume",
  oneLineDefinition:
    "Surface area is the total area of the faces of a solid and volume is the space it fills, found for the cube, the cuboid and the cylinder, with capacity measured in litres.",
  whyItMatters:
    "11 questions: two from August 2023, two from January 2024, one from July 2024, two from December 2024 (one on 14 Dec, one on 15 Dec) and four from the 2026 papers (7 Feb, 8 Feb, 1 Mar). Cylinders are asked most: curved surface, volume, capacity in litres, and what happens when the radius or height changes. Then the cost of painting or plastering a box or a pool, and solids melted or cut into new shapes.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "c2mmevo-cuboid",
      name: "Surface area of a cuboid and a cube",
      intuition:
        "Open a box out flat and you see six rectangles in three matching pairs. The surface area is the paper you would need to cover all of them.",
      definition:
        "- A **cuboid** of length \\(l\\), breadth \\(b\\) and height \\(h\\) has three pairs of equal faces. Total surface area = \\(2(lb + bh + hl)\\).\n" +
        "- The four side faces (the **walls** of a room) make the **lateral surface area** = \\(2h(l + b)\\), the perimeter of the base times the height.\n" +
        "- A **cube** of edge \\(a\\) has six equal square faces: surface area = \\(6a^2\\).\n" +
        "- **Open at the top** (a pool, a tank, a box without a lid): area = base + four walls = \\(lb + 2h(l + b)\\).\n" +
        "- **Cost** = area × rate. If the rate is per 100 cm², divide the area by 100 first.\n" +
        "- **Thickness:** the inner length and breadth are each the outer one minus two thicknesses. The inner height loses two thicknesses if the box is closed, but only one (the base) if it is open at the top.",
      formula: {
        label: "Cuboid and cube",
        latex: "S_{\\text{cuboid}} = 2(lb + bh + hl),\\quad S_{\\text{walls}} = 2h(l + b),\\quad S_{\\text{cube}} = 6a^2",
        symbols: [
          { symbol: "l, b, h", meaning: "length, breadth and height of the cuboid" },
          { symbol: "a", meaning: "edge of the cube" },
        ],
      },
      authoredExample: {
        prompt:
          "A closed box 30 cm × 20 cm × 10 cm is to be covered all over with paper costing ₹ 5 per 100 cm². Find the cost.",
        steps: [
          "Total surface area = \\(2(30 \\times 20 + 20 \\times 10 + 10 \\times 30) = 2(600 + 200 + 300) = 2200\\) cm².",
          "The rate is per 100 cm², so cost = \\(\\frac{2200}{100} \\times 5 = 22 \\times 5\\).",
        ],
        answer: "₹ 110",
      },
      selfCheckExample: {
        prompt:
          "A water tank open at the top is 6 m long, 4 m wide and 2 m deep. What area of its floor and walls must be painted?",
        steps: [
          "Floor = \\(6 \\times 4 = 24\\) m².",
          "Four walls = \\(2 \\times 2 \\times (6 + 4) = 40\\) m². There is no top.",
          "Total = \\(24 + 40 = 64\\) m².",
        ],
        answer: "64 m²",
      },
      practiceSet: [
        { prompt: "Find the surface area of a cube of edge 5 cm.", answer: "150 cm²" },
        { prompt: "A room is 5 m long, 4 m wide and 3 m high. Find the area of its four walls.", answer: "54 m²", method: "\\(2 \\times 3 \\times (5 + 4)\\)." },
        { prompt: "The surface area of a cube is 216 cm². What is its edge?", answer: "6 cm", method: "\\(6a^2 = 216\\) gives \\(a^2 = 36\\)." },
        { prompt: "A closed wooden box has outer measures 52 cm × 42 cm × 32 cm and its wood is 1 cm thick. What are its inner measures?", answer: "50 cm × 40 cm × 30 cm" },
      ],
      pyqExampleId: "b3d1d0ee-5c76-4a6b-b992-ca682d97a12d",
      traps: [
        {
          title: "No lid, no top face",
          body: "A pool or an open box has five faces, not six. Using \\(2(lb + bh + hl)\\) adds a top that is not there.",
        },
        {
          title: "Thickness in an open box",
          body: "Length and breadth each lose two thicknesses, but the height of an open box loses only one, for the base.",
        },
        {
          title: "Read the rate",
          body: "₹ 20 per 100 cm² is ₹ 0.20 per cm². Multiplying the whole area by 20 gives an answer one hundred times too big.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2mmevo-cylinder",
      name: "Curved surface and volume of a cylinder",
      intuition:
        "Cut a tin's label straight down and lay it flat: it is a rectangle as long as the circle round the base and as wide as the tin is tall. The volume is the base circle stacked up to the height.",
      definition:
        "- **Curved (lateral) surface area** = circumference of the base × height = \\(2\\pi r h\\).\n" +
        "- **Total surface area** = curved surface + two circular ends = \\(2\\pi r h + 2\\pi r^2 = 2\\pi r(r + h)\\).\n" +
        "- **Volume** = area of base × height = \\(\\pi r^2 h\\). The same rule (base area × height) gives the volume of a cuboid.\n" +
        "- **Capacity:** 1 mL = 1 cm³, 1 L = 1000 cm³, and 1 m³ = 1000000 cm³ = 1000 L.\n" +
        "- **Changing size:** the volume depends on \\(r^2\\) and on \\(h\\). Halving the radius makes it one-fourth; doubling the height makes it twice.\n" +
        "- If the base area or circumference is given, find \\(r\\) from it first.",
      formula: {
        label: "Cylinder",
        latex: "S_{\\text{curved}} = 2\\pi r h,\\quad S_{\\text{total}} = 2\\pi r(r + h),\\quad V = \\pi r^2 h",
        symbols: [
          { symbol: "r", meaning: "radius of the base" },
          { symbol: "h", meaning: "height (or length) of the cylinder" },
        ],
      },
      authoredExample: {
        prompt:
          "A cylinder has radius 7 cm and height 20 cm. Find its curved surface area, its total surface area and its capacity in litres. (Use \\(\\pi = \\frac{22}{7}\\))",
        steps: [
          "Curved surface = \\(2 \\times \\frac{22}{7} \\times 7 \\times 20 = 880\\) cm².",
          "Total surface = \\(2 \\times \\frac{22}{7} \\times 7 \\times (7 + 20) = 44 \\times 27 = 1188\\) cm².",
          "Volume = \\(\\frac{22}{7} \\times 7 \\times 7 \\times 20 = 3080\\) cm³. Divide by 1000 for litres.",
        ],
        answer: "880 cm², 1188 cm², 3.08 litres",
      },
      selfCheckExample: {
        prompt:
          "The radius of a cylinder is doubled and its height is halved. How does its volume change?",
        steps: [
          "The new volume is \\(\\pi (2r)^2 \\times \\frac{h}{2} = \\pi \\times 4r^2 \\times \\frac{h}{2} = 2\\pi r^2 h\\).",
          "That is twice the old volume \\(\\pi r^2 h\\).",
        ],
        answer: "It becomes twice the original volume",
      },
      practiceSet: [
        { prompt: "The curved surface area of a cylinder of radius 7 cm is 1320 cm². Find its height. (Use \\(\\pi = \\frac{22}{7}\\))", answer: "30 cm", method: "\\(2\\pi r = 44\\) cm, and \\(1320 \\div 44 = 30\\)." },
        { prompt: "Find the capacity in litres of a cylinder of radius 10 cm and height 14 cm. (Use \\(\\pi = \\frac{22}{7}\\))", answer: "4.4 litres", method: "Volume = 4400 cm³." },
        { prompt: "How many litres make 1 m³?", answer: "1000 litres" },
        { prompt: "A cylinder has base circumference 88 cm and height 12 cm. Find its curved surface area.", answer: "1056 cm²", method: "Circumference × height." },
      ],
      pyqExampleId: "0f239ad1-d353-49ae-8c6c-d387ecf7293f",
      traps: [
        {
          title: "Curved is not total",
          body: "Curved surface is \\(2\\pi r h\\) alone. Add the two ends, \\(2\\pi r^2\\), only when the question asks for the total surface.",
        },
        {
          title: "Cubic units convert in thousands",
          body: "1 m³ is 1000000 cm³, not 100 cm³, and 1 litre is 1000 cm³. Convert the lengths to one unit before you multiply.",
        },
        {
          title: "The radius counts twice",
          body: "Volume depends on \\(r^2\\). Halving the radius alone cuts the volume to one-fourth, not to one-half.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2mmevo-recast",
      name: "Melting, recasting and cutting solids",
      intuition:
        "When metal is melted and poured into a new mould, none of it is lost, so the volume stays the same. The shape changes, so the surface area usually does not stay the same.",
      definition:
        "- **Melting and recasting:** volume of the old solid (or solids) = volume of the new solid.\n" +
        "- To find the **edge of a new cube**, add the volumes, then find the number whose cube is that total.\n" +
        "- **Cutting** a cube of edge \\(A\\) into small cubes of edge \\(a\\) gives \\(\\left(\\frac{A}{a}\\right)^3\\) cubes. The volume stays the same.\n" +
        "- Cutting makes new faces, so the **total surface area grows**: with \\(\\frac{A}{a} = k\\), the small cubes together have \\(k\\) times the surface area of the big cube.\n" +
        "- The number of small boxes that fit = volume of the big box ÷ volume of one small box (when they fit exactly).\n" +
        "- Know the cubes 1, 8, 27, 64, 125, 216, 343, 512, 729, 1000, 1331, 1728.",
      formula: {
        label: "Volume is kept",
        latex: "V_{\\text{old}} = V_{\\text{new}},\\qquad n = \\left(\\frac{A}{a}\\right)^3",
        symbols: [
          { symbol: "n", meaning: "number of small cubes cut from a big cube" },
          { symbol: "A, a", meaning: "edges of the big and the small cube" },
        ],
      },
      authoredExample: {
        prompt:
          "A metal cuboid 16 cm × 8 cm × 4 cm is melted and recast into a cube. Find the edge of the cube and by how much its surface area is less than the cuboid's.",
        steps: [
          "Volume of the cuboid = \\(16 \\times 8 \\times 4 = 512\\) cm³. Since \\(8^3 = 512\\), the cube has edge 8 cm.",
          "Surface of the cube = \\(6 \\times 8^2 = 384\\) cm².",
          "Surface of the cuboid = \\(2(16 \\times 8 + 8 \\times 4 + 4 \\times 16) = 2(128 + 32 + 64) = 448\\) cm².",
          "Difference = \\(448 - 384 = 64\\) cm².",
        ],
        answer: "Edge 8 cm; the surface area is 64 cm² less",
      },
      selfCheckExample: {
        prompt:
          "A cube of edge 10 cm is cut into cubes of edge 2 cm. How many small cubes are made, and how does their total surface area compare with the big cube's?",
        steps: [
          "Number = \\((10 \\div 2)^3 = 125\\).",
          "Big cube: \\(6 \\times 100 = 600\\) cm². Small cubes: \\(125 \\times 6 \\times 4 = 3000\\) cm².",
          "\\(3000 \\div 600 = 5\\).",
        ],
        answer: "125 cubes, with five times the surface area",
      },
      practiceSet: [
        { prompt: "A cube of edge 6 cm is melted and cast into a cuboid with base 9 cm × 4 cm. Find the height of the cuboid.", answer: "6 cm", method: "\\(216 \\div 36\\)." },
        { prompt: "How many cubes of edge 2 cm can be cut from a cuboid 10 cm × 6 cm × 4 cm?", answer: "30", method: "\\(240 \\div 8\\)." },
        { prompt: "When a solid is melted and recast into another shape, which stays the same: its volume or its surface area?", answer: "Its volume" },
        { prompt: "Eight cubes of edge 1 cm are joined to make one cube. What is its edge?", answer: "2 cm" },
      ],
      pyqExampleId: "0d77a0d9-4c88-4bd1-bec2-6fcc400cfa4f",
      traps: [
        {
          title: "Edges do not add",
          body: "Cubes of edges 3 cm, 4 cm and 5 cm do not melt into a cube of edge 12 cm. Add the volumes (27 + 64 + 125 = 216 cm³), then find the number whose cube is 216: the edge is 6 cm.",
        },
        {
          title: "Surface area is not kept",
          body: "Only the volume stays the same. Cutting a cube adds new faces, so the total surface area of the pieces is larger; recasting into a cube usually lowers it.",
        },
      ],
    },
  ],
};
