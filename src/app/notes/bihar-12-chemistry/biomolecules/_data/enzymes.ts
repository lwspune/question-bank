import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_BM_ENZYMES_NOTE: SubtopicNote = {
  subtopicName: "Enzymes",
  title: "Enzymes: Biological Catalysts",
  oneLineDefinition:
    "Enzymes are globular proteins that act as biological catalysts: each speeds up one particular reaction in living cells and works best at body temperature and a set pH.",
  whyItMatters:
    "2 questions: a 2023 MCQ asks what enzymes are made of, and a 2026 MCQ asks which of four substances is a biological catalyst.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcbm-enzymes",
      name: "What enzymes are and how they act",
      intuition:
        "An enzyme is a protein folded into a shape with a pocket that fits one substrate, like a lock and key. That fit is why each enzyme is so specific, and why heat that unfolds the protein stops it working.",
      definition:
        "- Almost all enzymes are **globular proteins**; they are **biocatalysts**.\n" +
        "- **Specific:** one enzyme, one reaction (maltase acts only on maltose).\n" +
        "- Work best at about 310 K and an optimum pH; high temperature denatures them.\n" +
        "- They lower the activation energy of the reaction and are not used up.\n" +
        "- Names usually end in **-ase**: maltase, invertase, urease, zymase.",
      table: {
        columns: ["Enzyme", "Reaction it speeds up"],
        rows: [
          { cells: ["Invertase", "Sucrose → glucose + fructose"] },
          { cells: ["Maltase", "Maltose → glucose"] },
          { cells: ["Zymase", "Glucose → ethanol + CO₂"] },
          { cells: ["Urease", "Urea → NH₃ + CO₂"] },
        ],
      },
      practiceSet: [
        { prompt: "Which enzyme converts glucose into ethanol?", answer: "Zymase" },
        { prompt: "Why does an enzyme stop working when boiled?", answer: "The protein is denatured and loses its shape" },
        { prompt: "How does an enzyme speed up a reaction?", answer: "It lowers the activation energy" },
      ],
      pyqExampleId: "27b48f2f-afb1-4b15-a9a4-e13af59b451b",
      traps: [
        {
          title: "Enzymes as carbohydrates or amino acids",
          body: "Enzymes are PROTEINS (polymers of amino acids). A single amino acid is not a catalyst.",
        },
      ],
    },
  ],
};
