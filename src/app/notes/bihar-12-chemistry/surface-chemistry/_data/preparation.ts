import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_SC_PREPARATION_NOTE: SubtopicNote = {
  subtopicName: "Preparation of Colloids",
  title: "Preparing Colloids: Peptization and Other Methods",
  oneLineDefinition:
    "Peptization turns a fresh precipitate into a sol by shaking it with the medium and a little electrolyte; other methods are chemical (double decomposition, hydrolysis) and electrical (Bredig's arc for metal sols).",
  whyItMatters:
    "1 question, a 2023 short answer: what peptization is. Give the definition, the example of ferric hydroxide with ferric chloride, and why it works.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcsc-peptization",
      name: "Peptization and other methods",
      intuition:
        "A fresh precipitate is a heap of tiny particles stuck together. A little electrolyte gives every particle the same charge, so they push one another apart and break up into colloidal size.",
      definition:
        "- **Peptization:** a freshly prepared precipitate shaken with the dispersion medium and a small amount of electrolyte (the **peptizing agent**) becomes a sol.\n" +
        "- Example: fresh Fe(OH)₃ with a little FeCl₃ gives a reddish-brown Fe(OH)₃ sol: the particles adsorb Fe³⁺, become positive and repel each other.\n" +
        "- **Chemical methods:** double decomposition (As₂S₃ sol from As₂O₃ + H₂S); hydrolysis (FeCl₃ in boiling water gives Fe(OH)₃ sol); oxidation, reduction.\n" +
        "- **Bredig's arc method:** an electric arc between metal electrodes under water gives sols of gold, silver, platinum.",
      table: {
        columns: ["Method", "Example"],
        rows: [
          { cells: ["Peptization", "Fe(OH)₃ precipitate + a little FeCl₃"] },
          { cells: ["Hydrolysis", "FeCl₃ added to boiling water"] },
          { cells: ["Double decomposition", "As₂O₃ + H₂S gives As₂S₃ sol"] },
          { cells: ["Bredig's arc", "Gold or platinum sol"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the electrolyte used in peptization called?", answer: "The peptizing agent" },
        { prompt: "Which method gives a sol of gold or platinum?", answer: "Bredig's arc method" },
        { prompt: "How is Fe(OH)₃ sol made by hydrolysis?", answer: "By adding FeCl₃ solution to boiling water" },
      ],
      pyqExampleId: "33026ce9-abfa-4343-a395-2af75411a358",
      traps: [
        {
          title: "Peptization as coagulation",
          body: "Peptization MAKES a sol from a precipitate. Coagulation is the reverse: it turns a sol into a precipitate.",
        },
      ],
    },
  ],
};
