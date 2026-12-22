import type { SubtopicNote } from "@/app/notes/_types";

export const RT_MA_SV_SINGLE_NOTE: SubtopicNote = {
  subtopicName: "Surface Area and Volume of a Single Solid",
  title: "One Solid: Cube, Cylinder, Cone, Sphere and Hemisphere Formulas",
  oneLineDefinition:
    "Each basic solid has its own surface area and volume formula, and most one-mark questions run a formula backwards: from the area or volume to the side or the radius.",
  whyItMatters:
    "13 questions, from every paper of 2023 to 2026. Twelve are one-mark parts of Section A: MCQs, blanks and one-line answers on the side or one face of a cube from its surface, the surface or radius of a sphere and a hemisphere, the slant height and curved surface of a cone, and a cone and a cylinder of the same base and height. The one written question, in 2024, asked for the curved surface of a cylinder from the area of its base.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtmsv-cube-side",
      name: "A cube from its surface: side and one face",
      intuition:
        "A cube is six equal squares. If you know the whole surface, one face is a sixth of it, and the side is the square root of one face.",
      definition:
        "- **Total surface of a cube** of side a: \\(6a^2\\).\n" +
        "- **One face:** \\(a^2\\), so one face \\(=\\) total surface \\(\\div 6\\).\n" +
        "- **Side from the total surface:** divide by 6, then take the square root.\n" +
        "- **Cuboid:** total surface \\(2(lb + bh + hl)\\); a cube is a cuboid with \\(l = b = h = a\\).\n" +
        "- An area is in square units (cm², m²). A side is in plain units (cm, m).",
      formula: {
        label: "Total surface of a cube of side a",
        latex: "S = 6a^2",
        symbols: [
          { symbol: "\\(S\\)", meaning: "total surface area" },
          { symbol: "\\(a\\)", meaning: "side (edge) of the cube" },
        ],
      },
      authoredExample: {
        prompt: "The total surface area of a cube is 600 cm². Find the area of one face and the side of the cube.",
        steps: [
          "A cube has 6 equal faces.",
          "One face \\(= \\dfrac{600}{6} = 100\\) cm².",
          "\\(a^2 = 100\\), so \\(a = \\sqrt{100} = 10\\) cm.",
        ],
        answer: "One face 100 cm², side 10 cm",
      },
      selfCheckExample: {
        prompt: "Find the total surface area of a cube of side 11 cm.",
        steps: ["\\(6a^2 = 6 \\times 121\\)."],
        answer: "726 cm²",
      },
      practiceSet: [
        { prompt: "One face of a cube has an area of 49 m². Find the side and the total surface area of the cube.", answer: "Side \\(\\sqrt{49} = 7\\) m; total \\(6 \\times 49 = 294\\) m²" },
        { prompt: "A cube has side 5 cm. Find its total surface area.", answer: "\\(6 \\times 25 = 150\\) cm²" },
        { prompt: "A cuboid is 8 cm long, 5 cm wide and 3 cm high. Find its total surface area.", answer: "\\(2(40 + 15 + 24) = 158\\) cm²" },
      ],
      pyqExampleId: "fd342004-4e5d-4e32-b32d-1a0dfc8929e9",
      traps: [
        {
          title: "Stopping at a squared",
          body: "From \\(6a^2 = 150\\) you get \\(a^2 = 25\\). That 25 is the area of one face. The side is its square root, 5 cm.",
        },
        {
          title: "Dividing by 4",
          body: "A cube has six faces, not four. The whole surface shared out among them is total \\(\\div 6\\).",
        },
        {
          title: "The wrong unit",
          body: "An area takes cm² and a volume takes cm³. An MCQ often puts the right number with the wrong unit beside the right answer: read the unit too.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmsv-slant-curved",
      name: "Slant height, and the curved surface of a cylinder and a cone",
      intuition:
        "Unroll the curved side of a cylinder and you get a rectangle: one side is the circle's length \\(2\\pi r\\), the other is the height. A cone's slant side is the long side of a right triangle made by its radius and height.",
      definition:
        "- **Slant height of a cone:** \\(l = \\sqrt{r^2 + h^2}\\). It is always longer than both \\(r\\) and \\(h\\).\n" +
        "- **Cylinder:** curved surface \\(2\\pi r h\\); total surface \\(2\\pi r(r + h)\\).\n" +
        "- **Cone:** curved surface \\(\\pi r l\\); total surface \\(\\pi r(l + r)\\).\n" +
        "- **Radius from the base area:** \\(\\pi r^2 =\\) base area gives \\(r^2\\); take the square root.\n" +
        "- Curved surface uses the slant height \\(l\\) for a cone, the height \\(h\\) for a cylinder.",
      formula: {
        label: "Slant height of a cone",
        latex: "l = \\sqrt{r^2 + h^2}",
        symbols: [
          { symbol: "\\(l\\)", meaning: "slant height" },
          { symbol: "\\(r\\)", meaning: "radius of the base" },
          { symbol: "\\(h\\)", meaning: "vertical height" },
        ],
      },
      authoredExample: {
        prompt: "A cone has base radius 21 cm and height 20 cm. Find its slant height and its curved surface area. (\\(\\pi = \\tfrac{22}{7}\\))",
        steps: [
          "Given \\(r = 21\\) cm, \\(h = 20\\) cm.",
          "\\(l = \\sqrt{21^2 + 20^2} = \\sqrt{441 + 400} = \\sqrt{841} = 29\\) cm.",
          "Curved surface \\(= \\pi r l = \\tfrac{22}{7} \\times 21 \\times 29 = 66 \\times 29\\).",
        ],
        answer: "\\(l = 29\\) cm, curved surface 1914 cm²",
      },
      selfCheckExample: {
        prompt: "A cylinder has radius 3.5 cm and height 10 cm. Work out the area of its curved side, and then its whole surface with both ends. (\\(\\pi = \\tfrac{22}{7}\\))",
        steps: [
          "Curved \\(= 2 \\times \\tfrac{22}{7} \\times 3.5 \\times 10 = 220\\) cm².",
          "Total \\(= 2\\pi r(r + h) = 22 \\times 13.5 = 297\\) cm².",
        ],
        answer: "Curved 220 cm², total 297 cm²",
      },
      practiceSet: [
        { prompt: "A cone has slant height 25 cm and radius 7 cm. Find its height.", answer: "\\(h = \\sqrt{625 - 49} = \\sqrt{576} = 24\\) cm" },
        { prompt: "A cylinder of radius 7 cm has a curved surface area of 440 cm². Find its height. (\\(\\pi = \\tfrac{22}{7}\\))", answer: "\\(2 \\times \\tfrac{22}{7} \\times 7 \\times h = 44h = 440\\), so \\(h = 10\\) cm" },
      ],
      pyqExampleId: "cf4604c2-542f-422c-bca0-df894d3ca2f9",
      traps: [
        {
          title: "Leaving out the square root",
          body: "\\(r^2 + h^2\\) is the square of the slant height. For \\(r = 5\\) and \\(h = 12\\) it is 169, and the slant height is \\(\\sqrt{169} = 13\\) cm.",
        },
        {
          title: "Height in place of slant height",
          body: "A cone's curved surface is \\(\\pi r l\\), with the slant height. Using the vertical height makes the answer too small.",
        },
        {
          title: "A slant height that is too short",
          body: "The slant side is the longest side of the right triangle. If your \\(l\\) comes out smaller than \\(r\\) or \\(h\\), you have subtracted where you should add: check the working.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmsv-sphere-surface",
      name: "Sphere and hemisphere: the three surface formulas",
      intuition:
        "A sphere's surface is four times the area of its biggest circle. Cut it in half and the curved part is half of that. A solid hemisphere also shows its flat circle, which adds one more circle.",
      definition:
        "- **Sphere:** \\(4\\pi r^2\\).\n" +
        "- **Hemisphere, curved surface** (a bowl): \\(2\\pi r^2\\).\n" +
        "- **Solid hemisphere, total surface:** \\(2\\pi r^2 + \\pi r^2 = 3\\pi r^2\\).\n" +
        "- **Radius from a surface:** divide by the number in front of \\(\\pi r^2\\), then take the square root.\n" +
        "- \\(\\tfrac{4}{3}\\pi r^3\\) is the sphere's **volume**, not its surface.",
      formula: {
        label: "Sphere, curved hemisphere, solid hemisphere",
        latex: "4\\pi r^2, \\quad 2\\pi r^2, \\quad 3\\pi r^2",
      },
      authoredExample: {
        prompt: "A ball has diameter 21 cm. Find its surface area. (\\(\\pi = \\tfrac{22}{7}\\))",
        steps: [
          "Radius \\(r = 10.5\\) cm, so \\(r^2 = 110.25\\).",
          "Surface \\(= 4\\pi r^2 = 4 \\times \\tfrac{22}{7} \\times 110.25\\).",
          "\\(= \\tfrac{88 \\times 110.25}{7} = 1386\\).",
        ],
        answer: "1386 cm²",
      },
      selfCheckExample: {
        prompt: "The surface area of a sphere is 1256 cm². Find its radius. (\\(\\pi = 3.14\\))",
        steps: ["\\(4 \\times 3.14 \\times r^2 = 1256\\), so \\(r^2 = \\dfrac{1256}{12.56} = 100\\)."],
        answer: "\\(r = 10\\) cm",
      },
      practiceSet: [
        { prompt: "Find the curved surface area of a hemispherical bowl of radius 3.5 cm. (\\(\\pi = \\tfrac{22}{7}\\))", answer: "\\(2 \\times \\tfrac{22}{7} \\times 12.25 = 77\\) cm²" },
        { prompt: "A sphere has a surface area of \\(36\\pi\\) cm². Find its radius.", answer: "\\(4\\pi r^2 = 36\\pi\\), so \\(r^2 = 9\\) and \\(r = 3\\) cm" },
      ],
      pyqExampleId: "bf638547-90c9-4b57-ac13-40338bda37d9",
      traps: [
        {
          title: "Curved or total for a hemisphere",
          body: "A bowl shows only \\(2\\pi r^2\\). A solid hemisphere also has its flat face, so its total surface is \\(3\\pi r^2\\). Read whether the question says solid and total.",
        },
        {
          title: "Volume formula for a surface",
          body: "\\(\\tfrac{4}{3}\\pi r^3\\) has \\(r\\) cubed: it is the volume. A surface always has \\(r\\) squared.",
        },
        {
          title: "Diameter used as radius",
          body: "When the question gives the diameter, halve it first and write \\(r = \\ldots\\) on the first line.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtmsv-volume-table",
      name: "Volume formulas of the basic solids",
      intuition:
        "Volume is the space a solid holds, so it always has three lengths multiplied and a cubic unit. A cone holds exactly a third of the cylinder with the same base and height.",
      definition:
        "Learn each volume next to its surface formula. To go back from a volume to a radius, set the formula equal to the volume and take the **cube root** for a sphere, the square root for a cylinder.",
      table: {
        columns: ["Solid", "Volume", "How to remember it"],
        rows: [
          { cells: ["Cuboid", "\\(l \\times b \\times h\\)", "length times breadth times height"] },
          { cells: ["Cube", "\\(a^3\\)", "side times side times side"] },
          { cells: ["Cylinder", "\\(\\pi r^2 h\\)", "base circle times the height"] },
          {
            cells: ["Cone", "\\(\\tfrac{1}{3}\\pi r^2 h\\)", "a third of the cylinder on the same base and height"],
            noteAmber: "Board 2025 gave the volume of a cone and asked for the cylinder with the same radius and height: three times the cone.",
            pyqExampleId: "1bf37624-5e33-4047-aa6c-2d4e66e93066",
          },
          {
            cells: ["Sphere", "\\(\\tfrac{4}{3}\\pi r^3\\)", "four-thirds, pi, radius cubed"],
            noteAmber: "Board 2024 gave a sphere's volume in terms of \\(\\pi\\) and asked for the radius: cancel \\(\\pi\\), times 3, divide by 4, then the cube root.",
            pyqExampleId: "138bca72-fa8f-4514-bafa-67463dbb6147",
          },
          { cells: ["Hemisphere", "\\(\\tfrac{2}{3}\\pi r^3\\)", "half of the sphere"] },
        ],
        caption: "Volumes are in cm³ or m³; surfaces are in cm² or m².",
      },
      practiceSet: [
        { prompt: "Find the volume of a sphere of radius 6 cm in terms of \\(\\pi\\).", answer: "\\(\\tfrac{4}{3}\\pi \\times 216 = 288\\pi\\) cm³" },
        { prompt: "A cone has radius 6 cm and height 7 cm. Find its volume. (\\(\\pi = \\tfrac{22}{7}\\))", answer: "\\(\\tfrac{1}{3} \\times \\tfrac{22}{7} \\times 36 \\times 7 = 264\\) cm³" },
        { prompt: "Find the volume of a hemisphere of radius 3 cm in terms of \\(\\pi\\).", answer: "\\(\\tfrac{2}{3}\\pi \\times 27 = 18\\pi\\) cm³" },
      ],
      pyqExampleId: "1bf37624-5e33-4047-aa6c-2d4e66e93066",
      traps: [
        {
          title: "Half in place of a third",
          body: "A cone on the same base and height as a cylinder holds one-third of it, not half. So the cylinder is three times the cone.",
        },
        {
          title: "Square root from a volume",
          body: "A sphere's volume has \\(r^3\\). After \\(r^3 = 8\\), the radius is the cube root, 2 cm, not \\(\\sqrt{8}\\).",
        },
      ],
    },
  ],
};
