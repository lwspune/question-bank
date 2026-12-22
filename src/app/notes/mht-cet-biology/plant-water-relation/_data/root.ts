import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_PW_ROOT_NOTE: SubtopicNote = {
  subtopicName: "Water Absorbing Organ",
  title: "Water Absorbing Organ: Root Hairs and Velamen",
  oneLineDefinition:
    "The root as the organ of water uptake, the build of a root hair, and the velamen that lets epiphytic orchids take water vapour from the air.",
  whyItMatters:
    "2 questions, both from 2026 (23 April Shift II and 26 April Shift I). One asked which statement about root hairs is INCORRECT (that they are permanent), the other named the special tissue of orchid roots (velamen). Both are one-line recall.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbpw-root-hair",
      name: "Root hairs and velamen",
      intuition:
        "A root hair is a thin, short-lived straw pushed out of one skin cell of the root. It lives for a short time, soaks up water and is replaced by new ones as the root grows.",
      definition:
        "- The **root** is the main organ that absorbs water and minerals. Land plants take water as **liquid** from the soil.\n" +
        "- **Epiphytes** such as **orchids** take **water vapour** from the air through aerial roots that carry a spongy tissue, the **velamen**.\n" +
        "- A typical root has four regions: root cap, meristematic region, zone of elongation and the maturation zone. Root hairs grow in the **zone of absorption** (root hair zone).\n" +
        "- A **root hair** is a **cytoplasmic extension of an epiblema cell**, about **1 to 10 mm** long, tube-like, **colourless, unbranched, short-lived (ephemeral)** and **very delicate**.\n" +
        "- Inside it a **large central vacuole** is surrounded by a thin film of cytoplasm and the plasma membrane.\n" +
        "- Its cell wall has **two layers**: an outer layer of **pectin** and an inner layer of **cellulose**. The wall is **freely permeable**; the plasma membrane is **selectively permeable**.",
      table: {
        columns: ["Feature of a root hair", "Fact"],
        rows: [
          { cells: ["Origin", "Extension of one epiblema (epidermal) cell"] },
          { cells: ["Length", "About 1 to 10 mm"] },
          { cells: ["Branching and colour", "Unbranched and colourless"] },
          { cells: ["Life span", "Short-lived (ephemeral), keeps being replaced"] },
          { cells: ["Outer wall layer", "Pectin"] },
          { cells: ["Inner wall layer", "Cellulose"] },
          {
            cells: ["Orchid aerial root", "Velamen absorbs water vapour"],
            noteAmber: "23 April 2026 Shift II: velamen, with epiblema, stoma and lenticels as the wrong options.",
            pyqExampleId: "f13c0474-091d-4821-99f7-aec6f851481b",
          },
        ],
      },
      pyqExampleId: "14ccfd9a-f22a-4ff0-8587-5cdacff3da9a",
      selfCheckExample: {
        prompt: "Of the two layers of a root hair's wall, which is outer and which is inner, and which of the wall or the membrane controls what enters?",
        steps: [
          "The outer layer is pectin and the inner layer is cellulose.",
          "The wall lets everything through; the plasma membrane is selectively permeable.",
        ],
        answer: "Pectin outside, cellulose inside; the plasma membrane controls entry.",
      },
      practiceSet: [
        { prompt: "Root hairs develop in which zone of the root?", answer: "The zone of absorption (root hair zone)" },
        { prompt: "About how long is a single root hair?", answer: "1 to 10 mm" },
        { prompt: "What fills most of a root hair cell?", answer: "A large central vacuole" },
        { prompt: "In what form do land plants take water from the soil?", answer: "As liquid water" },
      ],
      traps: [
        {
          title: "Root hairs are not permanent",
          body: "A 'which is INCORRECT' option reads 'they are permanent'. Root hairs are **ephemeral**: delicate, unbranched and short-lived.",
        },
        {
          title: "Velamen, not epiblema",
          body: "Epiblema is the root's outer layer that bears root hairs. The water-vapour absorbing tissue of **orchid aerial roots** is **velamen**.",
        },
      ],
    },
  ],
};
