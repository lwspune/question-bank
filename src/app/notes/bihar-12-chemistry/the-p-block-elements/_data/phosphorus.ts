import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_PB_PHOSPHORUS_NOTE: SubtopicNote = {
  subtopicName: "Phosphorus",
  title: "Phosphorus: Allotropes and Calcium Phosphate",
  oneLineDefinition:
    "Phosphorus has white, red and black allotropes; white phosphorus (P₄) is reactive and glows in air, red is polymeric and stable; in nature it occurs as phosphates, and bones are mainly calcium phosphate.",
  whyItMatters:
    "1 question, a 2026 MCQ: the main constituent of bones. The allotropes below are the other facts this section of the old book teaches.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcpb-phosphorus",
      name: "Allotropes and occurrence",
      intuition:
        "White phosphorus is small P₄ tetrahedra with strained 60° angles, so it is eager to react. Red phosphorus links those tetrahedra into chains, which relieves the strain and makes it far calmer.",
      definition:
        "- **White phosphorus:** discrete P₄ tetrahedra; waxy, poisonous; glows in the dark (chemiluminescence); catches fire in air; kept under water.\n" +
        "- **Red phosphorus:** P₄ units linked in chains; not poisonous; much less reactive; used on matchboxes.\n" +
        "- **Black phosphorus:** layered; the most stable.\n" +
        "- Occurs as phosphates: **Ca₃(PO₄)₂** in phosphorite rock and, as hydroxyapatite, in **bones and teeth**.",
      table: {
        columns: ["Allotrope", "Structure", "Reactivity"],
        rows: [
          { cells: ["White", "P₄ tetrahedra", "Very reactive, glows"] },
          { cells: ["Red", "Chains of P₄", "Less reactive"] },
          { cells: ["Black", "Layers", "Least reactive"] },
        ],
      },
      practiceSet: [
        { prompt: "Why is white phosphorus kept under water?", answer: "It catches fire in air" },
        { prompt: "Which allotrope of phosphorus is used on matchboxes?", answer: "Red phosphorus" },
        { prompt: "What is the P-P-P bond angle in white phosphorus?", answer: "60°" },
      ],
      pyqExampleId: "fdbbc8f3-19b4-4e4b-ae44-5c4ec687850c",
      traps: [
        {
          title: "Calcium carbonate in bones",
          body: "CaCO₃ is in shells and limestone. Bone is mainly calcium PHOSPHATE, Ca₃(PO₄)₂.",
        },
      ],
    },
  ],
};
