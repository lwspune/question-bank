import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_ME_MINERALS_NOTE: SubtopicNote = {
  subtopicName: "What is a Mineral",
  title: "What is a Mineral",
  oneLineDefinition:
    "A mineral is a naturally occurring substance, the same all through, with a definite internal structure.",
  whyItMatters:
    "5 questions. Board papers asked an assertion-reason item on why minerals matter in 2025, and in 2026 the main features of minerals, why they are indispensable and a one-mark blank on the three groups.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxme-mineral-features",
      name: "Definition and main features of a mineral",
      intuition:
        "Chalk, diamond and a piece of rock salt look nothing alike. Each still has its own fixed inner pattern, and that pattern is why one is soft and another cuts glass.",
      definition:
        "- **Definition:** a homogeneous, naturally occurring substance with a definable internal structure.\n" +
        "- **Variety:** from the hardest (diamond) to the softest (talc), with different colour, lustre, crystal form and density.\n" +
        "- **Why they differ:** the physical and chemical conditions under which each one formed.\n" +
        "- **Ore:** a mineral mixed with other elements. It is worth mining only when the mineral content is high enough.\n" +
        "- **Rocks** are combinations of minerals. Limestone has just one, most rocks have several.\n" +
        "- **Three working groups:** metallic (ferrous, non-ferrous, precious), non-metallic and energy minerals.",
      formula: {
        label: "What a definition answer must carry",
        latex: "\\text{mineral} = \\text{natural} + \\text{homogeneous} + \\text{definite structure}",
      },
      authoredExample: {
        prompt: "A rock contains a small amount of a metal. When is it called an ore worth mining? Answer in two points.",
        steps: [
          "An ore is an accumulation of a mineral mixed with other elements.",
          "It is mined only if the mineral is concentrated enough to make extraction pay.",
        ],
        answer: "When the metal bearing mineral in it is rich enough to be taken out at a profit.",
      },
      selfCheckExample: {
        prompt: "Name the softest and the hardest mineral mentioned in your book.",
        steps: ["The book gives the two ends of the range of hardness."],
        answer: "Talc is the softest and diamond the hardest.",
      },
      practiceSet: [
        { prompt: "Name a rock that is made of a single mineral.", answer: "Limestone" },
        { prompt: "Who studies the age and chemical make-up of minerals: a geologist or a geographer?", answer: "A geologist" },
      ],
      pyqExampleId: "e7819844-aed4-4720-be90-fd026c1029c8",
      traps: [
        {
          title: "Calling every rock a mineral",
          body: "A rock is a mixture of minerals. A mineral is one substance with its own internal structure.",
        },
        {
          title: "Definition with a part missing",
          body: "Write all three parts: homogeneous, naturally occurring and a definable internal structure.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxme-mineral-importance",
      name: "Why minerals are indispensable",
      intuition:
        "Think through one morning: the toothpaste, the steel spoon, the bus and the road under it. Every one of them began as something dug out of the earth.",
      definition:
        "- **Everyday goods:** from a pin to a tall building or a ship.\n" +
        "- **Transport:** rails, road tar, cars, trains and aircraft, and the fuel that runs them.\n" +
        "- **Food and health:** all living things need minerals. They are only about 0.3 per cent of what we eat, yet the rest cannot be used without them.\n" +
        "- **Toothpaste:** silica and limestone clean, fluorite gives fluoride, mica gives the sparkle.\n" +
        "- **History:** used for livelihood, ornament, festivals and rites at every stage of development.",
      formula: {
        label: "Three areas to cover",
        latex: "\\text{things we use} + \\text{transport and power} + \\text{life itself}",
      },
      authoredExample: {
        prompt: "We eat only a tiny quantity of minerals. Why does it still matter? (2 marks)",
        steps: [
          "Life processes cannot take place without minerals.",
          "Without them the body cannot make use of the rest of its food.",
        ],
        answer: "A small intake that the whole of nutrition depends on.",
      },
      selfCheckExample: {
        prompt: "Which mineral gives the fluoride in toothpaste?",
        steps: ["Fluoride helps to reduce cavities and comes from a mineral of a similar name."],
        answer: "Fluorite",
      },
      practiceSet: [
        { prompt: "About what share of our total intake of nutrients is made up of minerals?", answer: "About 0.3 per cent" },
        { prompt: "Which mineral makes some toothpastes sparkle?", answer: "Mica" },
      ],
      pyqExampleId: "75dc1279-6b56-468b-9b41-b1bbd35af81f",
      traps: [
        {
          title: "Listing only factory uses",
          body: "A justify question earns marks across daily goods, transport and food. Do not give three industrial uses and stop.",
        },
      ],
    },
  ],
};
