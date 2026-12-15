import type { SubtopicNote } from "@/app/notes/_types";

export const CT_MA_SV_SURFACE_NOTE: SubtopicNote = {
  subtopicName: "Surface Area of a Combination of Solids",
  title: "Surface Areas: Single, Joined and Scooped-Out Solids",
  oneLineDefinition:
    "The surface area of a combined solid is the total area you could paint from outside: the visible faces of each part, with joined or removed faces left out and any hollow's inner surface added.",
  whyItMatters:
    "68 questions, fifty-five of them from the board papers. Every year from 2022 to 2026 the board asked for the surface of a single solid and of a solid with part scooped out; joined solids such as tents, toys and capsules came in 2022 and every year from 2024 to 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctmsv-single",
      name: "Surface areas of the basic solids",
      intuition:
        "Every combined solid is built from a few basic ones, so the formulas below are the toolkit. Curved surface means the side alone; total surface adds the flat faces.",
      definition:
        "- Cylinder: curved \\(2\\pi rh\\), total \\(2\\pi r(r + h)\\).\n" +
        "- Cone: slant height \\(l = \\sqrt{r^2 + h^2}\\), curved \\(\\pi rl\\), total \\(\\pi r(l + r)\\).\n" +
        "- Sphere: \\(4\\pi r^2\\). Hemisphere: curved \\(2\\pi r^2\\), total \\(3\\pi r^2\\).\n" +
        "- Cuboid: \\(2(lb + bh + hl)\\); cube: \\(6a^2\\).\n" +
        "- \\(n\\) cubes of side \\(a\\) joined end to end make an \\(na \\times a \\times a\\) cuboid of area \\((4n + 2)a^2\\).\n" +
        "- If the diameter is given, halve it before using \\(r\\).",
      formula: {
        label: "Cone and hemisphere",
        latex: "\\text{cone: } \\pi r l, \\; l = \\sqrt{r^2 + h^2} \\qquad \\text{hemisphere: } 2\\pi r^2 \\text{ curved}, \\; 3\\pi r^2 \\text{ total}",
      },
      authoredExample: {
        prompt: "A cone has radius 5 cm and height 12 cm. Find its curved and total surface areas. (Use \\(\\pi = \\dfrac{22}{7}\\).)",
        steps: [
          "\\(l = \\sqrt{25 + 144} = 13\\) cm.",
          "Curved \\(= \\pi \\times 5 \\times 13 = 65\\pi \\approx 204.29\\) cm².",
          "Total \\(= \\pi \\times 5 \\times (13 + 5) = 90\\pi \\approx 282.86\\) cm².",
        ],
        answer: "65π ≈ 204.29 cm² and 90π ≈ 282.86 cm²",
      },
      selfCheckExample: {
        prompt: "Three cubes of side 5 cm are joined end to end. Find the surface area of the cuboid formed.",
        steps: [
          "The cuboid is \\(15 \\times 5 \\times 5\\): \\(2(75 + 25 + 75)\\).",
        ],
        answer: "350 cm²",
      },
      practiceSet: [
        { prompt: "Find the total surface area of a solid hemisphere of radius 7 cm. (Use \\(\\pi = \\dfrac{22}{7}\\).)", answer: "3 × 22/7 × 49 = 462 cm²" },
        { prompt: "The radius of a sphere is doubled. How many times larger is its surface area?", answer: "4 times" },
        { prompt: "A cylinder 7 cm high has curved surface area 88 cm². Find its radius. (Use \\(\\pi = \\dfrac{22}{7}\\).)", answer: "2 cm" },
      ],
      pyqExampleId: "0dce715f-a04d-4f33-8d32-75fe3a216d7c",
      traps: [
        {
          title: "Putting the diameter in for r",
          body: "A solid hemisphere of diameter d has total area 3π(d/2)² = 3πd²/4 (board 2023 MCQ); of diameter 2d, it is 3πd² (board 2026 MCQ).",
        },
        {
          title: "Adding the cubes' areas",
          body: "Two cubes of side 10 cm joined make a 20 × 10 × 10 cuboid of area 1000 cm², not 2 × 600 = 1200 cm²: the joined faces are hidden (board 2024 assertion-reason).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmsv-joined",
      name: "Solids joined together",
      intuition:
        "When two solids are stuck together, the faces that touch are inside the new solid and disappear. Add only the surfaces you can still see.",
      definition:
        "- Area of a joined solid \\(=\\) sum of the **visible** surfaces of the parts.\n" +
        "- Cone on a hemisphere (a toy): \\(\\pi rl + 2\\pi r^2\\).\n" +
        "- Capsule (cylinder with hemispherical ends): \\(2\\pi rh + 4\\pi r^2\\).\n" +
        "- Tent (cylinder with a conical top): \\(2\\pi rh + \\pi rl\\); the canvas has no floor.\n" +
        "- Heights add along the solid: the cone's height is the total height less the other part's.",
      formula: {
        label: "Toy: cone on a hemisphere",
        latex: "S = \\pi r l + 2\\pi r^2",
      },
      authoredExample: {
        prompt: "A toy is a cone of radius 3 cm and height 4 cm on a hemisphere of the same radius. Find its total surface area. (Use \\(\\pi = \\dfrac{22}{7}\\).)",
        steps: [
          "Slant height \\(l = \\sqrt{9 + 16} = 5\\) cm.",
          "Area \\(= \\pi \\times 3 \\times 5 + 2\\pi \\times 9 = 33\\pi\\).",
          "\\(33 \\times \\dfrac{22}{7} \\approx 103.71\\) cm².",
        ],
        answer: "33π ≈ 103.71 cm²",
      },
      selfCheckExample: {
        prompt: "A capsule is 12 mm long with diameter 4 mm. Find its surface area in terms of \\(\\pi\\).",
        steps: [
          "\\(r = 2\\); the cylinder is \\(12 - 4 = 8\\) mm long: \\(4\\pi(4) + 2\\pi(2)(8)\\).",
        ],
        answer: "48π mm²",
      },
      practiceSet: [
        { prompt: "A tent is a cylinder of radius 7 m and height 3 m with a conical top of slant height 10 m. Find the canvas needed. (Use \\(\\pi = \\dfrac{22}{7}\\).)", answer: "42π + 70π = 112π = 352 m²" },
        { prompt: "A cone of radius 6 cm and slant height 10 cm stands on a hemisphere of radius 6 cm. Find the total height.", answer: "8 + 6 = 14 cm" },
        { prompt: "A hemisphere of diameter 10 cm is fixed on top of a cube of side 10 cm. Find the total surface area. (Use \\(\\pi = \\dfrac{22}{7}\\).)", answer: "600 − 25π + 50π = 600 + 25π ≈ 678.57 cm²" },
      ],
      pyqExampleId: "72dd9b67-94c7-4f04-9b09-bfb23fd9ba82",
      traps: [
        {
          title: "Using the total height for the cone",
          body: "A toy 31 cm tall on a hemisphere of radius 7 cm has a cone 24 cm high, so l = 25 cm (board 2026); a cone of slant 13 cm and height 12 cm on a hemisphere stands 12 + 5 = 17 cm (board 2025 MCQ).",
        },
        {
          title: "Counting faces that are hidden or missing",
          body: "The canvas of a tent is the cylinder's curved surface plus the cone's; neither the floor nor the circle where they meet is covered (board 2024).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmsv-scooped",
      name: "Hollowed and scooped-out solids",
      intuition:
        "Scooping out a hollow removes a flat piece of the outer face but opens up a new inner surface. Take the removed piece away and add the hollow's curved surface.",
      definition:
        "- Remaining area \\(=\\) original area \\(-\\) flat parts removed \\(+\\) curved surface of the hollow.\n" +
        "- A hemisphere of radius \\(r\\) scooped from a flat face: \\(-\\pi r^2 + 2\\pi r^2 = +\\pi r^2\\).\n" +
        "- A hemisphere scooped from each end of a cylinder: \\(2\\pi rh + 2 \\times 2\\pi r^2\\).\n" +
        "- A cone of the same base hollowed from a cylinder: \\(2\\pi rh + \\pi r^2 + \\pi rl\\).\n" +
        "- Number of hollows of diameter \\(d\\) on a square face of side \\(a\\): \\(\\left(\\dfrac{a}{d}\\right)^2\\).",
      formula: {
        label: "Hemispherical hollow in a face",
        latex: "S_{\\text{new}} = S - \\pi r^2 + 2\\pi r^2 = S + \\pi r^2",
      },
      authoredExample: {
        prompt: "A hemispherical hollow of diameter 7 cm is cut from one face of a cube of side 10 cm. Find the surface area of the remaining solid. (Use \\(\\pi = \\dfrac{22}{7}\\).)",
        steps: [
          "Cube: \\(6 \\times 100 = 600\\) cm²; \\(r = 3.5\\) cm.",
          "Change \\(= +\\pi r^2 = \\dfrac{22}{7} \\times 12.25 = 38.5\\) cm².",
          "Area \\(= 600 + 38.5 = 638.5\\) cm².",
        ],
        answer: "638.5 cm²",
      },
      selfCheckExample: {
        prompt: "A cone of the same height and radius is hollowed out of a solid cylinder of height 8 cm and radius 6 cm. Find the surface area of the remaining solid in terms of \\(\\pi\\).",
        steps: [
          "\\(l = 10\\): \\(2\\pi(6)(8) + \\pi(36) + \\pi(6)(10)\\).",
        ],
        answer: "192π cm²",
      },
      practiceSet: [
        { prompt: "How many hemispheres of diameter 2 cm can be scooped side by side from a square face of side 12 cm?", answer: "6 × 6 = 36" },
        { prompt: "A hemisphere of radius 3 cm is scooped from each end of a cylinder of height 12 cm and radius 3 cm. Find the surface area in terms of \\(\\pi\\).", answer: "72π + 36π = 108π cm²" },
        { prompt: "By how much does scooping a hemisphere of radius r from a flat face change the surface area?", answer: "It increases by πr²" },
      ],
      pyqExampleId: "6acab5af-32de-4f23-81c2-53ddbc24c18c",
      traps: [
        {
          title: "Subtracting the hollow's surface",
          body: "A scooped-out hollow adds its inner curved surface: the wooden article with hemispheres at both ends has 2πrh + 4πr², more than the cylinder alone (board 2023).",
        },
        {
          title: "Dividing by the radius when counting",
          body: "Hemispheres of radius 0.35 cm on a 7 cm face fit 7 ÷ 0.7 = 10 to a row, so 100 in all, not 7 ÷ 0.35 = 20 (board 2025 MCQ).",
        },
      ],
    },
  ],
};
