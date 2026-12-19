import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_GP_EXTRACTION_NOTE: SubtopicNote = {
  subtopicName: "Extraction of Crude Metal from Concentrated Ore",
  title: "Roasting, Calcination, Smelting and Extracting Copper",
  oneLineDefinition:
    "A concentrated ore is first turned into an oxide (roasting for sulphides in excess air, calcination for carbonates with little or no air), then reduced, usually by carbon (smelting), where a flux turns the gangue into slag.",
  whyItMatters:
    "5 questions: one from 2023 and two each from 2025 and 2026. Short answers ask what slag is (2025), how roasting differs from calcination, and how copper is extracted from copper pyrites (2026). Smelting is an MCQ in both 2023 and 2025.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcgp-roasting",
      name: "Roasting, calcination, smelting and slag",
      intuition:
        "Carbon reduces oxides far more easily than sulphides or carbonates, so the first job is to turn the ore into an oxide. Air is needed to burn off sulphur; heat alone is enough to drive off CO₂ or water.",
      definition:
        "- **Roasting:** sulphide ore heated in **excess air**: \\(2\\text{ZnS} + 3\\text{O}_2 \\rightarrow 2\\text{ZnO} + 2\\text{SO}_2\\).\n" +
        "- **Calcination:** carbonate or hydrated ore heated in **limited or no air**: \\(\\text{ZnCO}_3 \\rightarrow \\text{ZnO} + \\text{CO}_2\\).\n" +
        "- **Smelting:** the oxide reduced by **carbon (coke)** or CO at high temperature, with a flux: \\(\\text{ZnO} + \\text{C} \\rightarrow \\text{Zn} + \\text{CO}\\).\n" +
        "- **Flux + gangue → slag:** a light, fusible melt that floats on the metal and is run off. Iron: \\(\\text{CaO} + \\text{SiO}_2 \\rightarrow \\text{CaSiO}_3\\). Copper: \\(\\text{FeO} + \\text{SiO}_2 \\rightarrow \\text{FeSiO}_3\\).",
      table: {
        columns: ["Step", "Ore type", "Air", "Removes"],
        rows: [
          { cells: ["Roasting", "Sulphide", "Excess", "Sulphur as SO₂"] },
          { cells: ["Calcination", "Carbonate, hydrated oxide", "Little or none", "CO₂, water"] },
          { cells: ["Smelting", "Oxide", "With coke", "Oxygen (reduction)"] },
        ],
      },
      practiceSet: [
        { prompt: "Which process is used for zinc blende before reduction?", answer: "Roasting" },
        { prompt: "What does calcination of limestone give?", answer: "CaO and CO₂" },
        { prompt: "Which flux removes silica in the extraction of iron?", answer: "Limestone (CaO)" },
      ],
      pyqExampleId: "251a8e5c-6e34-4626-87a3-cbc603f9b1c8",
      traps: [
        {
          title: "Calcination for sulphide ores",
          body: "Sulphides are ROASTED in excess air. Calcination, with little or no air, is for carbonates and hydrated oxides.",
        },
        {
          title: "Smelting with aluminium",
          body: "Smelting uses CARBON (coke). Reduction by aluminium is the thermite process.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhcgp-copper",
      name: "Copper from copper pyrites",
      intuition:
        "The iron in copper pyrites is the problem. Each step gets rid of more iron as slag, until only copper sulphide is left, which then reduces itself in air.",
      definition:
        "- **Concentration:** froth flotation (pine oil).\n" +
        "- **Roasting:** \\(2\\text{CuFeS}_2 + \\text{O}_2 \\rightarrow \\text{Cu}_2\\text{S} + 2\\text{FeS} + \\text{SO}_2\\); \\(2\\text{FeS} + 3\\text{O}_2 \\rightarrow 2\\text{FeO} + 2\\text{SO}_2\\).\n" +
        "- **Smelting** with silica: \\(\\text{FeO} + \\text{SiO}_2 \\rightarrow \\text{FeSiO}_3\\) (slag); left behind is **copper matte** (Cu₂S with a little FeS).\n" +
        "- **Bessemerisation:** air through the matte: \\(2\\text{Cu}_2\\text{S} + 3\\text{O}_2 \\rightarrow 2\\text{Cu}_2\\text{O} + 2\\text{SO}_2\\), then \\(2\\text{Cu}_2\\text{O} + \\text{Cu}_2\\text{S} \\rightarrow 6\\text{Cu} + \\text{SO}_2\\) (self-reduction). The product, with blisters of escaping SO₂, is **blister copper**.\n" +
        "- **Refining:** electrolytically, impure copper as anode, pure copper as cathode, CuSO₄ solution.",
      table: {
        columns: ["Stage", "Product"],
        rows: [
          { cells: ["Froth flotation", "Concentrated ore"] },
          { cells: ["Roasting", "Cu₂S + FeO"] },
          { cells: ["Smelting", "Copper matte (Cu₂S + FeS)"] },
          { cells: ["Bessemerisation", "Blister copper"] },
          { cells: ["Electrolytic refining", "Pure copper"] },
        ],
      },
      practiceSet: [
        { prompt: "What is copper matte?", answer: "A mixture of Cu₂S with a little FeS" },
        { prompt: "Why is blister copper so called?", answer: "Escaping SO₂ leaves blisters on its surface" },
        { prompt: "What is the electrolyte in the refining of copper?", answer: "Acidified copper sulphate solution" },
      ],
      pyqExampleId: "279840bb-019f-44d0-bdef-1266474e3bb2",
      traps: [
        {
          title: "Coke reducing Cu₂S",
          body: "Copper is set free by SELF-REDUCTION: Cu₂O reacts with the remaining Cu₂S. No carbon is needed at that step.",
        },
      ],
    },
  ],
};
