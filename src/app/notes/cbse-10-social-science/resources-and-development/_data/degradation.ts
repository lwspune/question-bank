import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_RD_DEGRADATION_NOTE: SubtopicNote = {
  subtopicName: "Land Degradation and Conservation",
  title: "Land Degradation and Conservation",
  oneLineDefinition:
    "Land loses its quality through mining, overgrazing, over-irrigation and industry, and planned steps can check the damage.",
  whyItMatters:
    "8 questions. Board papers asked a one-mark MCQ on mining in 2023, ways to solve land degradation once in 2024 and three times in 2025, and in 2026 both its factors and conservation measures for three marks.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctxrd-degradation-causes",
      name: "Causes of land degradation, state by state",
      intuition:
        "Each part of India hurts its land in its own way: the mineral belt digs it up, dry grazing states strip its grass, and canal country drowns it.",
      definition:
        "Human acts such as deforestation, overgrazing, mining and quarrying degrade land and also speed up natural damage. Learn each cause with the states where it matters.",
      table: {
        columns: ["Cause", "Where", "What happens to the land"],
        rows: [
          {
            cells: ["Mining", "Jharkhand, Chhattisgarh, Madhya Pradesh, Odisha", "Deep scars, heaps of waste, forests cleared"],
            noteAmber: "Board 2023 asked the main cause in Jharkhand, Chhattisgarh and Odisha.",
          },
          { cells: ["Overgrazing", "Gujarat, Rajasthan, Madhya Pradesh, Maharashtra", "Plant cover lost and soil left bare"] },
          { cells: ["Over-irrigation", "Punjab, Haryana, western Uttar Pradesh", "Water logging, then more salinity and alkalinity"] },
          { cells: ["Mineral processing", "Cement and ceramic industry areas", "Dust settles and slows water soaking into the soil"] },
          { cells: ["Industrial effluents", "Many parts of the country", "Land and water are polluted"] },
        ],
      },
      selfCheckExample: {
        prompt: "Grinding limestone for cement raises a lot of dust. How does the dust harm land?",
        steps: ["The dust settles on the ground.", "It slows the infiltration of water into the soil."],
        answer: "It settles on the land and slows water from soaking into the soil.",
      },
      practiceSet: [
        { prompt: "In which four states is overgrazing a main cause of land degradation?", answer: "Gujarat, Rajasthan, Madhya Pradesh and Maharashtra" },
        { prompt: "What does over-irrigation add to the soil through water logging?", answer: "Salinity and alkalinity" },
      ],
      pyqExampleId: "6f3d723b-5ae4-42cc-8947-eaa7abecde97",
      traps: [
        {
          title: "Factor without its effect",
          body: "\"Mining\" alone is not an explanation. Add what it does: abandoned pits, waste heaps and lost forest.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxrd-degradation-measures",
      name: "Measures to conserve land",
      intuition:
        "Match the cure to the wound: trees and grass cover bare soil, thorny bushes hold moving sand, and treatment cleans factory waste before it reaches the ground.",
      definition:
        "- **Afforestation** and proper management of grazing.\n" +
        "- **Shelter belts** of plants and control of overgrazing.\n" +
        "- **Thorny bushes** to stabilise sand dunes in arid areas.\n" +
        "- **Proper management of waste lands.**\n" +
        "- **Control of mining** activities.\n" +
        "- **Treatment** of industrial effluents and wastes before disposal, in industrial and suburban areas.",
      formula: {
        label: "Cure by area",
        latex: "\\text{arid: belts and bushes} \\quad \\text{industrial: treat waste} \\quad \\text{mining: control}",
      },
      authoredExample: {
        prompt: "Land around a cluster of factories and old quarries is losing its quality. Suggest three steps.",
        steps: [
          "Treat effluents and wastes before they are released from the factories.",
          "Control further quarrying and mining in the area.",
          "Manage the waste lands properly so that they can be put to use again.",
        ],
        answer: "Treat industrial waste, control quarrying and manage waste lands.",
      },
      selfCheckExample: {
        prompt: "What should a town do with the waste water of its factories before letting it out?",
        steps: ["The textbook asks for proper discharge and disposal after treatment.", "This lowers land and water degradation in industrial areas."],
        answer: "Treat it first, then discharge it properly.",
      },
      practiceSet: [
        { prompt: "Which plants help stabilise sand dunes?", answer: "Thorny bushes" },
        { prompt: "What is a row of trees planted to break the wind called?", answer: "A shelter belt" },
      ],
      pyqExampleId: "cabc5eab-c8e1-4bde-8c4b-f6e9ba019e9f",
      traps: [
        {
          title: "Causes written in place of measures",
          body: "Read the command word. \"Measures\" and \"ways to solve\" ask what to do, not why the land is damaged.",
        },
      ],
    },
  ],
};
