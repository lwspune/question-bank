import type { SubtopicNote } from "@/app/notes/_types";

export const MT_MA_SV_SURFACE_NOTE: SubtopicNote = {
  subtopicName: "Surface Area of a Combination of Solids",
  title: "Surface Area of Combined Solids: Add Only the Faces You Can See",
  oneLineDefinition:
    "When solids are joined or one is cut out of another, the surface area is the sum of the faces still open to the air; faces glued together are left out and the inside of a hollow is added.",
  whyItMatters:
    "4 questions, one written question a year from 2023 to 2026: a conical cavity hollowed out of a cylinder (2023), a medicine capsule (2024), two cubes joined end to end (2025) and a bird-bath with a hemispherical depression (2026). Each one is an NCERT book question, asked word for word.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtmsv-glued-blocks",
      name: "Cubes and cuboids joined face to face",
      intuition:
        "Each block keeps all its faces except the ones pressed together. Two faces meet at every join, and both of them go inside where nobody can paint them.",
      definition:
        "- Find the side of each cube first: the side is the **cube root** of the volume.\n" +
        "- Write the size of the new cuboid: lengths add along the join, the other two edges stay.\n" +
        "- Use \\(2(lb + bh + hl)\\) on the new cuboid.\n" +
        "- Check: each join hides two equal faces. For n cubes of side a in a row the surface is \\((4n + 2)a^2\\).",
      formula: {
        label: "Surface of the cuboid formed",
        latex: "S = 2(lb + bh + hl)",
      },
      authoredExample: {
        prompt: "Three cubes, each of volume 216 cm³, are joined in a row. Find the surface area of the cuboid formed.",
        steps: [
          "Side of each cube \\(= \\sqrt[3]{216} = 6\\) cm.",
          "The cuboid is \\(18 \\times 6 \\times 6\\).",
          "\\(S = 2(18 \\times 6 + 6 \\times 6 + 6 \\times 18) = 2(108 + 36 + 108) = 504\\) cm².",
          "Check: \\((4 \\times 3 + 2) \\times 36 = 504\\).",
        ],
        answer: "504 cm²",
      },
      selfCheckExample: {
        prompt: "Two cuboids, each 6 cm by 4 cm by 3 cm, are joined along their 4 cm by 3 cm faces. Find the surface area of the new cuboid.",
        steps: [
          "New cuboid \\(12 \\times 4 \\times 3\\).",
          "\\(2(48 + 12 + 36) = 192\\).",
        ],
        answer: "192 cm²",
      },
      practiceSet: [
        { prompt: "Four cubes of side 2 cm are joined in a row. Find the surface area of the cuboid formed.", answer: "Cuboid \\(8 \\times 2 \\times 2\\): \\(2(16 + 4 + 16) = 72\\) cm²" },
        { prompt: "Two cubes of side 7 cm are joined face to face. How much surface is lost?", answer: "Two faces: \\(2 \\times 49 = 98\\) cm²" },
      ],
      pyqExampleId: "d103e233-143d-4053-ab3a-915c9d394b36",
      traps: [
        {
          title: "Square root for the side",
          body: "A cube's volume is \\(a^3\\), so the side is the cube root. A cube of volume 27 cm³ has side 3 cm, not \\(\\sqrt{27}\\).",
        },
        {
          title: "Adding the separate surfaces",
          body: "Two cubes of side a have \\(12a^2\\) of surface apart, but only \\(10a^2\\) once joined. Work from the new cuboid's length, breadth and height.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtmsv-curved-parts",
      name: "Capsules, toys and tents",
      intuition:
        "Go round the solid piece by piece. Each piece gives its curved surface; a flat circle counts only if it is on the outside.",
      definition:
        "- **Capsule** (a hemisphere stuck on each end of a cylinder): \\(2\\pi r h + 4\\pi r^2 = 2\\pi r(h + 2r)\\). Here \\(h + 2r\\) is the whole length, so the surface is \\(2\\pi r\\) times the whole length.\n" +
        "- **Toy** (cone on a hemisphere): \\(\\pi r l + 2\\pi r^2\\).\n" +
        "- **Tent** (cone on a cylinder): \\(2\\pi r h + \\pi r l\\); the floor has no canvas.\n" +
        "- When a total length or height is given, take off the other pieces first: a hemisphere's height is its radius.\n" +
        "- Write the answer in the unit of the question, squared (mm², cm², m²).",
      formula: {
        label: "Capsule of radius r and whole length L",
        latex: "S = 2\\pi r h + 4\\pi r^2 = 2\\pi r L",
      },
      authoredExample: {
        prompt: "A toy is a cone of radius 3.5 cm and height 12 cm on a hemisphere of the same radius. Find the total surface area of the toy. (\\(\\pi = \\tfrac{22}{7}\\))",
        steps: [
          "\\(l = \\sqrt{3.5^2 + 12^2} = \\sqrt{12.25 + 144} = \\sqrt{156.25} = 12.5\\) cm.",
          "Cone: \\(\\pi r l = \\tfrac{22}{7} \\times 3.5 \\times 12.5 = 137.5\\) cm².",
          "Hemisphere: \\(2\\pi r^2 = 2 \\times \\tfrac{22}{7} \\times 12.25 = 77\\) cm².",
          "The circle where they join is inside, so add only these two: \\(137.5 + 77\\).",
        ],
        answer: "214.5 cm²",
      },
      selfCheckExample: {
        prompt: "A capsule is 24 mm long from end to end and 7 mm across. Find its surface area. (\\(\\pi = \\tfrac{22}{7}\\))",
        steps: [
          "\\(r = 3.5\\) mm, cylinder part \\(24 - 7 = 17\\) mm.",
          "\\(2\\pi r h + 4\\pi r^2 = 374 + 154\\), or directly \\(2 \\times \\tfrac{22}{7} \\times 3.5 \\times 24\\).",
        ],
        answer: "528 mm²",
      },
      practiceSet: [
        { prompt: "A tent is a cylinder of radius 7 m and height 4 m with a conical top of slant height 9 m. Find the canvas needed. (\\(\\pi = \\tfrac{22}{7}\\))", answer: "\\(176 + 198 = 374\\) m²" },
        { prompt: "A solid is a cone of radius 7 cm and slant height 10 cm standing on a cylinder of radius 7 cm and height 5 cm. Find its total surface area. (\\(\\pi = \\tfrac{22}{7}\\))", answer: "Cone 220 + cylinder wall 220 + base 154 = 594 cm²" },
      ],
      pyqExampleId: "4650bdb0-3403-44da-b3a9-281312a276ba",
      traps: [
        {
          title: "The whole length used as the cylinder",
          body: "The length of a capsule or the height of a toy includes the round ends. Take one radius off for each hemisphere before you use \\(h\\) in \\(2\\pi r h\\).",
        },
        {
          title: "Diameter used as radius",
          body: "Most of these questions give the diameter. Halve it at the start and write \\(r = \\ldots\\) as your first line.",
        },
        {
          title: "Canvas on the floor",
          body: "A tent or a toy has no flat face where its parts meet, and a tent has none on the ground. Add a flat circle only when the question's solid really shows it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtmsv-hollows",
      name: "Cavities and depressions",
      intuition:
        "Cutting a hollow into a face removes a flat circle but uncovers a curved inside wall. The inside wall is surface too, so it is added.",
      definition:
        "- **Conical cavity** through the top of a cylinder (same radius and height): \\(2\\pi r h + \\pi r^2 + \\pi r l\\). The top circle is gone; the bottom stays.\n" +
        "- **Hemispherical depression** in one end of a cylinder: the inside is \\(2\\pi r^2\\), not \\(\\pi r^2\\).\n" +
        "- For a cone-shaped hollow, find \\(l = \\sqrt{r^2 + h^2}\\) first.\n" +
        "- Change every length to one unit before you multiply.",
      formula: {
        label: "Cylinder with a conical cavity",
        latex: "S = 2\\pi r h + \\pi r^2 + \\pi r l",
      },
      authoredExample: {
        prompt: "A conical hole of the same radius and height is cut out of a solid cylinder of radius 3 cm and height 4 cm. Find the total surface area of the solid left, in terms of \\(\\pi\\).",
        steps: [
          "\\(l = \\sqrt{3^2 + 4^2} = 5\\) cm.",
          "Outer wall \\(2\\pi r h = 24\\pi\\); bottom \\(\\pi r^2 = 9\\pi\\); inside of the cone \\(\\pi r l = 15\\pi\\).",
          "\\(24\\pi + 9\\pi + 15\\pi\\).",
        ],
        answer: "\\(48\\pi\\) cm²",
      },
      selfCheckExample: {
        prompt: "A solid cylinder of radius 7 cm and height 15 cm has a hemisphere of radius 7 cm scooped out of its top. Find the total surface area of what is left. (\\(\\pi = \\tfrac{22}{7}\\))",
        steps: [
          "Wall \\(2\\pi r h = 660\\); bottom \\(\\pi r^2 = 154\\); inside of the bowl \\(2\\pi r^2 = 308\\).",
        ],
        answer: "1122 cm²",
      },
      practiceSet: [
        { prompt: "A conical hole of the same base and height is cut out of a solid cylinder of radius 8 cm and height 6 cm. Total surface area left, in terms of \\(\\pi\\)?", answer: "\\(96\\pi + 64\\pi + 80\\pi = 240\\pi\\) cm²" },
        { prompt: "A cylinder of radius 14 cm and height 50 cm has a hemispherical depression at its top. Find its outer curved surface plus the inside of the depression. (\\(\\pi = \\tfrac{22}{7}\\))", answer: "\\(2\\pi r(h + r) = 2 \\times \\tfrac{22}{7} \\times 14 \\times 64 = 5632\\) cm²" },
      ],
      pyqExampleId: "d4a0b6ca-eac3-4462-b33f-5a6fb7972bd6",
      traps: [
        {
          title: "Keeping the top circle",
          body: "The hollow opens through the top face, so that circle is not surface any more. Count the bottom circle only.",
        },
        {
          title: "The inside of a bowl as a flat circle",
          body: "A hemispherical hollow has a curved inside of \\(2\\pi r^2\\). Writing \\(\\pi r^2\\) for it counts only the opening.",
        },
        {
          title: "Metres and centimetres together",
          body: "A height in metres and a radius in centimetres must be put in one unit before multiplying. Give the answer in that unit squared, and change it at the end if asked.",
        },
      ],
    },
  ],
};
