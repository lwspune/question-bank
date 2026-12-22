import type { SubtopicNote } from "@/app/notes/_types";

export const KT_MA_SV_SINGLE_NOTE: SubtopicNote = {
  subtopicName: "Surface Area and Volume of a Single Solid",
  title: "One Solid: The Area and Volume Formulas to Know Cold",
  oneLineDefinition:
    "Every long answer in this chapter is built from the formulas of a few plain solids, so the surface and volume of a cube, cuboid, cylinder, cone, sphere and hemisphere come first.",
  whyItMatters:
    "6 questions, all of one mark. MCQs asked for the total surface of a cylinder (2023) and the volume of a sphere (2025 and 2026); one-line answers asked for the total surface of a cube (2025 and 2026) and the volume of a cone that shares a cylinder's base and height (2024).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktmsv-surface-formulas",
      name: "Curved and total surface of the plain solids",
      intuition:
        "Surface area is the outside you could paint. A curved surface is only the bent part; the total surface adds every flat face too. A closed cylinder has two flat circles, one at each end, so its total is the curved part plus two circles.",
      definition:
        "- **Cube** of edge \\(a\\): six equal square faces, total surface \\(6a^2\\).\n" +
        "- **Cuboid**: total surface \\(2(lb + bh + hl)\\).\n" +
        "- **Cylinder**: curved surface \\(2\\pi rh\\); total surface \\(2\\pi rh + 2\\pi r^2 = 2\\pi r(r + h)\\).\n" +
        "- **Cone**: slant height \\(l = \\sqrt{r^2 + h^2}\\), curved surface \\(\\pi rl\\), total surface \\(\\pi r(l + r)\\).\n" +
        "- **Sphere**: \\(4\\pi r^2\\). **Hemisphere**: curved surface \\(2\\pi r^2\\), total surface \\(3\\pi r^2\\).",
      formula: {
        label: "Total surface area of a closed cylinder",
        latex: "S = 2\\pi rh + 2\\pi r^2 = 2\\pi r(r + h)",
        symbols: [
          { symbol: "\\(r\\)", meaning: "radius of the circular ends" },
          { symbol: "\\(h\\)", meaning: "height of the cylinder" },
        ],
      },
      authoredExample: {
        prompt: "A closed cylindrical tin has radius 7 cm and height 13 cm. Find its curved surface area and its total surface area. (\\(\\pi = \\tfrac{22}{7}\\))",
        steps: [
          "Given \\(r = 7\\) cm, \\(h = 13\\) cm, so \\(2\\pi r = 2 \\times \\tfrac{22}{7} \\times 7 = 44\\) cm.",
          "Curved surface \\(= 2\\pi rh = 44 \\times 13 = 572\\) cm².",
          "The two ends \\(= 2\\pi r^2 = 2 \\times \\tfrac{22}{7} \\times 49 = 308\\) cm².",
          "Total surface \\(= 572 + 308 = 880\\) cm². Check: \\(2\\pi r(r + h) = 44 \\times 20 = 880\\).",
        ],
        answer: "Curved surface 572 cm², total surface 880 cm²",
      },
      selfCheckExample: {
        prompt: "Find the total surface area of a cube of edge 9 cm.",
        steps: [
          "A cube has 6 square faces, each \\(9^2 = 81\\) cm².",
          "\\(6 \\times 81\\).",
        ],
        answer: "486 cm²",
      },
      practiceSet: [
        { prompt: "The total surface area of a cube is 294 cm². Find its edge.", answer: "\\(6a^2 = 294\\), so \\(a^2 = 49\\) and \\(a = 7\\) cm" },
        { prompt: "Find the total surface area of a closed cylinder of radius 3.5 cm and height 10 cm. (\\(\\pi = \\tfrac{22}{7}\\))", answer: "\\(2\\pi r(r + h) = 2 \\times \\tfrac{22}{7} \\times 3.5 \\times 13.5 = 297\\) cm²" },
        { prompt: "A cone has radius 6 cm and height 8 cm. Find its total surface area in terms of \\(\\pi\\).", answer: "\\(l = \\sqrt{36 + 64} = 10\\) cm; \\(\\pi r(l + r) = \\pi \\times 6 \\times 16 = 96\\pi\\) cm²" },
      ],
      pyqExampleId: "df32ed69-f3d5-47b7-818b-bef3167a821a",
      traps: [
        {
          title: "The curved surface passed off as the total",
          body: "\\(2\\pi rh\\) is only the bent wall of a cylinder. A closed cylinder also has two circles of \\(\\pi r^2\\) each, so the total is \\(2\\pi r(r + h)\\). An MCQ puts \\(2\\pi rh\\) among the options to catch this.",
        },
        {
          title: "Half the right answer",
          body: "\\(\\pi r(r + h)\\) counts one end and half the wall. Expand any option before you choose it: \\(2\\pi r(r + h) = 2\\pi r^2 + 2\\pi rh\\) is the one with both ends and the whole wall.",
        },
        {
          title: "Four faces for a cube",
          body: "\\(4a^2\\) is only the four side walls of a cube. The total surface counts the top and bottom too: \\(6a^2\\).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktmsv-volume-table",
      name: "Volume formulas of the plain solids",
      intuition:
        "Volume is the space inside, so it always multiplies three lengths and comes in cubic units. A cylinder is a pile of equal circles: base area times height. A cone on the same base and height holds one-third of that cylinder.",
      definition:
        "Learn each formula with the slip an MCQ sets beside it: a squared radius where a cube is needed, the wrong fraction in front, or the hemisphere's two-thirds given for the sphere.",
      table: {
        columns: ["Solid", "Volume", "How to remember it"],
        rows: [
          { cells: ["Cuboid", "\\(l \\times b \\times h\\)", "length times breadth times height"] },
          { cells: ["Cube", "\\(a^3\\)", "all three edges equal"] },
          { cells: ["Cylinder", "\\(\\pi r^2 h\\)", "area of the base circle times the height"] },
          {
            cells: ["Cone", "\\(\\tfrac{1}{3}\\pi r^2 h\\)", "one-third of the cylinder on the same base and height"],
            noteAmber: "Board 2024 gave the volume of a cylinder and asked for the cone with the same radius and height: take one-third of it.",
            pyqExampleId: "f88ec4a6-c527-4bf6-bd86-9156842d4839",
          },
          {
            cells: ["Sphere", "\\(\\tfrac{4}{3}\\pi r^3\\)", "four-thirds, and the radius cubed"],
            noteAmber: "Board 2025 and 2026 asked this as an MCQ. The wrong options were the hemisphere's two-thirds, a one-third, and the right fraction with \\(r^2\\).",
            pyqExampleId: "02a95bf9-3e45-413b-96b4-beed88094813",
          },
          { cells: ["Hemisphere", "\\(\\tfrac{2}{3}\\pi r^3\\)", "half of the sphere's four-thirds"] },
        ],
        caption: "Surface areas are in cm² or m²; volumes are in cm³ or m³.",
      },
      practiceSet: [
        { prompt: "Find the volume of a sphere of radius 3 cm in terms of \\(\\pi\\).", answer: "\\(\\tfrac{4}{3}\\pi \\times 27 = 36\\pi\\) cm³" },
        { prompt: "A cone holds 150 cm³. A cylinder has the same base radius and height. How much does the cylinder hold?", answer: "Three times the cone: 450 cm³" },
        { prompt: "Find the volume of a hemisphere of radius 9 cm in terms of \\(\\pi\\).", answer: "\\(\\tfrac{2}{3}\\pi \\times 729 = 486\\pi\\) cm³" },
      ],
      pyqExampleId: "02a95bf9-3e45-413b-96b4-beed88094813",
      traps: [
        {
          title: "\\(r^2\\) in a volume",
          body: "\\(\\tfrac{4}{3}\\pi r^2\\) has only two lengths multiplied, so it cannot be a volume. A sphere's volume needs \\(r^3\\).",
        },
        {
          title: "Two-thirds for a whole sphere",
          body: "\\(\\tfrac{2}{3}\\pi r^3\\) is the hemisphere, half of a sphere. The whole sphere is \\(\\tfrac{4}{3}\\pi r^3\\).",
        },
      ],
    },
  ],
};
