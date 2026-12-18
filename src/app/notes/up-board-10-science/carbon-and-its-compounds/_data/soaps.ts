import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_CC_SOAPS_NOTE: SubtopicNote = {
  subtopicName: "Soaps and Detergents",
  title: "Soaps, Micelles and Detergents",
  oneLineDefinition:
    "A soap molecule has a water-loving ionic head and an oil-loving carbon tail; in water the molecules gather into micelles that trap oily dirt, and detergents do the same job even in hard water.",
  whyItMatters:
    "9 questions. Seven are on soap and micelles: the cleansing action or a note on micelles came five times in 2025 and once in 2026, and a 2026 MCQ asked which end of a soap molecule likes water. The other two, both 2026, are a note on soap and detergent and what happens when soap is added to hard water.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "utscc-micelles",
      name: "Soap and how it cleans",
      intuition:
        "Oil and water will not mix, and most dirt is oily. A soap molecule is a go-between: one end holds on to water and the other holds on to oil, so it can drag oily dirt into the rinse water.",
      definition:
        "- **Soap:** the sodium or potassium salt of a long-chain carboxylic acid, such as sodium stearate, C₁₇H₃₅COONa.\n" +
        "- Each molecule has an **ionic head** (-COO⁻Na⁺) that is **hydrophilic** (dissolves in water) and a long **hydrocarbon tail** that is **hydrophobic** (dissolves in oil, not in water).\n" +
        "- **Micelle:** in water, soap molecules gather in spherical clusters with the tails pointing **inwards** and the heads **outwards**, facing the water.\n" +
        "- **Cleansing action:** the tails dissolve in the oily dirt, which is trapped at the centre of the micelle. The micelles stay spread through the water as a colloid (they do not clump, because their charged surfaces repel each other). Rubbing loosens the dirt and rinsing washes the micelles away with it.\n" +
        "- The diagram shows a circle of soap molecules, heads on the outside in water, tails pointing in, and the oily dirt in the middle.",
      table: {
        columns: ["Part of the molecule", "Nature", "Dissolves in", "Place in the micelle"],
        rows: [
          { cells: ["Ionic head (-COO⁻Na⁺)", "Hydrophilic", "Water", "Outside, facing the water"] },
          { cells: ["Hydrocarbon tail", "Hydrophobic", "Oil and grease", "Inside, in the oily dirt"] },
        ],
      },
      practiceSet: [
        { prompt: "Which end of a soap molecule faces the water in a micelle?", answer: "The ionic (hydrophilic) head" },
        { prompt: "Why do micelles not come together into a big lump?", answer: "Their charged surfaces repel each other" },
        { prompt: "Give one use of micelle formation in daily life.", answer: "Washing oily dirt out of clothes with soap" },
      ],
      pyqExampleId: "8f3dc613-1b37-4092-80ee-a16babf8a5e1",
      traps: [
        {
          title: "Head and tail swapped",
          body: "The HEAD is ionic and loves water; the TAIL is a hydrocarbon and loves oil. The 2026 MCQ offers every mix of the two.",
        },
        {
          title: "No diagram of the micelle",
          body: "\"Explain on the basis of micelle formation\" gains marks for a drawing: heads outside, tails inside, dirt at the centre.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "utscc-hard-water",
      name: "Hard water, scum and detergents",
      intuition:
        "Hard water carries dissolved calcium and magnesium. Soap reacts with them and turns into a sticky grey solid instead of lather. Detergents were made so that this does not happen.",
      definition:
        "- **Hard water** contains salts of calcium and magnesium. These react with soap to form an insoluble solid called **scum**, so lather forms only after a lot of soap is wasted: \\(2\\text{C}_{17}\\text{H}_{35}\\text{COONa} + \\text{CaCl}_2 \\rightarrow (\\text{C}_{17}\\text{H}_{35}\\text{COO})_2\\text{Ca} + 2\\text{NaCl}\\).\n" +
        "- **Detergents** are generally ammonium or sulphonate salts of long-chain carboxylic acids. Their charged ends do not form insoluble solids with calcium and magnesium ions, so they clean well in hard water too.\n" +
        "- Detergents are used in shampoos and washing powders. They clean by forming micelles, just like soap.",
      table: {
        columns: ["Feature", "Soap", "Detergent"],
        rows: [
          { cells: ["What it is", "Sodium or potassium salt of a long-chain carboxylic acid", "Ammonium or sulphonate salt of a long-chain carboxylic acid"] },
          { cells: ["In hard water", "Forms scum; much soap wasted", "No scum; cleans well"] },
          { cells: ["Uses", "Bathing and washing in soft water", "Washing powders, shampoos"] },
        ],
      },
      practiceSet: [
        { prompt: "What is scum?", answer: "The insoluble solid formed when soap reacts with calcium and magnesium salts in hard water" },
        { prompt: "Why do detergents work in hard water?", answer: "They do not form insoluble solids with calcium and magnesium ions" },
        { prompt: "Name two products that use detergents.", answer: "Shampoos and washing powders" },
      ],
      pyqExampleId: "425f4a9b-b033-4216-958c-0a48d0e779c8",
      traps: [
        {
          title: "Soap blamed for not dissolving",
          body: "Soap dissolves in hard water; the problem is that it REACTS with calcium and magnesium salts to form scum.",
        },
        {
          title: "A note on one of the two",
          body: "\"Notes on soap and detergent\" wants both: what each is, how each behaves in hard water and one use of each.",
        },
      ],
    },
  ],
};
