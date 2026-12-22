import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_SV_CONVERSION_NOTE: SubtopicNote = {
  subtopicName: "Conversion of Solid from One Shape to Another",
  title: "Melting, Recasting and Spreading Earth: The Volume Stays the Same",
  oneLineDefinition:
    "When a solid is melted and made into a new shape, or earth is dug out and spread, the shape changes but the volume does not, so the old volume is set equal to the new one.",
  whyItMatters:
    "5 questions. Three are 2024 answers: two MCQs (small cubes cut from a big cube, three cubes melted into one) and a 5-mark long answer on a well's earth spread into a platform. In 2026 an MCQ asked the volume of three cubes joined end to end, and a 2-mark short answer recast a cuboid into a cube. The present NCERT Class 10 book no longer has this section, but the Bihar paper still asks it.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmsv-recast",
      name: "Melting and recasting into new solids",
      intuition:
        "Melting a block of metal does not make the metal more or less. Whatever new shape it is poured into holds exactly the old volume, so one equation of volumes answers the question.",
      definition:
        "- **One solid into one solid:** volume of the old solid \\(=\\) volume of the new solid. Solve for the unknown length.\n" +
        "- **One big solid into many small ones:** number of small solids \\(= \\dfrac{\\text{volume of the big one}}{\\text{volume of one small one}}\\).\n" +
        "- **Many into one:** add the volumes, then find the new length (a cube root for a cube).\n" +
        "- **Joining solids end to end** keeps the total volume; only the surface changes.\n" +
        "- This section is in the older NCERT Class 10 book; the present one dropped it. Bihar asked it in 2024 and 2026.",
      formula: {
        label: "Volume is kept",
        latex: "V_{\\text{old}} = n \\times V_{\\text{new}}",
        symbols: [
          { symbol: "\\(n\\)", meaning: "number of new solids made (1 when one solid is made)" },
        ],
      },
      authoredExample: {
        prompt: "Three metal cubes of edges 1 cm, 6 cm and 8 cm are melted and made into one cube. Find the edge and the total surface area of the new cube.",
        steps: [
          "Total volume \\(= 1^3 + 6^3 + 8^3 = 1 + 216 + 512 = 729\\) cm³.",
          "New edge \\(a = \\sqrt[3]{729} = 9\\) cm.",
          "Total surface \\(= 6a^2 = 6 \\times 81 = 486\\) cm².",
        ],
        answer: "Edge 9 cm, total surface 486 cm²",
      },
      selfCheckExample: {
        prompt: "A metal sphere of radius 5 cm is melted and made into small balls of radius 1 cm. How many balls are made?",
        steps: [
          "\\(n = \\dfrac{\\tfrac{4}{3}\\pi \\times 5^3}{\\tfrac{4}{3}\\pi \\times 1^3} = \\dfrac{125}{1}\\).",
        ],
        answer: "125 balls",
      },
      practiceSet: [
        { prompt: "A cube of edge 15 cm is cut into cubes of edge 5 cm. How many small cubes are made?", answer: "\\(\\dfrac{15^3}{5^3} = \\dfrac{3375}{125} = 27\\)" },
        { prompt: "A solid cylinder of radius 2 cm and height 5 cm is melted and made into a cone of the same radius. Find the height of the cone.", answer: "\\(\\tfrac{1}{3}\\pi r^2 H = \\pi r^2 \\times 5\\), so \\(H = 15\\) cm" },
        { prompt: "Two cubes of edge 5 cm are joined end to end. Find the volume of the cuboid formed.", answer: "\\(2 \\times 125 = 250\\) cm³" },
      ],
      pyqExampleId: "2bf9fe6a-2339-47f5-9590-b8f4023135f0",
      traps: [
        {
          title: "Joining changes the surface, not the volume",
          body: "Cubes joined end to end hide some faces, so the surface goes down. The volume is still the sum of the cubes' volumes.",
        },
        {
          title: "Dividing by 3 for a cube root",
          body: "The edge of a cube of volume \\(V\\) is \\(\\sqrt[3]{V}\\), not \\(V \\div 3\\). Find the cube root by splitting the number into prime factors in groups of three.",
        },
        {
          title: "Lateral or total surface of the new cube",
          body: "Once the new edge is known, read the question again. A cube's lateral surface is \\(4a^2\\), its total surface \\(6a^2\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmsv-dig-spread",
      name: "Earth dug out and spread as a platform",
      intuition:
        "The earth taken out of a well is a cylinder of earth. Spread flat, the same earth becomes a thin cuboid. Its length and breadth are given, so its height is the only thing to find.",
      definition:
        "- Volume of earth dug from a well \\(= \\pi r^2 h\\), where \\(h\\) is the depth of the well.\n" +
        "- Volume of the platform \\(=\\) length \\(\\times\\) breadth \\(\\times\\) height.\n" +
        "- Set the two equal and solve for the height of the platform.\n" +
        "- Put every length in the same unit first. Give the height in metres, and in centimetres too if asked.\n" +
        "- Bihar set this as a 5-mark long answer in 2024. The present NCERT Class 10 book no longer has it.",
      formula: {
        label: "Height of the platform",
        latex: "H = \\dfrac{\\pi r^2 h}{\\text{length} \\times \\text{breadth}}",
      },
      authoredExample: {
        prompt: "A well of diameter 2.8 m is dug 15 m deep. The earth taken out is spread evenly to form a platform 11 m by 6 m. Find the height of the platform. (\\(\\pi = \\tfrac{22}{7}\\))",
        steps: [
          "Radius \\(r = 1.4\\) m.",
          "Volume of earth \\(= \\pi r^2 h = \\tfrac{22}{7} \\times 1.4 \\times 1.4 \\times 15 = 92.4\\) m³.",
          "Platform: \\(11 \\times 6 \\times H = 66H\\).",
          "\\(66H = 92.4\\), so \\(H = 1.4\\) m.",
        ],
        answer: "1.4 m",
      },
      selfCheckExample: {
        prompt: "A pit 10 m long, 6 m wide and 3 m deep is dug, and its earth is spread evenly over a field 30 m by 15 m. By how much does the level of the field rise?",
        steps: [
          "Earth \\(= 10 \\times 6 \\times 3 = 180\\) m³.",
          "Rise \\(= \\dfrac{180}{30 \\times 15} = \\dfrac{180}{450}\\).",
        ],
        answer: "0.4 m, that is 40 cm",
      },
      practiceSet: [
        { prompt: "The earth from a well of radius 2.1 m and depth 10 m is spread over a field 33 m by 6 m. Find the rise in the level of the field. (\\(\\pi = \\tfrac{22}{7}\\))", answer: "Earth \\(= 138.6\\) m³; rise \\(= \\dfrac{138.6}{198} = 0.7\\) m" },
        { prompt: "The earth from a trench 5 m long, 2 m wide and 1.2 m deep is spread on a floor 6 m by 4 m. Find the height of the layer.", answer: "\\(\\dfrac{12}{24} = 0.5\\) m" },
      ],
      pyqExampleId: "9e3b16c9-2d67-41bf-bb4b-8b38ef19a13c",
      traps: [
        {
          title: "Diameter put in as the radius",
          body: "A well is usually given by its diameter. Halve it first; using the diameter makes the volume four times too big.",
        },
        {
          title: "Depth and height mixed up",
          body: "The depth of the well goes into \\(\\pi r^2 h\\). The height of the platform is the unknown on the other side. Name both on your first line.",
        },
        {
          title: "No unit on the answer",
          body: "The answer is a height, so it is in metres or centimetres, not m² or m³. A 5-mark answer should end with the unit.",
        },
      ],
    },
  ],
};
