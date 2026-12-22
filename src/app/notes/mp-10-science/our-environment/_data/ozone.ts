import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_OE_OZONE_NOTE: SubtopicNote = {
  subtopicName: "Ozone Layer Depletion",
  title: "Ozone, the Ozone Layer and Its Depletion",
  oneLineDefinition:
    "Ozone (O₃) is a poison near the ground, but high in the atmosphere it shields living beings from the Sun's ultraviolet rays; man-made CFCs break it down.",
  whyItMatters:
    "3 questions, one a year from 2024 to 2026. The 2024 paper set a true or false: CFCs are used in fire extinguishers (true). The 2025 paper asked what ozone is and how it affects an ecosystem. The 2026 paper asked for two main causes of ozone layer depletion.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtsoe-ozone-layer",
      name: "Ozone and how the ozone layer protects life",
      intuition:
        "Ozone is like a strong medicine: harmful if you swallow it, life-saving in the right place. Breathed in near the ground it poisons. Spread as a thin layer far overhead, it acts like a sunscreen for the whole Earth.",
      definition:
        "- **Ozone** \\(\\mathrm{(O_3)}\\) is a molecule made of **three oxygen atoms**. Ordinary oxygen \\(\\mathrm{(O_2)}\\), which aerobic life needs, has two.\n" +
        "- Near the ground ozone is a **deadly poison**.\n" +
        "- At the **higher levels of the atmosphere** ozone forms a layer that **shields the Earth's surface from the Sun's ultraviolet (UV) radiation**.\n" +
        "- UV radiation is highly damaging to organisms; it is known to cause **skin cancer** in human beings.\n" +
        "- **How it forms:** high-energy UV radiation splits some \\(\\mathrm{O_2}\\) molecules into free oxygen atoms, and each atom joins an \\(\\mathrm{O_2}\\) molecule to give \\(\\mathrm{O_3}\\).\n" +
        "- **Effect on an ecosystem:** by stopping UV rays the ozone layer protects the producers, consumers and decomposers of every ecosystem.",
      formula: {
        label: "Formation of ozone in the upper atmosphere",
        latex: "\\mathrm{O_2} \\xrightarrow{\\text{UV}} \\mathrm{O + O} \\qquad \\mathrm{O + O_2} \\rightarrow \\mathrm{O_3}",
      },
      authoredExample: {
        prompt: "A student says, \"Ozone is harmful, so we should get rid of all of it.\" Is the student right? Explain in three points.",
        steps: [
          "Near the ground ozone is a poison, so there the student has a point.",
          "High in the atmosphere, ozone stops the Sun's harmful UV radiation from reaching the surface.",
          "Without that layer, more UV would reach us and cause harm such as skin cancer, so the upper ozone must be kept.",
        ],
        answer: "No. Ozone harms near the ground but protects all life from UV rays high in the atmosphere",
      },
      selfCheckExample: {
        prompt: "How many oxygen atoms are in one ozone molecule, and what does a free oxygen atom join to make ozone?",
        steps: [
          "Ozone is \\(\\mathrm{O_3}\\): three oxygen atoms.",
          "The last step is \\(\\mathrm{O + O_2 \\rightarrow O_3}\\), so the free atom joins an oxygen molecule.",
        ],
        answer: "Three atoms; a free O atom joins an \\(\\mathrm{O_2}\\) molecule",
      },
      practiceSet: [
        { prompt: "Which radiation from the Sun does the ozone layer shield us from?", answer: "Ultraviolet (UV) radiation" },
        { prompt: "Name a disease in humans that UV radiation is known to cause.", answer: "Skin cancer" },
        { prompt: "What splits oxygen molecules into free atoms in the upper atmosphere?", answer: "High-energy UV radiation from the Sun" },
      ],
      pyqExampleId: "2f71a0eb-14f8-458f-bf51-32a4892cfcfa",
      traps: [
        {
          title: "Ozone as good everywhere",
          body: "Ozone helps only high in the atmosphere. At ground level it is a poison, and a full answer says both.",
        },
        {
          title: "Infrared in place of ultraviolet",
          body: "Write ultraviolet (UV). Infrared is the heat we feel from sunlight, and the ozone layer is not what blocks it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtsoe-cfc",
      name: "Depletion of the ozone layer by CFCs",
      intuition:
        "A gas leaking from an old fridge in a kitchen seems harmless. But it drifts up for years until it reaches the ozone layer, and there it breaks ozone apart, thinning the shield we all live under.",
      definition:
        "- The amount of ozone in the atmosphere began to **drop sharply in the 1980s**.\n" +
        "- The drop is linked to **synthetic chemicals** called **chlorofluorocarbons (CFCs)**.\n" +
        "- CFCs are used as **refrigerants** (in refrigerators and air conditioners) and in **fire extinguishers**.\n" +
        "- Released CFCs rise to the upper atmosphere and break down ozone, so more UV radiation can reach the Earth.\n" +
        "- In **1987** the **United Nations Environment Programme (UNEP)** got countries to agree to **freeze CFC production at 1986 levels**. Now all companies must make **CFC-free refrigerators**.",
      table: {
        columns: ["Point", "What to write"],
        rows: [
          { cells: ["Chemicals that deplete ozone", "Chlorofluorocarbons (CFCs), which are man-made"] },
          { cells: ["First cause", "CFCs used as refrigerants in refrigerators and air conditioners leak out"] },
          {
            cells: ["Second cause", "CFCs from fire extinguishers are released into the air"],
            noteAmber: "Board 2024 asked whether CFCs are used in fire extinguishers: true.",
          },
          { cells: ["How they cause harm", "They rise to the upper atmosphere and break down ozone molecules"] },
          { cells: ["When ozone began to fall sharply", "In the 1980s"] },
          { cells: ["Step taken in 1987", "UNEP agreement to freeze CFC production at 1986 levels"] },
          { cells: ["Rule for makers today", "Refrigerators must be CFC-free"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the full form of CFC?", answer: "Chlorofluorocarbon" },
        { prompt: "Which body forged the 1987 agreement on CFC production?", answer: "The United Nations Environment Programme (UNEP)" },
        { prompt: "What did the 1987 agreement do to CFC production?", answer: "Froze it at 1986 levels" },
      ],
      pyqExampleId: "c5e80e5f-5ea1-4151-958d-d393c7c3eb6f",
      traps: [
        {
          title: "CFCs only in fridges",
          body: "CFCs are used as refrigerants and also in fire extinguishers. A true or false on fire extinguishers is true.",
        },
        {
          title: "Calling the 1987 agreement a total ban",
          body: "The 1987 UNEP agreement froze CFC production at the 1986 level. It did not stop all production at once.",
        },
      ],
    },
  ],
};
