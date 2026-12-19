import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_SS_IMPERFECTIONS_NOTE: SubtopicNote = {
  subtopicName: "Imperfections in Solids",
  title: "Point Defects: Schottky and Frenkel",
  oneLineDefinition:
    "Point defects are faults round a single lattice point; in ionic solids the Schottky defect is a missing cation-anion pair (NaCl, lowers density) and the Frenkel defect is a small ion moved to an interstitial site (AgCl, density unchanged).",
  whyItMatters:
    "3 questions: one each from 2023, 2024 and 2026. Short answers ask what point defects are (2023) and what the Schottky defect is with an example (2024); a 2026 MCQ asks which compound shows the Frenkel defect.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcss-defects",
      name: "Kinds of point defect",
      intuition:
        "In a Schottky defect a pair of ions simply leaves the crystal, so the crystal gets lighter. In a Frenkel defect a small ion only moves from its own site into a gap, so nothing leaves and the density stays the same.",
      definition:
        "- **Point defect:** a departure from the ideal arrangement round one point (atom or ion).\n" +
        "- **Stoichiometric defects** (formula unchanged): vacancy and interstitial defects; in ionic solids, Schottky and Frenkel.\n" +
        "- **Schottky:** equal numbers of cations and anions missing; crystal stays neutral; **density falls**. Ions of similar size: NaCl, KCl, CsCl, AgBr.\n" +
        "- **Frenkel:** the smaller ion (usually the cation) leaves its site for an interstitial site; **density unchanged**. Ions of very different size: AgCl, AgBr, ZnS.\n" +
        "- **Impurity defects** (Sr²⁺ in NaCl leaves cation vacancies) and **non-stoichiometric** defects (metal excess, metal deficiency).",
      table: {
        columns: ["Feature", "Schottky", "Frenkel"],
        rows: [
          { cells: ["What happens", "Cation-anion pair missing", "Small ion moves to an interstitial site"] },
          { cells: ["Density", "Decreases", "Unchanged"] },
          { cells: ["Ion sizes", "Similar", "Very different"] },
          { cells: ["Examples", "NaCl, KCl, CsCl", "AgCl, ZnS"] },
        ],
      },
      practiceSet: [
        { prompt: "Which defect lowers the density of a crystal?", answer: "Schottky defect" },
        { prompt: "Which compound shows both Schottky and Frenkel defects?", answer: "AgBr" },
        { prompt: "Why does adding SrCl₂ to NaCl create vacancies?", answer: "Each Sr²⁺ replaces two Na⁺, leaving one cation site empty" },
      ],
      pyqExampleId: "5dc1f977-7c62-4c62-840b-8cafe8029bf7",
      traps: [
        {
          title: "NaCl with the Frenkel defect",
          body: "NaCl shows the SCHOTTKY defect. AgCl and ZnS, with a small cation, show the Frenkel defect.",
        },
        {
          title: "Frenkel defect lowering the density",
          body: "In a Frenkel defect no ion leaves the crystal, so the density does not change. Only the Schottky defect lowers it.",
        },
      ],
    },
  ],
};
