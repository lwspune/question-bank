import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_CE_DRUGS_NOTE: SubtopicNote = {
  subtopicName: "Drugs and their Classification",
  title: "Drugs and Their Classification: Alkaloids",
  oneLineDefinition:
    "Drugs are chemicals of low molecular mass that act on targets in the body; they are classified by pharmacological effect, by drug action, by chemical structure (such as alkaloids) or by molecular target.",
  whyItMatters:
    "1 question, a 2024 MCQ: which of nicotine, atropine and cocaine is an alkaloid (all of them).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcce-classification",
      name: "Ways to classify drugs, and alkaloids",
      intuition:
        "A drug can be filed by what it does (lowers fever), how it does it (blocks histamine), what it is made of (a sulpha compound, an alkaloid) or what it binds to (an enzyme, a receptor).",
      definition:
        "- **Drug:** a low molecular mass chemical that interacts with macromolecular targets and produces a biological response. A **medicine** is a drug used to treat disease (chemotherapy).\n" +
        "- Classified by **pharmacological effect** (analgesics), **drug action** (antihistamines), **chemical structure** (sulphonamides) and **molecular target** (enzymes, receptors).\n" +
        "- **Alkaloids:** basic, nitrogen-containing compounds made by plants, with strong effects on the body: nicotine (tobacco), atropine (belladonna), cocaine (coca), morphine (opium), quinine (cinchona).",
      table: {
        columns: ["Alkaloid", "Plant source"],
        rows: [
          { cells: ["Nicotine", "Tobacco"] },
          { cells: ["Atropine", "Belladonna"] },
          { cells: ["Cocaine", "Coca leaves"] },
          { cells: ["Morphine", "Opium poppy"] },
          { cells: ["Quinine", "Cinchona bark"] },
        ],
      },
      practiceSet: [
        { prompt: "Which alkaloid is used against malaria?", answer: "Quinine" },
        { prompt: "Which element do all alkaloids contain besides C, H?", answer: "Nitrogen" },
        { prompt: "What is the use of chemicals to treat disease called?", answer: "Chemotherapy" },
      ],
      pyqExampleId: "66e2184f-be00-4fb3-927c-545d8c491559",
      traps: [
        {
          title: "Picking just one alkaloid",
          body: "Nicotine, atropine and cocaine are ALL alkaloids, so 'All of these' is the answer.",
        },
        {
          title: "Alkaloids as acids",
          body: "Alkaloids are BASIC (the name means 'alkali-like'), because of their nitrogen.",
        },
      ],
    },
  ],
};
