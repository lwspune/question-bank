import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_PW_SOIL_WATER_NOTE: SubtopicNote = {
  subtopicName: "Water Available to Roots for Absorption",
  title: "Water Available to Roots: The Four Kinds of Soil Water",
  oneLineDefinition:
    "Gravitational, hygroscopic, combined and capillary water in the soil, and why only capillary water is of use to the root.",
  whyItMatters:
    "1 question, from 9 April 2025 Shift I. It turned the fact around with a double negative: every form EXCEPT one is NOT available, so the answer was the one form roots can absorb, capillary water.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbpw-soil-water",
      name: "Which soil water roots can use",
      intuition:
        "Rain splits into four fates in the soil. Some drains away, some clings to tiny grains, some is locked inside minerals, and some sits in the small pores between grains. Only that last share is within the root's reach.",
      definition:
        "Plants absorb water from the **rhizosphere**, the small zone of soil around the root. Soil water is of four kinds:\n\n" +
        "- **Gravitational (free) water:** sinks deep under gravity. **Not available**.\n" +
        "- **Hygroscopic water:** held tightly by fine soil particles. **Not available**.\n" +
        "- **Combined water:** bound in hydrated oxides of silicon, aluminium and so on. **Not available**.\n" +
        "- **Capillary water:** held by capillarity in the pores between soil particles. The **only** form **available** for absorption.",
      table: {
        columns: ["Kind of soil water", "Where it is", "Available to roots"],
        rows: [
          { cells: ["Gravitational (free)", "Drains deep under gravity", "No"] },
          { cells: ["Hygroscopic", "Held by fine soil particles", "No"] },
          { cells: ["Combined", "Bound in hydrated oxides of Si, Al", "No"] },
          { cells: ["Capillary", "In pores between soil particles", "Yes"] },
        ],
      },
      pyqExampleId: "688ceb27-921e-4736-968b-29694dc86d1c",
      selfCheckExample: {
        prompt: "After heavy rain, a pot drains for an hour. Which kind of soil water has left, and which kind is the plant now using?",
        steps: [
          "The water that drained away under gravity was gravitational water, which roots cannot use.",
          "What stays in the small pores between soil grains is capillary water.",
        ],
        answer: "Gravitational water drained away; the plant uses capillary water.",
      },
      practiceSet: [
        { prompt: "What is the rhizosphere?", answer: "The small zone of soil immediately around the root" },
        { prompt: "Water held tightly by fine soil particles is called ...", answer: "Hygroscopic water" },
        { prompt: "Water present in hydrated oxides of silicon and aluminium is called ...", answer: "Combined water" },
        { prompt: "Which soil water percolates deep because of gravity?", answer: "Gravitational (free) water" },
      ],
      traps: [
        {
          title: "Read the double negative slowly",
          body: "'All EXCEPT ___ are NOT available' asks for the one that **is** available. A hurried student picks gravitational water, the first unavailable form. The answer is **capillary** water.",
        },
      ],
    },
  ],
};
