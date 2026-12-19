import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_CE_CLEANSING_NOTE: SubtopicNote = {
  subtopicName: "Cleansing Agents",
  title: "Soaps: Structure and Cleansing Action",
  oneLineDefinition:
    "A soap is the sodium or potassium salt of a long-chain fatty acid (sodium stearate, C₁₇H₃₅COONa); its anion has an oil-loving tail and a water-loving head, so it surrounds grease in micelles that water washes away.",
  whyItMatters:
    "4 questions: two from 2023 and one each from 2024 and 2025. 'What is soap and how does it clean clothes' is a short answer in both 2023 and 2024. The MCQs ask which formula is a soap (2023) and what the alkali salt of palmitic acid is called (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcce-soap",
      name: "What soap is and how it is made",
      intuition:
        "Take a long fatty acid and swap its acidic H for sodium: the result is soap. Calcium does the same swap in hard water, but its salt does not dissolve, which is the scum you see.",
      definition:
        "- **Soap:** Na or K salt of a long-chain fatty acid: sodium stearate C₁₇H₃₅COONa, sodium palmitate C₁₅H₃₁COONa, sodium oleate.\n" +
        "- **Saponification:** fat or oil + NaOH → soap + glycerol.\n" +
        "- Potassium soaps are softer (toilet soaps, shaving creams).\n" +
        "- In **hard water** Ca²⁺ and Mg²⁺ give insoluble salts, (C₁₇H₃₅COO)₂Ca (scum), so soap is wasted. **Detergents** (sodium alkylbenzenesulphonates) work in hard water.",
      table: {
        columns: ["Formula", "What it is"],
        rows: [
          { cells: ["C₁₇H₃₅COONa", "Soap (sodium stearate)"] },
          { cells: ["C₁₅H₃₁COONa", "Soap (sodium palmitate)"] },
          { cells: ["(C₁₇H₃₅COO)₂Ca", "Insoluble scum"] },
          { cells: ["C₁₇H₃₅COOH", "Stearic acid (fatty acid)"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the by-product of saponification?", answer: "Glycerol" },
        { prompt: "Why does soap not lather well in hard water?", answer: "Ca²⁺ and Mg²⁺ form insoluble scum with it" },
        { prompt: "Which cleansing agents work in hard water?", answer: "Synthetic detergents" },
      ],
      pyqExampleId: "7fef3d14-7547-4cc8-97ad-dcc478d50e68",
      traps: [
        {
          title: "The free fatty acid as soap",
          body: "C₁₇H₃₅COOH is stearic acid. Soap is its SODIUM (or potassium) salt.",
        },
        {
          title: "Calcium stearate as soap",
          body: "The calcium salt is the insoluble scum of hard water, not a soap you can wash with.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhcce-micelle",
      name: "Cleansing action: the micelle",
      intuition:
        "Water alone cannot wet grease. Soap anions push their tails into the grease and leave their heads in the water, so each oil drop gets a coat of charged heads; the charged drops repel each other and float away.",
      definition:
        "- A soap anion has a long **hydrophobic** hydrocarbon tail and a **hydrophilic** ionic head, -COO⁻.\n" +
        "- In water the tails dissolve in oily dirt; the heads stay in the water.\n" +
        "- The anions surround each oil drop with heads outward: a **micelle**.\n" +
        "- Micelles carry negative charge, repel each other and stay suspended as an **emulsion**, which rinsing removes along with the dirt.",
      table: {
        columns: ["Part of the soap anion", "Likes", "Position in a micelle"],
        rows: [
          { cells: ["Hydrocarbon tail", "Oil (hydrophobic)", "Inside, in the grease"] },
          { cells: ["-COO⁻ head", "Water (hydrophilic)", "Outside, in the water"] },
        ],
      },
      practiceSet: [
        { prompt: "Which part of a soap anion dissolves in grease?", answer: "The hydrocarbon tail" },
        { prompt: "Why do micelles not join up into bigger drops?", answer: "Their negative charges repel each other" },
        { prompt: "What kind of colloid does soap make of oil and water?", answer: "An emulsion" },
      ],
      pyqExampleId: "1d6dad15-693c-4bb6-b861-814893a1869d",
      traps: [
        {
          title: "Heads pointing into the grease",
          body: "In a micelle the TAILS go into the oil and the ionic heads face the water. Reversing them is a common slip in diagrams.",
        },
      ],
    },
  ],
};
