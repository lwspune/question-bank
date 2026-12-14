import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_PW_ROOT_NOTE: SubtopicNote = {
  subtopicName: "Water Absorbing Organ",
  title: "Water Absorbing Organ: The Root and the Root Hair",
  oneLineDefinition:
    "The root as the organ that absorbs water, its zones, and the structure of the root hair through which water enters.",
  whyItMatters:
    "Four questions, two from the board: a diagram of the root hair showing vacuole, mitochondria and nucleus (2025), and a labelled diagram with its structure (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbpw-root-hair",
      name: "Structure of the root hair",
      intuition:
        "A root hair is one epidermal cell pushed out into a long thin tube. Thousands of them give the root a huge surface to drink from.",
      definition:
        "The **root** is the main organ of water and mineral absorption. Land plants absorb liquid water from soil; epiphytes like **orchids** absorb water vapour from air with roots having a special tissue, the **velamen**.\n\n" +
        "A root has four regions: root cap and meristematic region, zone of elongation, **root hair zone** (zone of absorption) and maturation zone.\n\n" +
        "**Root hair** is a cytoplasmic extension of an **epiblema** (root epidermal) cell:\n" +
        "- about **1 to 10 mm** long, tube-like;\n" +
        "- colourless, **unbranched**, short-lived (**ephemeral**) and very delicate;\n" +
        "- a large central **vacuole** with a thin film of cytoplasm, a **nucleus** and **mitochondria**;\n" +
        "- a **plasma membrane** that is selectively permeable;\n" +
        "- a thin two-layered **cell wall**, outer layer of **pectin** and inner layer of **cellulose**, freely permeable.",
      table: {
        columns: ["Part", "Feature"],
        rows: [
          { cells: ["Cell wall", "Pectin outside, cellulose inside; freely permeable"], pyqExampleId: "6d90f16f-fb26-4d00-aab0-aeb5f66890fd" },
          { cells: ["Plasma membrane", "Selectively permeable"] },
          { cells: ["Vacuole", "Large, central"], pyqExampleId: "7b62154f-8592-42c1-a430-5fe73b41442f" },
          { cells: ["Site of absorption", "Root hair zone"], pyqExampleId: "82a19754-92d0-491e-9daa-eb802b938ee8" },
        ],
      },
      pyqExampleId: "952c20a8-7e58-4d25-a585-370c29e0c9dc",
      selfCheckExample: {
        prompt: "Which layer of the root hair is freely permeable and which is selectively permeable?",
        steps: ["The pectin-cellulose wall lets water and solutes pass freely.", "The plasma membrane controls what enters the cytoplasm."],
        answer: "Cell wall freely permeable; plasma membrane selectively permeable.",
      },
      practiceSet: [
        { prompt: "Water absorption takes place through ...", answer: "Root hairs" },
        { prompt: "What is the outer layer of the root hair wall made of?", answer: "Pectin" },
        { prompt: "Which tissue helps orchids absorb water vapour?", answer: "Velamen" },
      ],
      traps: [
        {
          title: "A root hair is one cell",
          body: "A root hair is not a multicellular hair; it is an outgrowth of a **single epiblema cell**, with that cell's nucleus and vacuole.",
        },
      ],
    },
  ],
};
