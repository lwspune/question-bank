import type { SubtopicNote } from "@/app/notes/_types";

export const CT_MA_SV_VOLUME_NOTE: SubtopicNote = {
  subtopicName: "Volume of a Combination of Solids",
  title: "Volumes: Combined Solids, Ratios and Recasting",
  oneLineDefinition:
    "The volume of a combined solid is the sum of the volumes of its parts, less any part hollowed out; when a solid is melted or water is moved, the volume stays the same.",
  whyItMatters:
    "108 questions, ninety-seven of them from the board papers. Every year from 2022 to 2026 the board set a volume formula or ratio and a melting, filling or flowing problem; combined solids came in each of those years too.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctmsv-combined",
      name: "Volume of a combined solid",
      intuition:
        "Unlike surface area, no volume is hidden when solids are joined: add the volumes of the parts. When a part is hollowed out, subtract it.",
      definition:
        "- Joined solids: add the parts' volumes.\n" +
        "- Hollowed solids or raised bottoms: subtract the removed part.\n" +
        "- Cone on a hemisphere: \\(\\dfrac{1}{3}\\pi r^2 h + \\dfrac{2}{3}\\pi r^3\\).\n" +
        "- Cylinder with hemispherical ends: \\(\\pi r^2 h + \\dfrac{4}{3}\\pi r^3\\), where \\(h\\) is the cylinder's length alone.\n" +
        "- When a total volume is given, write it in one unknown (often \\(r\\)) and solve.",
      formula: {
        label: "Cone on a hemisphere",
        latex: "V = \\frac{1}{3}\\pi r^2 h + \\frac{2}{3}\\pi r^3 = \\frac{1}{3}\\pi r^2 (h + 2r)",
      },
      authoredExample: {
        prompt: "A solid is a cone of radius 3 cm and height 4 cm on a hemisphere of the same radius. Find its volume. (Use \\(\\pi = \\dfrac{22}{7}\\).)",
        steps: [
          "\\(V = \\dfrac{1}{3}\\pi \\times 9 \\times (4 + 6) = 30\\pi\\).",
          "\\(30 \\times \\dfrac{22}{7} \\approx 94.29\\) cm³.",
        ],
        answer: "30π ≈ 94.29 cm³",
      },
      selfCheckExample: {
        prompt: "A solid cylinder with hemispherical ends is 16 cm long overall and 6 cm in diameter. Find its volume. (Use \\(\\pi = \\dfrac{22}{7}\\).)",
        steps: [
          "\\(r = 3\\), cylinder length \\(16 - 6 = 10\\): \\(90\\pi + 36\\pi = 126\\pi\\).",
        ],
        answer: "396 cm³",
      },
      practiceSet: [
        { prompt: "A pole is a cylinder of radius 10 cm and height 100 cm topped by a cylinder of radius 5 cm and height 20 cm. Find its volume in terms of \\(\\pi\\).", answer: "10000π + 500π = 10500π cm³" },
        { prompt: "A glass of radius 3 cm and height 10 cm has a raised hemisphere of radius 3 cm at the bottom. Find its actual capacity in terms of \\(\\pi\\).", answer: "90π − 18π = 72π cm³" },
        { prompt: "Two cones, each of radius 6 cm and height 6 cm, are hollowed out of a cylinder of radius 6 cm and height 12 cm. Find the remaining volume in terms of \\(\\pi\\).", answer: "432π − 144π = 288π cm³" },
      ],
      pyqExampleId: "9147f3a5-2ff6-497a-aeb8-52d3229b49b5",
      traps: [
        {
          title: "Using the total height for the cone",
          body: "A cone on a hemisphere of radius 3.5 cm, 9.5 cm tall overall, has a cone only 9.5 − 3.5 = 6 cm high (board 2023).",
        },
        {
          title: "Answering the wrong height",
          body: "A room with a dome of radius half the cylinder's height holding 1408/21 m³ has r = 2 m: the cylinder is 4 m and the whole room 6 m. The board asked for the total in 2023 and the cylinder in 2025.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmsv-vol-facts",
      name: "Volume formulas, ratios and the largest solid",
      intuition:
        "Many one-mark questions test the formulas themselves: ratios between solids, a solid found from its volume, or the biggest cone or sphere that fits inside a cube or cylinder.",
      definition:
        "- Cylinder \\(\\pi r^2 h\\); cone \\(\\dfrac{1}{3}\\pi r^2 h\\); sphere \\(\\dfrac{4}{3}\\pi r^3\\); hemisphere \\(\\dfrac{2}{3}\\pi r^3\\).\n" +
        "- A cone is one third of the cylinder on the same base and height.\n" +
        "- Largest cone or cylinder in a cube of edge \\(a\\): \\(r = \\dfrac{a}{2}\\), \\(h = a\\). Largest sphere: \\(r = \\dfrac{a}{2}\\).\n" +
        "- Hollow hemisphere or shell: subtract the inner volume from the outer.\n" +
        "- For a cylinder, volume ÷ curved surface \\(= \\dfrac{r}{2}\\).",
      formula: {
        label: "Cone and sphere",
        latex: "V_{\\text{cone}} = \\frac{1}{3}\\pi r^2 h, \\qquad V_{\\text{sphere}} = \\frac{4}{3}\\pi r^3",
      },
      authoredExample: {
        prompt: "Find the volume of the largest sphere that can be carved from a cube of side 14 cm. (Use \\(\\pi = \\dfrac{22}{7}\\).)",
        steps: [
          "The sphere's diameter is the side: \\(r = 7\\) cm.",
          "\\(V = \\dfrac{4}{3} \\times \\dfrac{22}{7} \\times 343 = \\dfrac{4312}{3} \\approx 1437.33\\) cm³.",
        ],
        answer: "4312/3 ≈ 1437.33 cm³",
      },
      selfCheckExample: {
        prompt: "The radii of a cylinder and a cone are in the ratio 2 : 3 and their heights in the ratio 3 : 2. Find the ratio of their volumes.",
        steps: [
          "\\(\\pi(4)(3) : \\dfrac{1}{3}\\pi(9)(2) = 12 : 6\\).",
        ],
        answer: "2 : 1",
      },
      practiceSet: [
        { prompt: "A sphere has volume \\(288\\pi\\) cm³. Find its radius.", answer: "r³ = 216: 6 cm" },
        { prompt: "A hemispherical bowl has outer radius 5 cm and thickness 1 cm. Find the volume of material in terms of \\(\\pi\\).", answer: "2/3 π(125 − 64) = 122π/3 cm³" },
        { prompt: "A cylinder has curved surface 264 cm² and volume 924 cm³. Find its radius.", answer: "r = 2 × 924 ÷ 264 = 7 cm" },
      ],
      pyqExampleId: "21561229-5d55-45d5-8ce8-f63f47d58efe",
      traps: [
        {
          title: "Taking the cone's share as the leftover",
          body: "Hollowing the largest cone from a cylinder removes one third, so the wood left to the cone is 2 : 1, not 3 : 1 (board 2025 MCQ).",
        },
        {
          title: "Using the full edge as the radius",
          body: "The largest cone in a cube of edge 2 cm has radius 1 cm and height 2 cm: (1/3)π(1)²(2) = 2π/3 cm³ (board 2024 MCQ).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmsv-recast",
      name: "Melting, filling and flowing",
      intuition:
        "Melting a solid, pouring water or dropping marbles moves volume around without changing it. Write volume before = volume after and solve for the unknown.",
      definition:
        "- Recasting: number of small solids \\(= \\dfrac{\\text{volume of the big solid}}{\\text{volume of one small solid}}\\).\n" +
        "- Objects dropped into a cylinder of radius \\(R\\): rise in level \\(h\\) with \\(\\pi R^2 h =\\) total volume dropped.\n" +
        "- Flowing water: volume in a time \\(=\\) width \\(\\times\\) depth \\(\\times\\) distance flowed in that time.\n" +
        "- Area irrigated \\(= \\dfrac{\\text{volume}}{\\text{depth of standing water}}\\).\n" +
        "- Change all lengths to one unit, and speeds to the same time unit, before multiplying.",
      formula: {
        label: "Volume is kept",
        latex: "n \\times V_{\\text{small}} = V_{\\text{big}}, \\qquad \\pi R^2 h = V_{\\text{dropped}}",
      },
      authoredExample: {
        prompt: "A metal sphere of radius 6 cm is melted and recast into cones of radius 2 cm and height 3 cm. How many cones are made?",
        steps: [
          "Sphere: \\(\\dfrac{4}{3}\\pi(216) = 288\\pi\\).",
          "One cone: \\(\\dfrac{1}{3}\\pi(4)(3) = 4\\pi\\).",
          "\\(n = \\dfrac{288\\pi}{4\\pi} = 72\\).",
        ],
        answer: "72 cones",
      },
      selfCheckExample: {
        prompt: "100 marbles of radius 1 cm are dropped into a cylinder of radius 5 cm partly filled with water. By how much does the water rise?",
        steps: [
          "\\(25\\pi h = 100 \\times \\dfrac{4}{3}\\pi\\).",
        ],
        answer: "16/3 ≈ 5.33 cm",
      },
      practiceSet: [
        { prompt: "A canal 5 m wide and 2 m deep flows at 6 km/h. How much area does it irrigate in 30 minutes if 10 cm of standing water is needed?", answer: "5 × 2 × 3000 = 30000 m³: 300000 m²" },
        { prompt: "A hemispherical bowl of radius 6 cm full of water is emptied into cylinders of radius 2 cm and height 3 cm. How many are filled?", answer: "144π ÷ 12π = 12" },
        { prompt: "A river 30 m wide and 2 m deep flows at 3 km/h. How much water passes a point in one minute?", answer: "30 × 2 × 50 = 3000 m³" },
      ],
      pyqExampleId: "f1da0c5b-9725-49b7-a5f0-9a5e70b5132f",
      traps: [
        {
          title: "Mixing km/h with minutes",
          body: "At 2 km/h, 2 minutes moves the river 2000 × 2/60 m, so 3 × 40 × 2000/30 = 8000 m³ reaches the sea (board 2023 MCQ).",
        },
        {
          title: "Using the diameter as the radius",
          body: "150 marbles of diameter 1.4 cm have radius 0.7 cm; in a vessel of diameter 7 cm they raise the water by 5.6 cm (board 2022).",
        },
      ],
    },
  ],
};
