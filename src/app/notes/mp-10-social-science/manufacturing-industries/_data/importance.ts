import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_MI_IMPORTANCE_NOTE: SubtopicNote = {
  subtopicName: "Importance of Manufacturing",
  title: "What Manufacturing Is and Why It Matters",
  oneLineDefinition:
    "Manufacturing turns raw materials into more valuable goods in large quantities, and it is called the backbone of a country's development.",
  whyItMatters:
    "2 questions. The 2026 paper asked for the meaning of manufacturing, and the 2023 paper asked for two points on its importance. Both are short written answers.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxmi-meaning",
      name: "Manufacturing: raw material in, finished product out",
      intuition:
        "A farmer sells raw sugarcane for a low price. A mill crushes the same cane and sells sugar for much more. The extra value was added by processing, and that processing, done on a large scale, is manufacturing.",
      definition:
        "- **Manufacturing** is the **production of goods in large quantities** after **processing raw materials into more valuable products**.\n" +
        "- The workers who do this are in the **secondary sector**: people in steel plants, car factories, textile mills and bakeries.\n" +
        "- A product of one industry can be the raw material of another. **Yarn** is itself a manufactured product, and cloth is made from it.\n" +
        "- The economic strength of a country is measured by the development of its manufacturing industries.",
      table: {
        columns: ["Raw material", "Manufactured product"],
        caption: "Examples given in your textbook",
        rows: [
          { cells: ["Wood", "Paper"] },
          { cells: ["Sugarcane", "Sugar"] },
          { cells: ["Iron ore", "Iron and steel"] },
          { cells: ["Bauxite", "Aluminium"] },
          { cells: ["Yarn", "Cloth"] },
        ],
      },
      practiceSet: [
        { prompt: "To which sector of the economy does manufacturing belong?", answer: "The secondary sector" },
        { prompt: "Name the raw material from which aluminium is made.", answer: "Bauxite" },
        { prompt: "Give one example of a manufactured product that is used as the raw material of another industry.", answer: "Yarn, which is used to make cloth" },
      ],
      pyqExampleId: "a899938f-8697-491d-80cd-dd2942b77c80",
      traps: [
        {
          title: "Leaving out large quantities and processing",
          body: "A definition that says only \"making goods\" loses the mark. Say both parts: goods are made in large quantities, and raw materials are processed into more valuable products. Then give one example such as wood into paper.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtxmi-importance",
      name: "Why manufacturing matters: five points",
      intuition:
        "Think of a village where everyone farms. When a factory opens nearby, some people get jobs there, the farms get pumps and fertilisers from industry, and goods made in the town are sold abroad. One factory changes the whole area.",
      definition:
        "Manufacturing is the **backbone of development** because:\n" +
        "- It helps **modernise agriculture** and reduces people's heavy dependence on farm income by giving **jobs in the secondary and tertiary sectors**.\n" +
        "- Industrial development is needed to **remove unemployment and poverty**. Industries set up in **tribal and backward areas** also reduce **regional disparities**.\n" +
        "- **Export** of manufactured goods expands trade and brings in **foreign exchange**.\n" +
        "- Countries that turn their raw materials into a wide variety of **finished goods of higher value** are prosperous.\n" +
        "- **Agriculture and industry move hand in hand.** Agro industries buy farm raw materials and sell farmers irrigation pumps, fertilisers, insecticides, PVC pipes and tools.",
      formula: {
        label: "How to lay out a two point answer",
        latex: "\\text{Point} \\rightarrow \\text{one line of reason} \\rightarrow \\text{next point}",
      },
      authoredExample: {
        prompt: "How do agriculture and industry help each other? Give two ways.",
        steps: [
          "Industry needs farm products as raw material: cotton for cloth mills, sugarcane for sugar mills.",
          "Industry sells farmers what they use: irrigation pumps, fertilisers, pesticides, PVC pipes and tools.",
          "So the farmer earns more and the factory gets its raw material.",
        ],
        answer: "Industry buys the farmer's crops as raw material, and sells the farmer pumps, fertilisers and tools that raise production",
      },
      practiceSet: [
        { prompt: "In which two sectors do industries give jobs to people who leave farm work?", answer: "The secondary and tertiary sectors" },
        { prompt: "How does setting up industries in backward areas help a country?", answer: "It brings down regional disparities" },
        { prompt: "What does the export of manufactured goods bring into the country?", answer: "Foreign exchange (and it expands trade and commerce)" },
      ],
      pyqExampleId: "9da1f537-aafd-438d-80a0-87cf0089c8a6",
      traps: [
        {
          title: "Two points that say the same thing",
          body: "\"It gives jobs\" and \"it removes unemployment\" count as one idea. Pick two different points, for example jobs outside farming and foreign exchange from exports.",
        },
        {
          title: "Agriculture and industry as rivals",
          body: "They are not separate from each other. Your textbook says they move hand in hand: industry gets raw materials from farms and sells farmers pumps, fertilisers and tools.",
        },
      ],
    },
  ],
};
