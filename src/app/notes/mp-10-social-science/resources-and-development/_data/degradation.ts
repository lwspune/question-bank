import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_RD_DEGRADATION_NOTE: SubtopicNote = {
  subtopicName: "Land Degradation and Conservation",
  title: "Land Degradation and Its Control",
  oneLineDefinition:
    "Land degradation is the fall in the quality and productivity of land, caused mostly by deforestation, overgrazing, mining, over irrigation and industrial waste; afforestation, controlled grazing, shelter belts and treating waste before disposal help to check it.",
  whyItMatters:
    "2 questions, both written answers: the meaning of land degradation (2024) and a longer answer on how to control environmental degradation in India (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxrd-degradation-causes",
      name: "Causes of land degradation, state by state",
      intuition:
        "Land is shared with past and future generations, yet one careless generation can ruin it. A mine left open, a hillside grazed bare, a field flooded with canal water year after year: each leaves the land weaker than before.",
      definition:
        "- **Land degradation:** the decline in the quality and productivity of land after long use without proper care to conserve and manage it.\n" +
        "- **Ninety-five per cent** of our basic needs for food, shelter and clothing come from land.\n" +
        "- Human activities degrade land directly and also speed up the natural forces that damage it.\n" +
        "- Mining sites are abandoned after digging, leaving **deep scars** and over-burdening.\n" +
        "- Grinding limestone for cement and calcite and soapstone for ceramics raises dust; when it settles, it slows the **infiltration** of water into the soil.\n" +
        "- **Industrial effluents** have become a major source of land and water pollution.",
      table: {
        columns: ["Cause", "States named in the book"],
        rows: [
          {
            cells: ["Deforestation due to mining", "Jharkhand, Chhattisgarh, Madhya Pradesh, Odisha"],
            pyqExampleId: "067ab620-69ea-4570-93f9-a2f18900809a",
            noteAmber: "Board 2024 asked the meaning of land degradation: give the meaning, then two causes.",
          },
          { cells: ["Overgrazing", "Gujarat, Rajasthan, Madhya Pradesh, Maharashtra"] },
          { cells: ["Over irrigation (water logging, more salinity and alkalinity)", "Punjab, Haryana, western Uttar Pradesh"] },
        ],
        caption: "Madhya Pradesh appears under both mining and overgrazing.",
      },
      selfCheckExample: {
        prompt: "How does over irrigation degrade land in Punjab?",
        steps: [
          "Too much irrigation water stands in the fields and causes water logging.",
          "Water logging raises the salinity and alkalinity of the soil.",
          "Salty, alkaline soil gives poorer crops, so the land is degraded.",
        ],
        answer: "Water logging from over irrigation makes the soil saline and alkaline",
      },
      practiceSet: [
        { prompt: "Name two states where overgrazing is a main cause of land degradation.", answer: "Gujarat and Rajasthan (or Madhya Pradesh, Maharashtra)" },
        { prompt: "Which industry's limestone grinding produces dust that harms the soil?", answer: "The cement industry" },
        { prompt: "What share of our basic needs comes from land?", answer: "Ninety-five per cent" },
      ],
      pyqExampleId: "067ab620-69ea-4570-93f9-a2f18900809a",
      traps: [
        {
          title: "Wrong cause for Punjab",
          body: "In Punjab, Haryana and western Uttar Pradesh the main cause is over irrigation, not deforestation or overgrazing.",
        },
        {
          title: "Only natural causes",
          body: "The book stresses human activities: deforestation, overgrazing, mining and quarrying. Name at least one of them in any answer on causes.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtxrd-degradation-control",
      name: "Writing a points answer on controlling degradation",
      intuition:
        "A 3 mark \"how to control\" answer wins marks for separate points, each a clear action. Sort the measures by where they apply: dry areas, mining and industrial areas, and everyday use.",
      definition:
        "- **Arid areas:** shelter belts of plants, control on overgrazing, stabilising sand dunes by growing thorny bushes.\n" +
        "- **Everywhere:** afforestation and proper management of grazing.\n" +
        "- **Industrial and suburban areas:** proper management of waste lands, control of mining, and proper discharge and disposal of industrial effluents and wastes after treatment.\n" +
        "- **Answer shape:** one measure a point, a bold heading for each, and one line saying how it helps. Give as many points as the marks.",
      formula: {
        label: "Points answer",
        latex: "\\text{one measure} + \\text{how it helps} = \\text{one point}; \\quad \\text{points} = \\text{marks}",
      },
      authoredExample: {
        prompt: "Suggest three ways to check land degradation in a desert area like western Rajasthan.",
        steps: [
          "1. **Shelter belts:** plant rows of trees to break the force of the wind and help fix the sand dunes.",
          "2. **Control overgrazing:** limit grazing so that the grass cover is not stripped away.",
          "3. **Stabilise sand dunes:** grow thorny bushes on the dunes so the sand stops moving.",
        ],
        answer: "Shelter belts, control of overgrazing, and thorny bushes to stabilise sand dunes",
      },
      selfCheckExample: {
        prompt: "How can land and water degradation be reduced in industrial and suburban areas? Give two points.",
        steps: [
          "1. **Treat industrial effluents** and wastes before discharging and disposing of them.",
          "2. **Control mining** and manage waste lands properly.",
        ],
        answer: "Treat effluents before disposal, and control mining with proper management of waste lands",
      },
      practiceSet: [
        { prompt: "What is grown on sand dunes to stabilise them?", answer: "Thorny bushes" },
        { prompt: "Name one measure against land degradation that helps everywhere.", answer: "Afforestation (or proper management of grazing)" },
        { prompt: "What should be done with industrial effluents before disposal?", answer: "They should be treated" },
      ],
      pyqExampleId: "b4fa28b0-8110-4056-87f4-a07431c3dc9d",
      traps: [
        {
          title: "One long paragraph",
          body: "A long answer written as one paragraph hides the separate measures. Write each measure as its own numbered point so every mark can be seen.",
        },
        {
          title: "Measures with no reason",
          body: "\"Plant trees\" alone is thin. Add how it helps, for example that rows of trees in a shelter belt break the force of the wind.",
        },
      ],
    },
  ],
};
