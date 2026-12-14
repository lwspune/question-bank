import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_BI_RESPIRATION_NOTE: SubtopicNote = {
  subtopicName: "Respiration and Photosynthesis",
  title: "Respiration and Photosynthesis",
  oneLineDefinition:
    "The products of aerobic respiration, oxygen as the electron acceptor, the steps of glycolysis, the Krebs cycle, C4 plants and the light reactions.",
  whyItMatters:
    "Eight questions in the bank, six of them on respiration. Keep respiration's cycles apart from photosynthesis's.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsbire-respiration",
      name: "Respiration",
      intuition: "Respiration (श्वसन) burns glucose with oxygen to release energy, leaving carbon dioxide and water.",
      definition:
        "- Aerobic respiration ends in **\\(\\mathrm{CO_2 + H_2O}\\)**. Oxygen is the **final electron acceptor**.\n" +
        "- Its stages: **glycolysis**, the **citric acid (Krebs) cycle**, the **electron transport chain**. The Calvin cycle belongs to photosynthesis.\n" +
        "- Glycolysis runs forward: glucose to glucose-6-phosphate, fructose-6-phosphate to fructose-1,6-bisphosphate.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["End product of aerobic respiration", "\\(\\mathrm{CO_2 + H_2O}\\)"], pyqExampleId: "ae321b8e-3159-4a48-bee3-0f66d04867b0" },
          { cells: ["Role of oxygen in aerobic respiration", "Electron acceptor"], pyqExampleId: "c6e92af5-248b-4469-8633-db74fefba54c" },
          { cells: ["Not part of respiration", "Calvin cycle"], pyqExampleId: "55646d51-61fb-478c-8114-701ce62a2c12" },
          { cells: ["Not an intermediate step of respiration", "Fructose-1,6-diphosphate to fructose-6-phosphate"], pyqExampleId: "ad2764d2-428b-4c26-9162-8b4720b1f2f5" },
        ],
      },
      pyqExampleId: "c6e92af5-248b-4469-8633-db74fefba54c",
      selfCheckExample: {
        prompt: "Yeast respires without oxygen. What are the end products?",
        steps: ["Without oxygen, glucose is only partly broken down.", "Yeast ferments it."],
        answer: "Ethanol and carbon dioxide.",
      },
      practiceSet: [{ prompt: "What does oxygen form at the end of the electron transport chain?", answer: "Water" }],
      traps: [
        {
          title: "Calvin is photosynthesis",
          body: "Glycolysis, the citric acid cycle and the electron transport chain are respiration. The **Calvin cycle** fixes \\(\\mathrm{CO_2}\\) in photosynthesis.",
        },
        {
          title: "Oxygen takes electrons",
          body: "Oxygen does not give electrons or protons away. It **accepts** electrons at the end of the chain and forms water.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsbire-photosynthesis",
      name: "Photosynthesis",
      intuition: "Light reactions charge the cell's batteries; the Calvin cycle spends them making sugar.",
      definition:
        "- The **light-dependent reactions** split water and **generate NADPH and ATP**.\n" +
        "- **Sugarcane** and maize use the **\\(\\mathrm{C_4}\\)** (Hatch-Slack) pathway; groundnut, sunflower and potato are \\(\\mathrm{C_3}\\).",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Plant with the \\(\\mathrm{C_4}\\) pathway", "Sugarcane"], pyqExampleId: "993b43e0-30e5-41fa-9c03-8d5d15f1a24f" },
          { cells: ["Main function of the light reactions", "To generate NADPH and ATP"], pyqExampleId: "faf257e6-63e3-48d8-b8fe-61ec5c67cbad" },
        ],
      },
      pyqExampleId: "993b43e0-30e5-41fa-9c03-8d5d15f1a24f",
      selfCheckExample: {
        prompt: "Is wheat a \\(\\mathrm{C_3}\\) or a \\(\\mathrm{C_4}\\) plant?",
        steps: ["The common \\(\\mathrm{C_4}\\) crops are tropical grasses like maize and sugarcane.", "Wheat fixes carbon by the ordinary Calvin cycle."],
        answer: "\\(\\mathrm{C_3}\\).",
      },
      practiceSet: [{ prompt: "Which two products of the light reactions feed the Calvin cycle?", answer: "NADPH and ATP" }],
      traps: [
        {
          title: "Generate, not use",
          body: "The light reactions **make** NADPH and ATP. The Calvin cycle is the stage that **uses** them.",
        },
        {
          title: "Groundnut is C₃",
          body: "Sugarcane is the \\(\\mathrm{C_4}\\) plant. Groundnut, sunflower and potato are all \\(\\mathrm{C_3}\\).",
        },
      ],
    },
  ],
};
