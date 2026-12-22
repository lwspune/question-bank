import type { SubtopicNote } from "@/app/notes/_types";

export const MT_MA_SV_SOLIDS_NOTE: SubtopicNote = {
  subtopicName: "Surface Area and Volume of a Single Solid",
  title: "One Solid at a Time: Slant Height and the Volume Formulas",
  oneLineDefinition:
    "Every combined solid is built from a few basic shapes, so the formulas for one cuboid, cylinder, cone, sphere or hemisphere must be known by heart first.",
  whyItMatters:
    "4 questions, all one-mark objective parts. The 2023 MCQ asked for the formula of a cone's slant height, and true or false statements in 2023, 2024 and 2025 gave a wrong volume for a cone or a hemisphere and asked you to spot it.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtmsv-slant-surfaces",
      name: "Slant height and the surface formulas",
      intuition:
        "Cut a cone straight down the middle. The radius, the height and the slant side make a right triangle with the right angle at the centre of the base. So the slant height is the hypotenuse, found with Pythagoras.",
      definition:
        "- **Slant height of a cone:** \\(l^2 = r^2 + h^2\\), so \\(l = \\sqrt{r^2 + h^2}\\).\n" +
        "- **Cuboid:** total surface \\(2(lb + bh + hl)\\). **Cube:** \\(6a^2\\).\n" +
        "- **Cylinder:** curved surface \\(2\\pi r h\\), total surface \\(2\\pi r(r + h)\\).\n" +
        "- **Cone:** curved surface \\(\\pi r l\\), total surface \\(\\pi r(l + r)\\).\n" +
        "- **Sphere:** \\(4\\pi r^2\\). **Hemisphere:** curved surface \\(2\\pi r^2\\), total surface \\(3\\pi r^2\\) (the flat circle adds \\(\\pi r^2\\)).",
      formula: {
        label: "Slant height of a cone",
        latex: "l = \\sqrt{r^2 + h^2}",
        symbols: [
          { symbol: "\\(l\\)", meaning: "slant height of the cone" },
          { symbol: "\\(r\\)", meaning: "radius of the base" },
          { symbol: "\\(h\\)", meaning: "vertical height of the cone" },
        ],
      },
      authoredExample: {
        prompt: "A cone has base radius 5 cm and height 12 cm. Find its slant height, its curved surface area and its total surface area in terms of \\(\\pi\\).",
        steps: [
          "\\(l = \\sqrt{5^2 + 12^2} = \\sqrt{25 + 144} = \\sqrt{169} = 13\\) cm.",
          "Curved surface \\(= \\pi r l = \\pi \\times 5 \\times 13 = 65\\pi\\) cm².",
          "Total surface \\(= \\pi r l + \\pi r^2 = 65\\pi + 25\\pi = 90\\pi\\) cm².",
        ],
        answer: "\\(l = 13\\) cm, curved surface \\(65\\pi\\) cm², total surface \\(90\\pi\\) cm²",
      },
      selfCheckExample: {
        prompt: "A cone has radius 8 cm and height 15 cm. Find its curved surface area in terms of \\(\\pi\\).",
        steps: [
          "\\(l = \\sqrt{64 + 225} = \\sqrt{289} = 17\\) cm.",
          "\\(\\pi r l = \\pi \\times 8 \\times 17\\).",
        ],
        answer: "\\(136\\pi\\) cm²",
      },
      practiceSet: [
        { prompt: "A cone has radius 9 cm and slant height 15 cm. Find its vertical height.", answer: "\\(h = \\sqrt{15^2 - 9^2} = \\sqrt{144} = 12\\) cm" },
        { prompt: "Find the total surface area of a solid hemisphere of radius 3.5 cm. (\\(\\pi = \\tfrac{22}{7}\\))", answer: "\\(3\\pi r^2 = 3 \\times \\tfrac{22}{7} \\times 12.25 = 115.5\\) cm²" },
        { prompt: "Find the curved surface area of a cylinder of radius 7 cm and height 5 cm. (\\(\\pi = \\tfrac{22}{7}\\))", answer: "\\(2 \\times \\tfrac{22}{7} \\times 7 \\times 5 = 220\\) cm²" },
      ],
      pyqExampleId: "811920dd-acb8-4551-b633-9dadedd88bb6",
      traps: [
        {
          title: "Forgetting the square root",
          body: "\\(l = r^2 + h^2\\) gives the square of the slant height, not the slant height. The options of an MCQ put this next to the right one: look for the root over the whole of \\(r^2 + h^2\\).",
        },
        {
          title: "Two different heights",
          body: "A cone has a vertical height \\(h\\) and a slant height \\(l\\). Surface area uses \\(l\\); volume uses \\(h\\). Read which one the question gives before you start.",
        },
        {
          title: "Curved or total for a hemisphere",
          body: "A bowl shows only its curved surface, \\(2\\pi r^2\\). A solid hemisphere also has its flat circle, so its total surface is \\(3\\pi r^2\\).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtmsv-volume-formulas",
      name: "Volume formulas of the basic solids",
      intuition:
        "Volume is the space inside, so it is always in cubic units. A cylinder is a stack of circles: base area times height. A cone on the same base and height holds exactly one-third of that cylinder.",
      definition:
        "Learn each formula with the reason a true or false statement can make it wrong: a missing \\(h\\), a wrong fraction, or an area formula passed off as a volume.",
      table: {
        columns: ["Solid", "Volume", "How to remember it"],
        rows: [
          { cells: ["Cuboid", "\\(l \\times b \\times h\\)", "length times breadth times height"] },
          { cells: ["Cube", "\\(a^3\\)", "a cuboid with all three edges equal"] },
          { cells: ["Cylinder", "\\(\\pi r^2 h\\)", "area of the circular base times the height"] },
          {
            cells: ["Cone", "\\(\\tfrac{1}{3}\\pi r^2 h\\)", "one-third of base area times height"],
            noteAmber: "Board 2025 called \\(\\pi r^2\\) the volume of a cone: false. \\(\\pi r^2\\) is only the base area; a volume needs the height and the one-third.",
            pyqExampleId: "4d5bc2b7-e70b-4786-a943-833b678062b2",
          },
          {
            cells: ["Cone beside a cylinder (same r and h)", "ratio 1 : 3", "three full cones fill the cylinder"],
            noteAmber: "Board 2023 said the cone is half of the cylinder: false, it is one-third.",
            pyqExampleId: "a1ab0c8f-39f5-4d77-9b12-d94406c8e155",
          },
          { cells: ["Sphere", "\\(\\tfrac{4}{3}\\pi r^3\\)", "radius cubed, with four-thirds in front"] },
          {
            cells: ["Hemisphere", "\\(\\tfrac{2}{3}\\pi r^3\\)", "half of the sphere: half of four-thirds is two-thirds"],
            noteAmber: "Board 2024 gave \\(\\tfrac{1}{3}\\pi r^3\\) for a hemisphere: false.",
            pyqExampleId: "90f5bc27-6b4d-493b-a1ae-e3d46baed8f5",
          },
        ],
        caption: "Areas are in cm² or m²; volumes are in cm³ or m³.",
      },
      practiceSet: [
        { prompt: "A cylinder and a cone both have radius 6 cm and height 7 cm. Find both volumes. (\\(\\pi = \\tfrac{22}{7}\\))", answer: "Cylinder \\(\\tfrac{22}{7} \\times 36 \\times 7 = 792\\) cm³; cone \\(\\tfrac{1}{3} \\times 792 = 264\\) cm³" },
        { prompt: "Write True or False, with the reason: the volume of a sphere is \\(4\\pi r^2\\).", answer: "False. \\(4\\pi r^2\\) is the surface area of a sphere; its volume is \\(\\tfrac{4}{3}\\pi r^3\\)." },
      ],
      pyqExampleId: "4d5bc2b7-e70b-4786-a943-833b678062b2",
      traps: [
        {
          title: "Saying only False",
          body: "A true or false statement on a formula is quickest to mark when you know the right formula. Write the correct one beside your answer; it is how you check yourself.",
        },
        {
          title: "Squared or cubed",
          body: "Every volume has three lengths multiplied. \\(\\pi r^2\\) (two lengths) is an area; a sphere or hemisphere volume needs \\(r^3\\).",
        },
      ],
    },
  ],
};
