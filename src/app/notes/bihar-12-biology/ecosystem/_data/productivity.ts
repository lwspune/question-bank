import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_EC_PRODUCTIVITY_NOTE: SubtopicNote = {
  subtopicName: "Productivity",
  title: "Productivity",
  oneLineDefinition:
    "Productivity is the rate of making biomass: plants give gross primary productivity, what is left after their respiration is net primary productivity, and consumers give secondary productivity.",
  whyItMatters:
    "2 questions, both from Bihar Board papers: a 2024 short answer asking what primary and secondary productivity are, and a 2025 MCQ asking which way of growing plants traps the most solar energy.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhbec-gppnpp",
      name: "Primary and secondary productivity",
      intuition:
        "A plant is like a worker who earns a wage and spends part of it on rent. The full wage is gross primary productivity, the rent is respiration, and what is left in the pocket is net primary productivity, the only part animals and decomposers can use.",
      definition:
        "- **Primary production** is the amount of biomass or organic matter made **per unit area over a time period** by plants in photosynthesis, given as weight (\\(\\text{g m}^{-2}\\)) or energy (\\(\\text{kcal m}^{-2}\\)).\n" +
        "- **Productivity** is the **rate** of biomass production, given as \\(\\text{g m}^{-2}\\,\\text{yr}^{-1}\\) or \\(\\text{kcal m}^{-2}\\,\\text{yr}^{-1}\\) so that two ecosystems can be compared.\n" +
        "- **Gross primary productivity (GPP)** is the rate of making organic matter in photosynthesis. Plants use a large part of it in **respiration (R)**.\n" +
        "- **Net primary productivity (NPP)** is GPP minus R. It is the biomass left for **heterotrophs** (herbivores and decomposers).\n" +
        "- **Secondary productivity** is the **rate of formation of new organic matter by consumers**.\n" +
        "- Primary productivity depends on the plant species of the area, environmental factors, the availability of nutrients and the photosynthetic capacity of the plants, so it differs from one ecosystem to another.",
      formula: {
        label: "Net primary productivity",
        latex: "\\text{NPP}=\\text{GPP}-R",
        symbols: [
          { symbol: "\\(\\text{GPP}\\)", meaning: "Gross primary productivity, the rate of making organic matter in photosynthesis" },
          { symbol: "\\(R\\)", meaning: "Respiration losses of the plants" },
          { symbol: "\\(\\text{NPP}\\)", meaning: "Net primary productivity, the biomass left for herbivores and decomposers" },
        ],
      },
      authoredExample: {
        prompt: "A sugarcane field fixes 2,750 kcal per square metre in a year, and the cane plants spend 1,180 kcal per square metre of it on respiration. Find the net primary productivity.",
        steps: [
          "Given: \\(\\text{GPP} = 2750\\ \\text{kcal m}^{-2}\\,\\text{yr}^{-1}\\), \\(R = 1180\\ \\text{kcal m}^{-2}\\,\\text{yr}^{-1}\\).",
          "Formula: \\(\\text{NPP}=\\text{GPP}-R\\).",
          "Substitution: \\(\\text{NPP} = 2750 - 1180 = 1570\\).",
        ],
        answer: "NPP = 1,570 kcal per square metre per year",
      },
      selfCheckExample: {
        prompt: "The water plants of a lake have a net primary productivity of 860 g per square metre per year and lose 540 g per square metre per year in respiration. What is their gross primary productivity?",
        steps: [
          "Rearrange the formula: GPP = NPP + R.",
          "\\(860 + 540 = 1400\\).",
        ],
        answer: "GPP = 1,400 g per square metre per year",
      },
      practiceSet: [
        { prompt: "Write the unit of productivity in terms of energy.", answer: "kcal per square metre per year" },
        { prompt: "Which part of primary productivity is available to herbivores and decomposers?", answer: "Net primary productivity" },
        { prompt: "Who carries out secondary productivity?", answer: "Consumers (heterotrophs)" },
      ],
      pyqExampleId: "a9a90e62-fc3d-4df0-9432-3cbd26636586",
      traps: [
        {
          title: "Production is an amount, productivity is a rate",
          body: "Primary production is the biomass made in an area. Productivity is how fast it is made, so its unit always carries 'per year'.",
        },
        {
          title: "NPP is smaller than GPP",
          body: "NPP is GPP minus respiration, so it can never be larger than GPP. If your working gives NPP above GPP, you have added R instead of subtracting it.",
        },
        {
          title: "Secondary productivity is not a plant's",
          body: "Plants give primary productivity. Secondary productivity is the new organic matter built by consumers from the food they eat.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbec-capture",
      name: "Who traps the most sunlight, and why the oceans make little",
      intuition:
        "A tree spends much of its body on wood, bark and roots that cannot trap light. A single algal cell floating in water is green all over, so for each square metre a pond of algae turns more of the light into food.",
      definition:
        "- Primary productivity depends on the **photosynthetic capacity** of the plants. Plants with more green, light trapping tissue for their size trap more of the sunlight that falls on an area.\n" +
        "- **Algae grown in culture** use sunlight best: every cell carries out photosynthesis, the cells are spread through the water, and there is no woody or non-green part to support.\n" +
        "- Land crops, grass and plantations carry stems, roots and woody parts that do not photosynthesise, so they trap less of the light falling on the same area.\n" +
        "- The **annual NPP of the whole biosphere** is about **170 billion tons** (dry weight) of organic matter. The **oceans** cover about **70 per cent** of the surface but give only about **55 billion tons**; the rest is made on land.",
      table: {
        columns: ["Way of growing plants", "How well it traps sunlight"],
        rows: [
          { cells: ["Culturing algae", "Best: every cell is green and photosynthetic"] },
          { cells: ["Cropping", "Less: roots and stems of the crop do not photosynthesise"] },
          { cells: ["Growing grass", "Less: the roots and other non-green parts trap no light"] },
          { cells: ["Plantation of trees", "Less: much of the body is wood and bark"] },
        ],
      },
      selfCheckExample: {
        prompt: "The oceans cover about 70 per cent of the earth's surface. What share of the biosphere's annual net primary productivity of about 170 billion tons do they give?",
        steps: [
          "The oceans give only about 55 billion tons.",
          "\\(55 \\div 170 \\approx 0.32\\), so about one third of the total.",
        ],
        answer: "About 55 billion tons, roughly one third, though they cover about 70 per cent of the surface",
      },
      practiceSet: [
        { prompt: "Name four things on which primary productivity depends.", answer: "The plant species, environmental factors, availability of nutrients and photosynthetic capacity of the plants" },
        { prompt: "About how much organic matter does the whole biosphere produce as NPP in a year?", answer: "About 170 billion tons (dry weight)" },
      ],
      pyqExampleId: "fde1efd2-f451-4c31-b257-4fd319762bd0",
      traps: [
        {
          title: "Big area is not big output",
          body: "The oceans have the largest area but give only about a third of the biosphere's NPP. Do not pick the ocean or the forest just because it is large.",
        },
        {
          title: "Count only the green part",
          body: "Sunlight is trapped only by photosynthetic tissue. A crop or a plantation has much non-green tissue, which is why algae in culture beat them for the same area.",
        },
      ],
    },
  ],
};
