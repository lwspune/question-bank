import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_OE_OZONE_NOTE: SubtopicNote = {
  subtopicName: "Ozone Layer Depletion",
  title: "Ozone Layer Depletion",
  oneLineDefinition:
    "Ozone, O₃, high up in the atmosphere shields the earth from the Sun's ultraviolet radiation; it formed from oxygen under UV light, and chemicals called CFCs have been thinning it since the 1980s.",
  whyItMatters:
    "3 questions. Question 15 of 2025 asked how ozone forms at higher levels of the atmosphere, with equations, and its OR asked the chemical behind ozone depletion and the step taken to stop it. A one-mark item of 2026 asked why the ozone layer is necessary.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtsoe-uv-shield",
      name: "How ozone forms and why the layer matters",
      intuition:
        "Ozone is a strange gas: breathe it near the ground and it is a poison, but far above us it is a sunshade. It is made up there by the very UV light it blocks. UV splits oxygen molecules into single atoms, and each atom joins an oxygen molecule to give ozone.",
      definition:
        "- **Ozone (O₃)** is a molecule of three oxygen atoms. Ordinary oxygen, O₂, is needed by all aerobic life, but ozone is a deadly poison.\n" +
        "- At the higher levels of the atmosphere, ozone **shields the surface of the earth from ultraviolet (UV) radiation** of the Sun.\n" +
        "- UV radiation is highly damaging to organisms; it is known to cause **skin cancer** in human beings.\n" +
        "- **Formation:** high-energy UV radiation splits some oxygen molecules into free oxygen atoms; each atom then combines with an oxygen molecule to form ozone.",
      formula: {
        label: "Formation of ozone in the upper atmosphere",
        latex: "\\text{O}_2 \\xrightarrow{\\text{UV}} \\text{O} + \\text{O}; \\qquad \\text{O} + \\text{O}_2 \\rightarrow \\text{O}_3",
      },
      authoredExample: {
        prompt: "Ozone is called a deadly poison, yet the ozone layer is called useful. Explain in two points.",
        steps: [
          "Near the ground, ozone is poisonous to living things; we need ordinary oxygen, O₂, to breathe.",
          "High in the atmosphere, the ozone layer stops most of the Sun's UV radiation, which would otherwise harm organisms and cause skin cancer in humans.",
        ],
        answer: "Ozone is poisonous to breathe, but high up it shields the earth from harmful UV radiation",
      },
      selfCheckExample: {
        prompt: "How many oxygen atoms does one ozone molecule have, and how many does one molecule of ordinary oxygen have?",
        steps: [
          "Ozone is O₃: three atoms.",
          "Ordinary oxygen is O₂: two atoms.",
        ],
        answer: "Ozone has three oxygen atoms; ordinary oxygen has two",
      },
      practiceSet: [
        { prompt: "Name the radiation of the Sun that the ozone layer shields us from.", answer: "Ultraviolet (UV) radiation" },
        { prompt: "Name one disease of human beings caused by UV radiation.", answer: "Skin cancer" },
        { prompt: "What does high-energy UV radiation do to some oxygen molecules in the upper atmosphere?", answer: "It splits them into free oxygen atoms" },
      ],
      pyqExampleId: "258246f1-e55d-4695-8df9-7ffb0065fc06",
      traps: [
        {
          title: "Writing O + O → O₃",
          body: "Two oxygen atoms cannot make O₃. A free oxygen atom joins an oxygen MOLECULE: O + O₂ → O₃.",
        },
        {
          title: "No UV over the first arrow",
          body: "The splitting of O₂ happens because of UV radiation. Write UV over the arrow; without it the equation explains nothing.",
        },
        {
          title: "Saying ozone gives us oxygen to breathe",
          body: "The layer matters because it absorbs UV radiation, not because of breathing. Ozone itself is poisonous.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtsoe-cfc-step",
      name: "CFCs and the 1987 agreement",
      intuition:
        "In the 1980s the ozone in the atmosphere started to fall sharply. The cause was traced to man-made chemicals used in refrigerators and fire extinguishers. Once the cause was known, countries agreed to cut the chemical, so this is a problem with a known answer.",
      definition:
        "- The amount of ozone began to drop sharply in the **1980s**.\n" +
        "- The fall is linked to synthetic chemicals, **chlorofluorocarbons (CFCs)**, used as refrigerants and in fire extinguishers.\n" +
        "- In **1987** the **United Nations Environment Programme (UNEP)** got an agreement to freeze CFC production at **1986 levels**.\n" +
        "- It is now compulsory for all makers to produce CFC-free refrigerators throughout the world.",
      table: {
        columns: ["Question", "Answer to learn"],
        rows: [
          { cells: ["Main cause of ozone depletion", "Chlorofluorocarbons (CFCs)"] },
          { cells: ["Where CFCs were used", "As refrigerants and in fire extinguishers"] },
          { cells: ["When the drop began", "The 1980s"] },
          { cells: ["Step taken, and by whom", "1987: UNEP agreement to freeze CFC production at 1986 levels"] },
          { cells: ["What makers must do now", "Make CFC-free refrigerators"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the full form of UNEP?", answer: "United Nations Environment Programme" },
        { prompt: "Give two uses of CFCs.", answer: "As refrigerants and in fire extinguishers" },
        { prompt: "In which decade did the ozone in the atmosphere start to fall sharply?", answer: "The 1980s" },
      ],
      pyqExampleId: "5030b4de-0d09-4116-b38a-2831672c444f",
      traps: [
        {
          title: "Mixing up the two years",
          body: "The agreement was made in 1987; it froze production at the 1986 level. Writing either year in the other's place loses the mark.",
        },
        {
          title: "Naming a common gas as the cause",
          body: "The fall in ozone is linked to synthetic chemicals made by people, the chlorofluorocarbons (CFCs). Write CFCs, not carbon dioxide or smoke.",
        },
      ],
    },
  ],
};
