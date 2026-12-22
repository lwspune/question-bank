import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_M3_CUBOIDS_NOTE: SubtopicNote = {
  subtopicName: "Cubes and Cuboids",
  title: "Cubes and Cuboids",
  oneLineDefinition:
    "Every box question starts from three edges: multiply them for the space inside, double the three face areas for the outside, and let a cube be the special box whose edges all match.",
  whyItMatters:
    "Fourteen questions in the bank, nine EASY and five MODERATE, nine of them from the 2024 shifts. They ask for a volume or a surface from three edges, for edges given only as a ratio, or for how many blocks fit in a box. Each is one formula and one division, so it should take under half a minute.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslm3cu-faces",
      name: "Six faces, twelve edges and one long diagonal",
      intuition:
        "Lay one layer of unit cubes on the floor of a box: length × breadth of them. Stack height such layers and you have the volume. The surface is the paper you need to wrap it: a top and bottom, a front and back, two sides.",
      definition:
        "- **Volume** of a cuboid is \\(lbh\\); of a cube, \\(a^3\\).\n" +
        "- **Total surface** is the six faces: \\(2(lb + bh + hl)\\); a cube has six squares, \\(6a^2\\).\n" +
        "- **Lateral surface** leaves out the top and bottom: the four walls, \\(2h(l + b)\\); a cube's is \\(4a^2\\).\n" +
        "- A cuboid has **12 edges**, four of each length, so all edges add to \\(4(l + b + h)\\).\n" +
        "- The longest rod that fits is the **space diagonal** \\(\\sqrt{l^2 + b^2 + h^2}\\); a cube's is \\(a\\sqrt{3}\\).\n" +
        "- **Fast route**: three adjacent faces \\(lb\\), \\(bh\\), \\(hl\\) multiply to \\((lbh)^2\\), so the volume is the square root of their product, and the surface is twice their sum.\n" +
        "- If only the base diagonal \\(d\\) and the base area \\(lb\\) are given, \\((l + b)^2 = d^2 + 2lb\\); then the lateral surface is \\(2h(l + b)\\) without finding \\(l\\) and \\(b\\) apart.",
      formula: {
        label: "Cuboid and cube",
        latex:
          "V = lbh \\qquad S = 2(lb + bh + hl) \\qquad S_{\\text{lateral}} = 2h(l + b) \\qquad d = \\sqrt{l^2 + b^2 + h^2} \\qquad V_{\\text{cube}} = a^3,\\ S_{\\text{cube}} = 6a^2",
      },
      authoredExample: {
        prompt: "A cuboid is 12 cm long, 8 cm wide and 5 cm high. Find its volume and its total surface area.",
        steps: [
          "Volume \\(= 12 \\times 8 \\times 5 = 480\\ \\text{cm}^3\\).",
          "The three different faces are \\(12 \\times 8 = 96\\), \\(8 \\times 5 = 40\\) and \\(5 \\times 12 = 60\\).",
          "Total surface \\(= 2(96 + 40 + 60) = 2 \\times 196 = 392\\ \\text{cm}^2\\).",
          "Check another way: the four walls are \\(2 \\times 5 \\times (12 + 8) = 200\\), and top and bottom add \\(2 \\times 96 = 192\\): \\(200 + 192 = 392\\).",
        ],
        answer: "480 cm³ and 392 cm²",
      },
      selfCheckExample: {
        prompt: "The total surface area of a cube is 294 cm². Find its volume.",
        steps: ["\\(6a^2 = 294\\), so \\(a^2 = 49\\) and \\(a = 7\\) cm.", "Volume \\(= 7^3 = 343\\ \\text{cm}^3\\)."],
        answer: "343 cm³",
      },
      practiceSet: [
        { prompt: "Find the lateral surface area of a cube of edge 9 cm.", answer: "324 cm²", method: "\\(4 \\times 9^2\\)." },
        {
          prompt: "Three adjacent faces of a cuboid have areas 12 cm², 20 cm² and 15 cm². Find its volume.",
          answer: "60 cm³",
          method: "\\(\\sqrt{12 \\times 20 \\times 15} = \\sqrt{3600}\\).",
        },
        {
          prompt: "Find the length of the longest rod that fits inside a box 12 cm long, 4 cm wide and 3 cm high.",
          answer: "13 cm",
          method: "\\(\\sqrt{144 + 16 + 9} = \\sqrt{169}\\).",
        },
        { prompt: "All the edges of a cube add up to 96 cm. Find its volume.", answer: "512 cm³", method: "12 edges, so \\(a = 8\\)." },
      ],
      pyqExampleId: "0e6c57ba-b391-4af6-b7d7-8cccfcd3f0a6",
      traps: [
        {
          title: "Stopping at the sum of three faces",
          body:
            "The three adjacent faces of a cuboid are only half its surface: each one has a twin on the opposite side. The total surface is twice their sum.",
        },
        {
          title: "Six faces for the lateral surface",
          body:
            "Lateral surface means the four walls only, with no top and no bottom. For a cube it is \\(4a^2\\), not \\(6a^2\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslm3cu-ratio",
      name: "Edges given as a ratio",
      intuition:
        "A ratio such as 2 : 3 : 5 fixes the shape of the box but not its size. Call the edges 2k, 3k and 5k, and the one measurement the question gives you fixes k.",
      definition:
        "1. Write the edges as multiples of one unknown: ratio \\(a : b : c\\) gives \\(ak\\), \\(bk\\), \\(ck\\).\n" +
        "2. Put them into the quantity you are given: a volume gives \\(abc\\,k^3\\), a surface gives \\(2(ab + bc + ca)k^2\\), the sum of all edges gives \\(4(a + b + c)k\\).\n" +
        "3. Solve for \\(k\\) (a cube root, a square root or a plain division), multiply back to get the edges, then find what is asked.\n" +
        "- **Fast route**: when every number is a multiple of \\(k\\), divide first. A volume of 3750 with ratio 2 : 3 : 5 is \\(30k^3 = 3750\\), so \\(k^3 = 125\\) at once.\n" +
        "- \"Breadth is half the length\" and similar words are a ratio in disguise: write each edge in terms of one of them.",
      authoredExample: {
        prompt: "The edges of a cuboid are in the ratio 1 : 2 : 3 and its total surface area is 352 cm². Find its volume.",
        steps: [
          "Edges \\(k\\), \\(2k\\), \\(3k\\). Surface \\(= 2(2k^2 + 6k^2 + 3k^2) = 22k^2\\).",
          "\\(22k^2 = 352\\), so \\(k^2 = 16\\) and \\(k = 4\\).",
          "The edges are 4 cm, 8 cm and 12 cm, so the volume is \\(4 \\times 8 \\times 12 = 384\\ \\text{cm}^3\\).",
        ],
        answer: "384 cm³",
      },
      selfCheckExample: {
        prompt: "The length, breadth and height of a cuboid are in the ratio 2 : 3 : 5 and its volume is 3750 cm³. Find its total surface area.",
        steps: [
          "\\(2k \\times 3k \\times 5k = 30k^3 = 3750\\), so \\(k^3 = 125\\) and \\(k = 5\\).",
          "The edges are 10 cm, 15 cm and 25 cm.",
          "Surface \\(= 2(150 + 375 + 250) = 2 \\times 775 = 1550\\ \\text{cm}^2\\).",
        ],
        answer: "1550 cm²",
      },
      practiceSet: [
        {
          prompt: "The edges of a cuboid are in the ratio 1 : 1 : 2 and all twelve edges add up to 64 cm. Find its volume.",
          answer: "128 cm³",
          method: "\\(4 \\times 4k = 64\\), so \\(k = 4\\): edges 4, 4 and 8.",
        },
        {
          prompt: "The length, breadth and height of a cuboid are in the ratio 4 : 3 : 2 and its volume is 192 cm³. Find the length.",
          answer: "8 cm",
          method: "\\(24k^3 = 192\\), \\(k = 2\\).",
        },
        {
          prompt: "A box is 12 cm long, its breadth is half its length and its height is half its breadth. Find its volume.",
          answer: "216 cm³",
          method: "\\(12 \\times 6 \\times 3\\).",
        },
        {
          prompt: "A cuboid is 9 cm long; its height is one third of its length and its breadth equals its height. Find its total surface area.",
          answer: "126 cm²",
          method: "Edges 9, 3, 3: \\(2(27 + 9 + 27)\\).",
        },
      ],
      pyqExampleId: "a77e5c77-764d-47ce-ab4f-281a3ef37cb8",
      traps: [
        {
          title: "Answering with k",
          body:
            "k is only the size of one part of the ratio. Multiply back to the real edges before you find a volume or a surface.",
        },
        {
          title: "Counting each edge once",
          body:
            "A cuboid has 12 edges, four of each length. If all edges total 108 cm, then \\(l + b + h = 27\\) cm, not 108 cm.",
        },
        {
          title: "The wrong root",
          body:
            "A volume carries \\(k^3\\), so take a cube root; a surface carries \\(k^2\\), so take a square root. Mixing them gives an edge that fits no option.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslm3cu-packing",
      name: "Packing blocks, hollow boxes and capacity",
      intuition:
        "Small blocks fill a big box row by row: count how many fit along the length, the breadth and the height, and multiply. A wooden box is a big cuboid with a smaller empty cuboid inside; the wood is the difference.",
      definition:
        "- **Blocks in a box**: \\(\\frac{L}{l} \\times \\frac{B}{b} \\times \\frac{H}{h}\\), each division rounded down to a whole number.\n" +
        "- Dividing the two volumes gives the same answer **only when each edge divides exactly**. Bricks in a wall with mortar ignored is the same: divide the volumes.\n" +
        "- **Closed box** with walls of thickness \\(t\\): each outer edge is the inner edge plus \\(2t\\). For an **open box** (no lid), the height gains only \\(t\\).\n" +
        "- Wood or metal used \\(=\\) outer volume \\(-\\) inner volume.\n" +
        "- **Capacity**: \\(1\\) litre \\(= 1000\\ \\text{cm}^3\\), and \\(1\\ \\text{m}^3 = 1000\\) litres. A filling rate is volume divided by time, in the units the options use.",
      formula: {
        label: "Packing and hollow boxes",
        latex:
          "n = \\frac{L}{l} \\times \\frac{B}{b} \\times \\frac{H}{h} \\qquad V_{\\text{wood}} = V_{\\text{outer}} - V_{\\text{inner}} \\qquad 1\\ \\text{m}^3 = 1000\\ \\text{L}",
      },
      authoredExample: {
        prompt: "How many cubes of edge 4 cm can be cut from a block 20 cm long, 12 cm wide and 8 cm high?",
        steps: [
          "Along the length: \\(20 \\div 4 = 5\\). Along the width: \\(12 \\div 4 = 3\\). Along the height: \\(8 \\div 4 = 2\\).",
          "Cubes \\(= 5 \\times 3 \\times 2 = 30\\).",
          "Check by volume: \\(\\frac{1920}{64} = 30\\), the same because every edge divides exactly.",
        ],
        answer: "30",
      },
      selfCheckExample: {
        prompt: "A closed wooden box has inner measures 20 cm, 10 cm and 8 cm, and the wood is 1 cm thick. Find the volume of wood.",
        steps: [
          "Outer measures: \\(20 + 2 = 22\\), \\(10 + 2 = 12\\), \\(8 + 2 = 10\\) cm.",
          "Outer volume \\(= 22 \\times 12 \\times 10 = 2640\\); inner volume \\(= 20 \\times 10 \\times 8 = 1600\\).",
          "Wood \\(= 2640 - 1600 = 1040\\ \\text{cm}^3\\).",
        ],
        answer: "1040 cm³",
      },
      practiceSet: [
        { prompt: "How many litres does a tank 2 m long, 1.5 m wide and 1 m deep hold?", answer: "3000 litres", method: "\\(3\\ \\text{m}^3 \\times 1000\\)." },
        {
          prompt: "How many bricks of 20 cm × 10 cm × 5 cm make a wall 4 m long, 0.2 m thick and 1 m high, ignoring mortar?",
          answer: "800",
          method: "\\(\\frac{800000}{1000}\\).",
        },
        {
          prompt: "How many whole cubes of edge 2 cm can be cut from a cuboid 6 cm × 4 cm × 3 cm?",
          answer: "6",
          method: "\\(3 \\times 2 \\times 1\\): the 3 cm edge takes only one cube. Dividing volumes wrongly gives 9.",
        },
        { prompt: "A 600 litre tank fills at 20 litres a minute. How long does it take to fill?", answer: "30 minutes" },
      ],
      pyqExampleId: "bab53829-b682-414f-93b1-7d8d0032d5e9",
      traps: [
        {
          title: "Dividing volumes when an edge does not divide",
          body:
            "Cubes of edge 2 cm from a 6 × 4 × 3 block: the volumes say 9, but the 3 cm edge holds only one layer, so only 6 whole cubes come out. Count edge by edge.",
        },
        {
          title: "Adding the thickness once",
          body:
            "A closed box has a wall on both sides of every edge, so each outer edge is the inner edge plus twice the thickness. Only an open box adds the thickness once, to the height.",
        },
        {
          title: "A cubic metre is not 100 litres",
          body: "1 litre is 1000 cm³, and a cubic metre is 1,000,000 cm³, so it holds 1000 litres.",
        },
      ],
    },
  ],
};
