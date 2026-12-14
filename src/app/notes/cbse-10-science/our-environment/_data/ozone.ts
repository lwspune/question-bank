import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_OE_OZONE_NOTE: SubtopicNote = {
  subtopicName: "Ozone Layer Depletion",
  title: "The Ozone Layer and its Depletion",
  oneLineDefinition:
    "Ozone, O₃, is a deadly poison at ground level, but high in the atmosphere it forms when UV radiation splits oxygen and it shields the earth from the sun's harmful UV rays; CFCs used in refrigerants and fire extinguishers began destroying it in the 1980s, and UNEP agreed in 1987 to freeze their production.",
  whyItMatters:
    "22 questions, twenty of them from the board papers. The ozone layer was asked every year from 2022 to 2026: how ozone forms, what it does, why its depletion is a concern, and the 1987 agreement. Several one-mark items turn on the word 'infrared' slipped in for 'ultraviolet'.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctsoe-ozone",
      name: "Ozone: how it forms and what it does",
      intuition:
        "The same UV that would burn our skin is spent making the shield. UV splits oxygen molecules into atoms, the atoms join other oxygen molecules to make ozone, and that ozone then soaks up further UV before it reaches the ground.",
      definition:
        "- **Ozone** is a molecule of **three oxygen atoms**, \\(\\mathrm{O_3}\\). Ordinary oxygen is \\(\\mathrm{O_2}\\).\n" +
        "- At ground level ozone is a **deadly poison**.\n" +
        "- At the **higher levels** of the atmosphere it is formed by **UV radiation acting on oxygen**: the high energy of UV splits some \\(\\mathrm{O_2}\\) into free oxygen atoms, which combine with \\(\\mathrm{O_2}\\) to form \\(\\mathrm{O_3}\\).\n" +
        "- There it performs an **essential function**: it **shields the earth's surface from ultraviolet (UV) radiation** from the sun.\n" +
        "- UV radiation is highly damaging to organisms: in humans it causes **skin cancer**, and it harms plants and animals.\n" +
        "- So ozone affects every ecosystem: the ozone layer protects the life in all of them.",
      formula: {
        label: "Formation of ozone",
        latex: "\\mathrm{O_2 \\xrightarrow{\\text{UV}} O + O}, \\qquad \\mathrm{O + O_2 \\rightarrow O_3}",
      },
      authoredExample: {
        prompt: "A gas found high in the atmosphere is poisonous yet essential to life on earth. Name it and explain both halves of the statement.",
        steps: [
          "The gas is ozone, \\(\\mathrm{O_3}\\).",
          "It is a deadly poison if breathed at ground level.",
          "In the upper atmosphere it absorbs the sun's UV radiation, which would otherwise cause skin cancer and harm living things.",
        ],
        answer: "Ozone; poisonous to breathe, but it shields the earth from UV radiation",
      },
      selfCheckExample: {
        prompt: "Which radiation from the sun does the ozone layer absorb, and what does that radiation do to it first?",
        steps: [
          "The ozone layer absorbs ultraviolet radiation.",
          "UV first splits oxygen molecules into atoms, which form the ozone.",
        ],
        answer: "Ultraviolet; UV also makes the ozone by splitting O₂",
      },
      practiceSet: [
        { prompt: "How is ozone formed in the upper atmosphere?", answer: "UV radiation splits O₂ into oxygen atoms, which combine with O₂ to form O₃" },
        { prompt: "What essential function does the ozone layer perform?", answer: "It shields the earth's surface from the sun's UV radiation" },
        { prompt: "Name one disease UV radiation causes in humans.", answer: "Skin cancer" },
        { prompt: "How many atoms are there in a molecule of ozone?", answer: "Three oxygen atoms" },
      ],
      pyqExampleId: "9738fb43-9ceb-4e34-8531-7fe9638e41af",
      traps: [
        {
          title: "Infrared for ultraviolet",
          body: "Ozone shields the earth from ultraviolet radiation, not infrared. A statement saying infrared is the false one (board 2024 and 2026).",
        },
        {
          title: "Its useful work done at ground level",
          body: "Ozone's essential function is at the higher levels of the atmosphere; at ground level it is a poison (board 2024).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctsoe-ozone-depletion",
      name: "Depletion of the ozone layer",
      intuition:
        "A few long-lasting man-made gases drift up and destroy ozone faster than UV can make it, thinning the shield. The cure was to stop making those gases.",
      definition:
        "- The amount of ozone in the atmosphere began to **drop sharply in the 1980s**.\n" +
        "- The cause is synthetic chemicals, the **chlorofluorocarbons (CFCs)**, used as **refrigerants** and in **fire extinguishers** (and in aerosol sprays).\n" +
        "- Damage to the ozone layer is a **cause for concern** because more UV radiation then reaches the earth, causing skin cancer and harming plants and animals.\n" +
        "- In **1987** the **United Nations Environment Programme (UNEP)** forged an agreement to **freeze CFC production at 1986 levels**.\n" +
        "- It is now mandatory for manufacturing companies worldwide to make **CFC-free** refrigerators.",
      table: {
        columns: ["Fact", "Detail"],
        rows: [
          { cells: ["Sharp drop began", "1980s"] },
          { cells: ["Main cause", "CFCs (refrigerants, fire extinguishers)"] },
          { cells: ["Agreement", "UNEP, 1987: freeze CFC production at 1986 levels"] },
          { cells: ["Step taken", "CFC-free refrigerators made compulsory"] },
        ],
      },
      practiceSet: [
        { prompt: "Which chemicals are mainly responsible for depleting the ozone layer?", answer: "Chlorofluorocarbons (CFCs)" },
        { prompt: "Why is damage to the ozone layer a cause for concern?", answer: "More UV radiation reaches the earth, causing skin cancer and harming living things" },
        { prompt: "What agreement did UNEP forge in 1987?", answer: "To freeze CFC production at 1986 levels" },
        { prompt: "Give two uses of CFCs.", answer: "Refrigerants, fire extinguishers" },
      ],
      pyqExampleId: "45223099-f135-4a6e-9e98-88232e60a187",
      traps: [
        {
          title: "Ozone used as a refrigerant",
          body: "CFCs, not ozone, are the refrigerants and fire-extinguisher chemicals; they are what destroy the ozone (board 2025 MCQ).",
        },
        {
          title: "A true reason that does not explain",
          body: "Ozone formation from UV and oxygen does not explain why ozone fell in the 1980s, and the fall does not explain how it forms (board 2025 and 2026 assertion-reason items).",
        },
      ],
    },
  ],
};
