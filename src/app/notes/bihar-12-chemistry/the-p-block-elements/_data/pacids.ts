import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_PB_PACIDS_NOTE: SubtopicNote = {
  subtopicName: "Oxoacids of Phosphorus",
  title: "Oxoacids of Phosphorus: Structures and Basicity",
  oneLineDefinition:
    "In every oxoacid of phosphorus, P is tetrahedral with one P=O; only H on oxygen (P-OH) is acidic, so H₃PO₄ is tribasic, H₃PO₃ dibasic and H₃PO₂ monobasic; P₄O₁₀ is a powerful dehydrating agent.",
  whyItMatters:
    "4 questions: one from 2024, one from 2025 and two from 2026. A 2026 short answer asks the structure and basicity of orthophosphoric acid. The MCQs ask its formula (2024), the structure of hypophosphorous acid (2025) and the main use of P₄O₁₀ (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcpb-p-oxoacids",
      name: "Formulas, P-H bonds and basicity",
      intuition:
        "Count the OH groups, not the hydrogens. An H bonded straight to phosphorus is not acidic, so each P-H bond takes one away from the basicity and makes the acid a reducing agent.",
      definition:
        "- **H₃PO₄** orthophosphoric acid: O=P(OH)₃; three P-OH; **tribasic**; salts NaH₂PO₄, Na₂HPO₄, Na₃PO₄.\n" +
        "- **H₃PO₃** phosphorous acid: one P-H, two P-OH; **dibasic**; reducing.\n" +
        "- **H₃PO₂** hypophosphorous acid: HO-PH₂=O, two P-H, one P-OH; **monobasic**; strongly reducing.\n" +
        "- HPO₃ metaphosphoric acid; H₄P₂O₇ pyrophosphoric acid.\n" +
        "- **P₄O₁₀** combines very strongly with water to give H₃PO₄, so it is used as a **dehydrating agent** (it even dehydrates HNO₃ and H₂SO₄).",
      table: {
        columns: ["Acid", "Formula", "P-H bonds", "Basicity"],
        rows: [
          { cells: ["Orthophosphoric", "H₃PO₄", "0", "3"] },
          { cells: ["Phosphorous", "H₃PO₃", "1", "2"] },
          { cells: ["Hypophosphorous", "H₃PO₂", "2", "1"] },
          { cells: ["Pyrophosphoric", "H₄P₂O₇", "0", "4"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the basicity of H₃PO₃?", answer: "2" },
        { prompt: "Which oxoacid of phosphorus is the strongest reducing agent?", answer: "H₃PO₂ (two P-H bonds)" },
        { prompt: "What is the formula of metaphosphoric acid?", answer: "HPO₃" },
      ],
      pyqExampleId: "e7be0d69-70a6-48b4-83f0-77ae28770172",
      traps: [
        {
          title: "Basicity from the number of H atoms",
          body: "H₃PO₃ and H₃PO₂ both have three H, but only the H on oxygen ionises: basicity 2 and 1, not 3.",
        },
        {
          title: "H₃PO₃ as orthophosphoric acid",
          body: "Orthophosphoric acid is H₃PO₄. H₃PO₃ is phosphorous acid.",
        },
      ],
    },
  ],
};
