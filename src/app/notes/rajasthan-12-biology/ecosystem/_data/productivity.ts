import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_EC_PRODUCTIVITY_NOTE: SubtopicNote = {
  subtopicName: "Productivity",
  title: "Productivity",
  oneLineDefinition:
    "Productivity is the rate of biomass production; plants make it at the gross rate, spend part on respiration, and the net part is left for herbivores and decomposers.",
  whyItMatters:
    "1 question, a 2023 fill in the blank: the rate of biomass production is called productivity. A one-mark blank wants the exact word, so also know GPP, NPP, secondary productivity and the units.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjbec-npp",
      name: "Primary production, productivity, GPP and NPP",
      intuition:
        "Think of a salary. What plants earn by photosynthesis is the gross amount; what they spend on their own respiration is the expense; what is saved is the net amount that every animal and microbe in the ecosystem lives on.",
      definition:
        "- Every ecosystem needs a **steady supply of solar energy** to keep working.\n" +
        "- **Primary production** is the **amount** of biomass (organic matter) plants make by photosynthesis in a unit area over a period. It is given as weight (\\(\\text{g m}^{-2}\\)) or as energy (\\(\\text{kcal m}^{-2}\\)).\n" +
        "- **Productivity** is the **rate** of biomass production, given in \\(\\text{g m}^{-2}\\,\\text{yr}^{-1}\\) or \\(\\text{kcal m}^{-2}\\,\\text{yr}^{-1}\\), so that two ecosystems can be compared.\n" +
        "- **Gross primary productivity (GPP)**: the rate at which organic matter is made in photosynthesis. Plants use a large part of it in **respiration (R)**.\n" +
        "- **Net primary productivity (NPP)** = GPP minus R. It is the biomass **available to heterotrophs**, that is herbivores and decomposers.\n" +
        "- **Secondary productivity**: the rate at which **consumers** form new organic matter.\n" +
        "- Primary productivity depends on the **plant species** of the area, **environmental factors**, **nutrients** available and the plants' **photosynthetic capacity**, so it differs from one ecosystem to another. The biosphere makes about **170 billion tons** (dry weight) of NPP a year; the oceans, though they cover about **70 per cent** of the surface, give only about **55 billion tons**.",
      formula: {
        label: "Net primary productivity",
        latex: "\\text{NPP}=\\text{GPP}-R",
        symbols: [
          { symbol: "\\(\\text{GPP}\\)", meaning: "Gross primary productivity, the rate of making organic matter in photosynthesis" },
          { symbol: "\\(R\\)", meaning: "What the plants lose in respiration" },
          { symbol: "\\(\\text{NPP}\\)", meaning: "Net primary productivity, the biomass left for herbivores and decomposers" },
        ],
      },
      authoredExample: {
        prompt: "The crop in a rice field fixes 3,600 kcal per square metre in a year by photosynthesis and uses 1,450 kcal per square metre of it in respiration. Find the net primary productivity.",
        steps: [
          "Given: GPP = 3,600 kcal m⁻² yr⁻¹, R = 1,450 kcal m⁻² yr⁻¹.",
          "Formula: \\(\\text{NPP}=\\text{GPP}-R\\).",
          "Substitution: \\(\\text{NPP}=3600-1450=2150\\).",
        ],
        answer: "NPP = 2,150 kcal per square metre per year",
      },
      selfCheckExample: {
        prompt: "The plants of a lake have an NPP of 640 g per square metre per year, and they lose 410 g per square metre per year in respiration. What is the GPP?",
        steps: [
          "Rearrange the formula: GPP = NPP + R.",
          "\\(640+410=1050\\).",
        ],
        answer: "GPP = 1,050 g per square metre per year",
      },
      practiceSet: [
        { prompt: "Write the unit of productivity in terms of weight.", answer: "\\(\\text{g m}^{-2}\\,\\text{yr}^{-1}\\)" },
        { prompt: "Who uses the net primary productivity of an ecosystem?", answer: "Heterotrophs: herbivores and decomposers" },
        { prompt: "What is the rate of formation of new organic matter by consumers called?", answer: "Secondary productivity" },
      ],
      pyqExampleId: "1c2608af-50bc-4b6d-9381-9b032c5cc98f",
      traps: [
        {
          title: "Production is an amount, productivity a rate",
          body: "Primary production is the biomass made; productivity is how fast it is made. That is why the unit of productivity has 'per year' in it.",
        },
        {
          title: "Subtract respiration, do not add it",
          body: "NPP is GPP minus respiration, so NPP is always smaller than GPP. To find GPP from NPP, add the respiration back.",
        },
        {
          title: "The oceans are big but less productive",
          body: "Oceans cover about 70 per cent of the earth's surface yet give only about 55 of the 170 billion tons of yearly NPP; most of it comes from land.",
        },
      ],
    },
  ],
};
