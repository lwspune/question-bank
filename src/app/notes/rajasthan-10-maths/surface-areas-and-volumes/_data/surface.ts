import type { SubtopicNote } from "@/app/notes/_types";

export const RT_MA_SV_SURFACE_NOTE: SubtopicNote = {
  subtopicName: "Surface Area of a Combination of Solids",
  title: "Joined and Hollowed Solids: Count Only the Outside Faces",
  oneLineDefinition:
    "The surface of a joined or hollowed solid is every face you could still paint: faces pressed together drop out, and the inside wall of a hollow is added.",
  whyItMatters:
    "3 questions. Two are written answers taken from the NCERT exercise: two cubes of the same volume joined end to end (2023) and a hemispherical depression cut in one face of a cube (2026). The third, a one-mark part in 2025, joined two small cubes and asked for the volume of the cuboid formed.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtmsv-joined-cubes",
      name: "Cubes joined end to end",
      intuition:
        "When two blocks are pushed together, the two faces that touch go inside. Nobody can paint them now, so they leave the surface. The space inside does not change, so the volumes just add.",
      definition:
        "- Side of each cube \\(=\\) the **cube root** of its volume.\n" +
        "- New cuboid: the lengths add along the join; breadth and height stay the side.\n" +
        "- Surface \\(= 2(lb + bh + hl)\\) of the new cuboid.\n" +
        "- Check: n cubes of side a in a row have surface \\((4n + 2)a^2\\), since each join hides two faces.\n" +
        "- Volume of the new cuboid \\(=\\) the sum of the cubes' volumes.",
      formula: {
        label: "Surface of the cuboid formed",
        latex: "S = 2(lb + bh + hl)",
      },
      authoredExample: {
        prompt: "Three equal cubes of volume 27 cm³ each are placed side by side to make one block. Work out the surface area and the volume of that block.",
        steps: [
          "Side of each cube \\(= \\sqrt[3]{27} = 3\\) cm.",
          "The cuboid is \\(9 \\times 3 \\times 3\\) cm.",
          "\\(S = 2(9 \\times 3 + 3 \\times 3 + 3 \\times 9) = 2(27 + 9 + 27) = 126\\) cm².",
          "Check: \\((4 \\times 3 + 2) \\times 9 = 126\\).",
          "Volume \\(= 9 \\times 3 \\times 3 = 81\\) cm³, the same as \\(3 \\times 27\\).",
        ],
        answer: "Surface 126 cm², volume 81 cm³",
      },
      selfCheckExample: {
        prompt: "A cuboid 8 cm by 5 cm by 5 cm has a cube of side 5 cm joined to one of its 5 cm by 5 cm faces. Find the surface area of the new solid.",
        steps: [
          "New cuboid \\(13 \\times 5 \\times 5\\).",
          "\\(2(65 + 25 + 65) = 2 \\times 155\\).",
        ],
        answer: "310 cm²",
      },
      practiceSet: [
        { prompt: "Two cubes of side 6 cm are joined face to face. By how much is the surface of the joined block less than the surface of the two cubes kept apart?", answer: "Two faces are hidden: \\(2 \\times 36 = 72\\) cm²" },
        { prompt: "Two cuboids, each 10 cm by 6 cm by 4 cm, are joined along their 6 cm by 4 cm faces. Find the volume of the new solid.", answer: "\\(20 \\times 6 \\times 4 = 480\\) cm³" },
      ],
      pyqExampleId: "0b68fae8-03c9-4161-abd2-475a9c341da6",
      traps: [
        {
          title: "Square root for the side",
          body: "A cube's volume is \\(a^3\\), so its side is the cube root. A cube of volume 125 cm³ has side 5 cm.",
        },
        {
          title: "Adding the two surfaces",
          body: "Two cubes of side a have \\(12a^2\\) of surface when apart but \\(10a^2\\) when joined. Find the new cuboid's length, breadth and height and work from those.",
        },
        {
          title: "Taking faces away from a volume",
          body: "Hidden faces change the surface only. When a question asks for the volume of the joined solid, add the volumes and take nothing away.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmsv-hollow-surface",
      name: "A hollow cut into a face",
      intuition:
        "Cutting a hollow into a face takes away a flat circle, but it opens up a curved wall inside. That inside wall is surface too, so the total can go up, not down.",
      definition:
        "- Write the surface as: outer surface \\(-\\) the circle cut away \\(+\\) the inside wall.\n" +
        "- **Hemispherical depression in a cube** of side a: \\(6a^2 - \\pi r^2 + 2\\pi r^2 = 6a^2 + \\pi r^2\\).\n" +
        "- **Conical hole in a cylinder** of the same radius and height: wall \\(2\\pi r h\\) \\(+\\) bottom \\(\\pi r^2\\) \\(+\\) inside of the cone \\(\\pi r l\\).\n" +
        "- If the diameter of the hollow equals the edge of the cube, then \\(r = \\tfrac{a}{2}\\).",
      formula: {
        label: "Cube with a hemispherical depression",
        latex: "S = 6a^2 - \\pi r^2 + 2\\pi r^2 = 6a^2 + \\pi r^2",
      },
      authoredExample: {
        prompt: "A solid cylinder 8 cm tall with base radius 6 cm has a cone of the same base and height drilled out from its top. Work out the total surface of the remaining solid, in terms of \\(\\pi\\).",
        steps: [
          "Slant height of the hole \\(l = \\sqrt{6^2 + 8^2} = \\sqrt{100} = 10\\) cm.",
          "Outer wall \\(2\\pi r h = 2\\pi \\times 6 \\times 8 = 96\\pi\\).",
          "Bottom circle \\(\\pi r^2 = 36\\pi\\). The top circle is cut away.",
          "Inside of the cone \\(\\pi r l = \\pi \\times 6 \\times 10 = 60\\pi\\).",
          "Total \\(= 96\\pi + 36\\pi + 60\\pi\\).",
        ],
        answer: "\\(192\\pi\\) cm²",
      },
      selfCheckExample: {
        prompt: "A bowl-shaped hollow of radius 3.5 cm is made in the top of a solid cylinder 10 cm tall with the same radius. What is the total surface now? (\\(\\pi = \\tfrac{22}{7}\\))",
        steps: [
          "Wall \\(2\\pi r h = 220\\); bottom \\(\\pi r^2 = 38.5\\); inside of the bowl \\(2\\pi r^2 = 77\\).",
          "\\(220 + 38.5 + 77\\).",
        ],
        answer: "335.5 cm²",
      },
      practiceSet: [
        { prompt: "A hole of radius 1 cm is drilled straight through a cube of side 4 cm, from the middle of the top face to the middle of the bottom face. Find the surface area of what is left, in terms of \\(\\pi\\).", answer: "\\(96 - 2\\pi + 2\\pi \\times 1 \\times 4 = 96 + 6\\pi\\) cm²" },
        { prompt: "A cone of the same radius and height is hollowed out of a cylinder of radius 5 cm and height 12 cm. Find the area of the inside of the hollow, in terms of \\(\\pi\\).", answer: "\\(l = 13\\) cm, so \\(\\pi r l = 65\\pi\\) cm²" },
      ],
      pyqExampleId: "a5d36813-9420-4d7e-83d6-8c9571a90884",
      traps: [
        {
          title: "Only taking the circle off",
          body: "Removing the flat circle is half the work. The curved inside of the hollow must then be added, or the answer is too small.",
        },
        {
          title: "A flat circle for the inside of a bowl",
          body: "The inside of a hemispherical hollow is curved, \\(2\\pi r^2\\). Writing \\(\\pi r^2\\) counts only its opening.",
        },
        {
          title: "The edge used as the radius",
          body: "When the hollow's diameter equals the cube's edge, the radius is half the edge. Write \\(r = \\tfrac{a}{2}\\) before you start.",
        },
      ],
    },
  ],
};
