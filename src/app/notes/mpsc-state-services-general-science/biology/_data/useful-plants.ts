import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_BI_USEFUL_PLANTS_NOTE: SubtopicNote = {
  subtopicName: "Useful and Medicinal Plants",
  title: "Useful and Medicinal Plants",
  oneLineDefinition:
    "Taxol from the yew, isabgol, marijuana, the fish poison rotenone, Kanchan and Apta leaves, and why edible flowers are in demand.",
  whyItMatters:
    "Seven questions in the bank, four of them on medicines and drugs from plants. Learn which plant gives which product.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsbiup-medicinal",
      name: "Medicines and drugs from plants",
      intuition: "Many medicines and narcotics come from one named plant; learn the pairs.",
      definition:
        "- **Taxol**, a cancer drug, comes from the **yew tree**. Willow gives salicylic acid.\n" +
        "- **Isabgol** is the seed husk of ***Plantago ovata***, used for stomach disorders.\n" +
        "- **Marijuana** comes from ***Cannabis sativa***; heroin from the opium poppy.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Source of taxol", "Yew tree"], pyqExampleId: "030000e8-0171-4078-8a78-fc030a243bf0" },
          { cells: ["Isabgol is obtained from", "Plantago ovata"], pyqExampleId: "bc34769d-5b0d-43b8-9631-acb7be12b683" },
          { cells: ["Plant used to make marijuana", "Cannabis sativa"], pyqExampleId: "5012b944-d121-40a6-b045-5db82cd1ecc2" },
        ],
      },
      pyqExampleId: "030000e8-0171-4078-8a78-fc030a243bf0",
      selfCheckExample: {
        prompt: "Quinine, the old malaria drug, comes from which tree?",
        steps: ["It is taken from the bark.", "The tree is native to the Andes."],
        answer: "Cinchona.",
      },
      practiceSet: [{ prompt: "Which tree gives taxol?", answer: "The yew" }],
      traps: [
        {
          title: "Willow is aspirin, yew is taxol",
          body: "Willow bark gave salicylic acid, the root of aspirin. The cancer drug **taxol** comes from the **yew**.",
        },
        {
          title: "Cannabis, not poppy",
          body: "The poppy gives opium and heroin; tobacco gives nicotine. **Marijuana** is from ***Cannabis sativa***.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsbiup-uses",
      name: "Other uses of plants",
      intuition: "Plants give poisons, festival leaves and food; each question asks for one such use.",
      definition:
        "- **Rotenone**, from *Derris elliptica*, was used to **paralyse fish**.\n" +
        "- On Dussehra, **Kanchan** leaves are **larger and smoother** than the small, rough **Apta** leaves.\n" +
        "- Flowers are eaten for their **antioxidants, anthocyanins, vitamins and minerals**; attracting pollinators helps only the plant.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Plant compound used to paralyse fish", "Rotenone from Derris elliptica"], pyqExampleId: "cc05297d-593a-441f-8db3-6fd385b74a06" },
          { cells: ["Kanchan leaves compared with Apta: smaller, rougher", "Neither"], pyqExampleId: "3cd0b70d-cd9b-444a-b278-6e5484605349" },
          { cells: ["Not a reason for eating flowers", "They are attractive and help pollination"], pyqExampleId: "c43fa217-ae4e-4b9c-95dc-49bf7d920f8a" },
        ],
      },
      pyqExampleId: "cc05297d-593a-441f-8db3-6fd385b74a06",
      selfCheckExample: {
        prompt: "Which tree's seeds give the insecticide azadirachtin?",
        steps: ["It is a common Indian tree with bitter leaves.", "Its oil and leaves are used against pests."],
        answer: "Neem.",
      },
      practiceSet: [{ prompt: "What was rotenone used for?", answer: "Paralysing fish" }],
      traps: [
        {
          title: "Apta is the small, rough leaf",
          body: "Both statements describe **Apta**. **Kanchan** leaves are bigger and smooth, so neither statement is true of Kanchan.",
        },
        {
          title: "Pollination is the plant's gain",
          body: "Antioxidants, anthocyanins, vitamins and minerals help the person eating. Pollination does not, so it is the odd one out.",
        },
      ],
    },
  ],
};
