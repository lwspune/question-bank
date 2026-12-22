import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_DM_COEXISTENCE_NOTE: SubtopicNote = {
  subtopicName: "Disaster and Co-existence",
  title: "Disaster and Co-existence",
  oneLineDefinition:
    "Living with nature, not against it, lowers the harm of disasters: when people cut forests, pollute and over-use resources, the ecological balance breaks and floods, droughts and soil erosion grow worse.",
  whyItMatters:
    "1 question: the 2026 paper asked, as a written answer, what ecological imbalance means. Give the meaning, its causes and what it leads to.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxdm-ecobalance",
      name: "Ecological balance and living with nature",
      intuition:
        "Nature is like a set of scales. Forests, rivers, soil, animals and people sit on it together. Take away too much from one side, such as cutting a whole forest, and the scales tip: rain runs off, rivers flood, and land dries out.",
      definition:
        "- **Ecological balance** is the natural balance among living things and their surroundings.\n" +
        "- **Ecological imbalance** is when this balance is disturbed.\n" +
        "- **Causes:** cutting forests, pollution of air, water and soil, over-use of resources, and killing of wildlife.\n" +
        "- **Results:** more floods and droughts, soil erosion, loss of plants and animals, and climate change.\n" +
        "- **Co-existence:** plant trees, save water, keep homes off flood plains, use resources with care, and learn from people's old ways of living with floods and dry seasons.",
      table: {
        columns: ["Human action", "What it leads to"],
        rows: [
          { cells: ["Cutting forests", "Soil erosion, floods, less rain held in the ground"], pyqExampleId: "cea90f75-4c65-42a8-a4be-e2dce848d5e5", noteAmber: "Board 2026 asked what ecological imbalance means: define it, then give a cause and a result." },
          { cells: ["Pollution of air and water", "Illness, harm to plants and animals"] },
          { cells: ["Over-use of groundwater", "Wells dry up; drought grows worse"] },
          { cells: ["Killing wildlife", "Food chains break"] },
        ],
      },
      selfCheckExample: {
        prompt: "How can cutting forests on hills lead to floods in the plains below?",
        steps: [
          "Without trees, rain is not soaked up by the soil.",
          "Water and loose soil rush into the rivers at once and they overflow.",
        ],
        answer: "Rain runs off the bare hills quickly, carrying soil, and the rivers overflow",
      },
      practiceSet: [
        { prompt: "Name two causes of ecological imbalance.", answer: "Cutting forests and pollution (also over-use of resources, killing wildlife)" },
        { prompt: "Give two results of ecological imbalance.", answer: "More floods and droughts (also soil erosion, climate change)" },
        { prompt: "Name one way people can live in harmony with nature.", answer: "Planting trees (or saving water, using resources carefully)" },
      ],
      pyqExampleId: "cea90f75-4c65-42a8-a4be-e2dce848d5e5",
      traps: [
        {
          title: "Only the meaning written",
          body: "A written answer on ecological imbalance should also give its causes and its results, one a line.",
        },
        {
          title: "Disasters blamed on nature alone",
          body: "Human actions such as cutting forests make floods and droughts worse. Name them when asked about co-existence.",
        },
      ],
    },
  ],
};
