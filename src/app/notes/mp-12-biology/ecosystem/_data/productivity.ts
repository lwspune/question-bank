import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_EC_PRODUCTIVITY_NOTE: SubtopicNote = {
  subtopicName: "Productivity",
  title: "Productivity",
  oneLineDefinition:
    "Productivity is the rate at which biomass is made in an area; gross primary productivity minus the plants' respiration gives net primary productivity, the food left for heterotrophs.",
  whyItMatters:
    "2 questions. The 2024 paper asked a written answer linking productivity, gross primary productivity and net productivity, and the 2026 paper had an MCQ: GPP minus respiration losses is net primary productivity.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpbec-gppnpp",
      name: "Productivity, GPP, NPP and secondary productivity",
      intuition:
        "A shopkeeper's takings for the day are the gross; after paying his own running costs, what is left is the net. Plants are the same: all the food they make is gross, they burn some of it to stay alive, and the rest is the net that animals and microbes can eat.",
      definition:
        "- **Primary production** is the **amount** of biomass or organic matter produced per unit area over a time period by plants during photosynthesis. It is expressed as weight (\\(\\text{g m}^{-2}\\)) or energy (\\(\\text{kcal m}^{-2}\\)).\n" +
        "- **Productivity** is the **rate** of biomass production, expressed as \\(\\text{g m}^{-2}\\,\\text{yr}^{-1}\\) or \\(\\text{kcal m}^{-2}\\,\\text{yr}^{-1}\\). Using a rate lets us compare one ecosystem with another.\n" +
        "- **Gross primary productivity (GPP)** is the rate of production of organic matter during photosynthesis. A good part of it is used up by the plants themselves in **respiration (R)**.\n" +
        "- **Net primary productivity (NPP)** is GPP minus the respiration losses. NPP is the biomass **available for consumption by heterotrophs** (herbivores and decomposers).\n" +
        "- **Secondary productivity** is the rate of formation of new organic matter by the **consumers**.\n" +
        "- Primary productivity depends on the **plant species** living in an area, **environmental factors**, the **availability of nutrients** and the **photosynthetic capacity** of the plants, so it varies between ecosystems.\n" +
        "- The whole biosphere's annual NPP is about **170 billion tons** (dry weight) of organic matter. The oceans cover about 70 per cent of the surface but give only about **55 billion tons** of it.",
      formula: {
        label: "Net primary productivity",
        latex: "\\text{NPP}=\\text{GPP}-R",
        symbols: [
          { symbol: "\\(\\text{GPP}\\)", meaning: "Gross primary productivity, the rate of making organic matter in photosynthesis" },
          { symbol: "\\(R\\)", meaning: "Respiration losses of the plants" },
          { symbol: "\\(\\text{NPP}\\)", meaning: "Net primary productivity, what is left for heterotrophs" },
        ],
      },
      authoredExample: {
        prompt: "A teak forest in Satpura fixes 2,480 g of organic matter per square metre in a year by photosynthesis, and its trees use 1,130 g per square metre of it in respiration. Find the net primary productivity.",
        steps: [
          "Given: GPP = 2,480 g m⁻² yr⁻¹, R = 1,130 g m⁻² yr⁻¹.",
          "Formula: \\(\\text{NPP}=\\text{GPP}-R\\).",
          "Substitution: \\(\\text{NPP}=2480-1130=1350\\).",
          "Answer: NPP = 1,350 g m⁻² yr⁻¹, the biomass left for herbivores and decomposers.",
        ],
        answer: "NPP = 1,350 g per square metre per year",
      },
      selfCheckExample: {
        prompt: "Wheat in a field has an NPP of 925 kcal per square metre per year and loses 375 kcal per square metre per year in respiration. Find its GPP.",
        steps: [
          "Rearrange: \\(\\text{GPP}=\\text{NPP}+R\\).",
          "\\(\\text{GPP}=925+375=1300\\).",
        ],
        answer: "GPP = 1,300 kcal per square metre per year",
      },
      practiceSet: [
        { prompt: "Write the unit of productivity in terms of energy.", answer: "\\(\\text{kcal m}^{-2}\\,\\text{yr}^{-1}\\)" },
        { prompt: "What is the rate of formation of new organic matter by consumers called?", answer: "Secondary productivity" },
        { prompt: "Name two things on which the primary productivity of an area depends.", answer: "Any two: the plant species, environmental factors, availability of nutrients, the plants' photosynthetic capacity" },
      ],
      pyqExampleId: "a5499349-7394-4da8-87c6-3e766cb54a63",
      traps: [
        {
          title: "Rate versus amount",
          body: "Primary production is an amount (g per square metre); productivity is a rate, so its unit carries 'per year'. Mixing the two costs the definition mark.",
        },
        {
          title: "NPP is always smaller than GPP",
          body: "Respiration is subtracted, so NPP is less than GPP. The MCQ option 'secondary productivity' is a different idea: that is made by consumers, not left over by plants.",
        },
      ],
    },
  ],
};
