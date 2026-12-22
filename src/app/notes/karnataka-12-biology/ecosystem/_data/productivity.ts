import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_EC_PRODUCTIVITY_NOTE: SubtopicNote = {
  subtopicName: "Productivity",
  title: "Productivity",
  oneLineDefinition:
    "Productivity is the rate of making organic matter: plants make it at the gross primary rate, keep the net primary rate after respiration, and consumers add new matter at the secondary rate.",
  whyItMatters:
    "2 questions, both one-mark MCQs in Part A: net primary productivity as GPP minus R in 2024, and the name for new organic matter made by consumers in 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kabec-npp",
      name: "Gross and net primary productivity",
      intuition:
        "A plant earns food by photosynthesis and spends some of it on its own respiration. What it saves is all that the herbivores and decomposers can get.",
      definition:
        "- **Primary production** is the amount of biomass or organic matter made **per unit area over a time period** by plants in photosynthesis, given as weight (\\(\\text{g m}^{-2}\\)) or energy (\\(\\text{kcal m}^{-2}\\)).\n" +
        "- **Productivity** is the **rate** of biomass production, given as \\(\\text{g m}^{-2}\\,\\text{yr}^{-1}\\) or \\(\\text{kcal m}^{-2}\\,\\text{yr}^{-1}\\), so that different ecosystems can be compared.\n" +
        "- **Gross primary productivity (GPP)** is the rate of production of organic matter during photosynthesis. A considerable part of it is used by the plants in **respiration (R)**.\n" +
        "- **Net primary productivity (NPP)** is GPP minus the respiration losses. NPP is the biomass available for consumption to **heterotrophs** (herbivores and decomposers).",
      formula: {
        label: "Net primary productivity",
        latex: "\\text{NPP}=\\text{GPP}-R",
        symbols: [
          { symbol: "\\(\\text{GPP}\\)", meaning: "Rate of production of organic matter by plants in photosynthesis" },
          { symbol: "\\(R\\)", meaning: "Organic matter the plants use up in their own respiration" },
          { symbol: "\\(\\text{NPP}\\)", meaning: "What is left for herbivores and decomposers" },
        ],
      },
      authoredExample: {
        prompt:
          "A paddy field fixes 3,600 kcal per square metre per year in photosynthesis, and the rice plants use 1,450 kcal of it in respiration. Find the net primary productivity.",
        steps: [
          "Given: GPP = 3,600 kcal m⁻² yr⁻¹, R = 1,450 kcal m⁻² yr⁻¹.",
          "Formula: \\(\\text{NPP}=\\text{GPP}-R\\).",
          "Substitution: \\(\\text{NPP}=3600-1450=2150\\).",
        ],
        answer: "NPP = 2,150 kcal per square metre per year",
      },
      selfCheckExample: {
        prompt:
          "The plants of a scrub forest have an NPP of 950 g per square metre per year and lose 650 g per square metre per year in respiration. What is the GPP?",
        steps: [
          "Rearrange the formula: \\(\\text{GPP}=\\text{NPP}+R\\).",
          "\\(\\text{GPP}=950+650=1600\\).",
        ],
        answer: "GPP = 1,600 g per square metre per year",
      },
      practiceSet: [
        {
          prompt: "A sugarcane crop has a GPP of 20 tonnes per hectare per year and an NPP of 12 tonnes per hectare per year. How much does it lose in respiration?",
          answer: "8 tonnes per hectare per year, since R = GPP minus NPP",
        },
        {
          prompt: "Which productivity is the biomass available to herbivores and decomposers?",
          answer: "Net primary productivity (NPP)",
        },
      ],
      pyqExampleId: "86a58715-fc34-47e1-a93b-e518bbd38400",
      traps: [
        {
          title: "Respiration is taken away, not added",
          body: "A hurried student picks GPP + R. Respiration uses up organic matter, so NPP = GPP minus R, and NPP is always smaller than GPP.",
        },
        {
          title: "NPP is a difference, not a ratio",
          body: "An option written as GPP divided by R looks like a formula but is not one. NPP is found by subtraction.",
        },
        {
          title: "Production is an amount, productivity a rate",
          body: "Primary production is the biomass made, in g m⁻². Productivity is the rate of making it, so its unit also carries 'per year'.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabec-secondary",
      name: "Secondary productivity and what controls primary productivity",
      intuition:
        "Plants are the first makers of organic matter. Animals that eat them build their own bodies from it, and that building rate is the second kind of productivity.",
      definition:
        "- **Secondary productivity** is the **rate of formation of new organic matter by consumers**.\n" +
        "- **Primary productivity** depends on the **plant species** living in an area, on a variety of **environmental factors**, on the **availability of nutrients** and on the **photosynthetic capacity** of the plants. So it differs between types of ecosystems.\n" +
        "- The annual NPP of the **whole biosphere** is about **170 billion tons** (dry weight) of organic matter. The **oceans** cover about **70 per cent** of the surface yet give only about **55 billion tons**; the rest comes from land.",
      table: {
        columns: ["Term", "Made by", "What it measures"],
        rows: [
          { cells: ["Gross primary productivity", "Producers (green plants)", "Rate of making organic matter in photosynthesis"] },
          { cells: ["Net primary productivity", "Producers (green plants)", "GPP left after the plants' own respiration"] },
          {
            cells: ["Secondary productivity", "Consumers (herbivores and carnivores)", "Rate of formation of new organic matter by consumers"],
            noteAmber: "Board 2026 (Exam 2) asked for this name in a one-mark MCQ.",
            pyqExampleId: "cc8c7662-5aab-4da1-8bf9-dd416abd185b",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A herd of cattle grazing a meadow puts on new muscle and fat through the year. Which kind of productivity does the rate of this gain measure?",
        steps: [
          "The cattle are consumers, not producers.",
          "The rate at which consumers form new organic matter is secondary productivity.",
        ],
        answer: "Secondary productivity",
      },
      practiceSet: [
        {
          prompt: "Name the four things on which primary productivity depends.",
          answer: "The plant species of the area, environmental factors, availability of nutrients and the photosynthetic capacity of the plants",
        },
        {
          prompt: "About how much is the annual net primary productivity of the whole biosphere?",
          answer: "About 170 billion tons (dry weight) of organic matter",
        },
      ],
      pyqExampleId: "cc8c7662-5aab-4da1-8bf9-dd416abd185b",
      traps: [
        {
          title: "Primary means producers",
          body: "An MCQ on consumers will offer 'primary productivity' or 'gross primary productivity'. Both belong to plants; the consumers' rate is secondary productivity.",
        },
        {
          title: "Decomposition is breakdown, not formation",
          body: "Decomposition breaks organic matter down into carbon dioxide, water and nutrients. It never names the rate of making new organic matter.",
        },
        {
          title: "Large ocean, small share",
          body: "The oceans cover about 70 per cent of the surface but give only about 55 of the biosphere's 170 billion tons of NPP.",
        },
      ],
    },
  ],
};
