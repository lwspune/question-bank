import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_EC_PRODUCTIVITY_NOTE: SubtopicNote = {
  subtopicName: "Productivity",
  title: "Productivity",
  oneLineDefinition:
    "Gross primary productivity is the rate at which plants make organic matter; net primary productivity is what remains after their respiration; secondary productivity is the rate at which consumers make new organic matter.",
  whyItMatters:
    "15 questions, 11 of them from board papers: one in 2023, two in 2024, three in 2025 and five in 2026. The board asks for the units of productivity, the relation of GPP and NPP, and why productivity differs between ecosystems.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cbbec-gppnpp",
      name: "Gross and net primary productivity",
      intuition:
        "Plants make food, then spend part of it on their own breathing; only what is left over can feed anyone else.",
      definition:
        "- A constant input of **solar energy** is the basic requirement for any ecosystem to function.\n" +
        "- **Primary production** is the amount of biomass or organic matter produced **per unit area over a time period** by plants during photosynthesis. It is expressed as weight (\\(\\text{g m}^{-2}\\)) or energy (\\(\\text{kcal m}^{-2}\\)).\n" +
        "- The **rate** of biomass production is **productivity**, expressed as \\(\\text{g m}^{-2}\\,\\text{yr}^{-1}\\) or \\(\\text{kcal m}^{-2}\\,\\text{yr}^{-1}\\), so that ecosystems can be compared.\n" +
        "- **Gross primary productivity (GPP)** is the rate of production of organic matter during photosynthesis. A considerable part of GPP is used by plants in **respiration**.\n" +
        "- GPP minus respiration losses (R) is the **net primary productivity (NPP)**. NPP is the **biomass available for consumption by heterotrophs** (herbivores and decomposers).",
      formula: {
        label: "Net primary productivity",
        latex: "\\text{NPP}=\\text{GPP}-R",
        symbols: [
          { symbol: "\\(\\text{GPP}\\)", meaning: "Gross primary productivity: rate of production of organic matter in photosynthesis" },
          { symbol: "\\(R\\)", meaning: "Respiration losses of the plants" },
          { symbol: "\\(\\text{NPP}\\)", meaning: "Net primary productivity: biomass available to herbivores and decomposers" },
        ],
      },
      authoredExample: {
        prompt: "The plants of a grassland fix 2,400 kcal per square metre in a year and use 900 kcal of it in respiration. Find the NPP.",
        steps: [
          "NPP = GPP minus R.",
          "\\(2400-900=1500\\).",
        ],
        answer: "1,500 kcal per square metre per year",
      },
      selfCheckExample: {
        prompt: "A forest's NPP is 1,800 g per square metre per year and its plants respire 1,200 g per square metre per year. What is its GPP?",
        steps: [
          "GPP = NPP + R.",
          "\\(1800+1200=3000\\).",
        ],
        answer: "3,000 g per square metre per year",
      },
      practiceSet: [
        { prompt: "What is productivity?", answer: "The rate of biomass production" },
        { prompt: "Why is NPP always less than GPP?", answer: "Part of GPP is used by plants in respiration" },
      ],
      pyqExampleId: "50693249-af0c-4f20-a888-8023bffe77d8",
      traps: [
        {
          title: "Production is an amount, productivity a rate",
          body: "Primary production is the biomass made; productivity is the rate of making it, so its units carry 'per year'.",
        },
        {
          title: "NPP feeds the heterotrophs",
          body: "The biomass available to herbivores and decomposers is NPP, not GPP and not the standing crop.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbec-variation",
      name: "Why productivity varies; secondary productivity",
      intuition:
        "How much an ecosystem makes depends on what grows there and on the light, water and nutrients it gets.",
      definition:
        "- **Primary productivity** depends on the **plant species** of an area, on a variety of **environmental factors**, on the **availability of nutrients** and on the **photosynthetic capacity** of plants. So it varies between types of ecosystems.\n" +
        "- The **annual NPP of the whole biosphere** is about **170 billion tons** (dry weight) of organic matter. The **oceans**, though they cover about **70 per cent** of the surface, produce only **55 billion tons**; the rest comes from land.\n" +
        "- **Secondary productivity** is the **rate of formation of new organic matter by consumers**. Consumers are therefore the secondary producers.",
      table: {
        columns: ["Area", "Annual net primary productivity"],
        rows: [
          { cells: ["Whole biosphere", "About 170 billion tons (dry weight)"] },
          { cells: ["Oceans, about 70 per cent of the surface", "Only about 55 billion tons"] },
          { cells: ["Land", "The rest, about 115 billion tons"] },
        ],
      },
      selfCheckExample: {
        prompt: "Name the four things NCERT says primary productivity depends on.",
        steps: [
          "It depends on the plant species of the area and on environmental factors.",
          "It also depends on the availability of nutrients and the photosynthetic capacity of the plants.",
        ],
        answer: "Plant species, environmental factors, availability of nutrients and photosynthetic capacity of plants",
      },
      practiceSet: [
        { prompt: "What is secondary productivity?", answer: "The rate of formation of new organic matter by consumers" },
        { prompt: "What share of the biosphere's NPP comes from the oceans?", answer: "About 55 of 170 billion tons, though oceans cover about 70 per cent of the surface" },
      ],
      pyqExampleId: "0fed3b85-be39-4767-ae84-9611e0902c15",
      traps: [
        {
          title: "Big area, low output",
          body: "The oceans cover about 70 per cent of the surface but give only about a third of the biosphere's NPP.",
        },
        {
          title: "Consumers are the secondary producers",
          body: "Secondary productivity belongs to consumers, herbivores and carnivores alike, not to plants.",
        },
      ],
    },
  ],
};
