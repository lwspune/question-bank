import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_GE_P1_PATTERNS_NOTE: SubtopicNote = {
  subtopicName: "Patterns of Population Distribution",
  title: "Patterns of Population Distribution in the World",
  oneLineDefinition:
    "Reading the world population map against the physical map: which landforms and climates carry crowds and which stay nearly empty.",
  whyItMatters:
    "One question, the book's activity that sets the world population map beside the physical map, continent by continent.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscgp1-physical-pattern",
      name: "Population map against the physical map",
      intuition:
        "Lay the population map over a physical map and the crowds line up with coasts, plains and river valleys, while ice, deserts and mountains stay empty.",
      definition:
        "Comparing the world population map with the physical map shows these patterns:\n\n" +
        "- Snow-covered regions around the **North and South Poles** are sparsely populated.\n" +
        "- **Hot deserts** have a low population.\n" +
        "- **Mountainous and hilly** regions are less populated.\n" +
        "- **Coastal regions and plains** are highly populated.\n" +
        "- Some river valleys, like the **Amazon**, are sparsely populated. So factors other than landforms, such as dense **forests**, also decide where people live.",
      table: {
        columns: ["Continent", "Reasons for high population", "Reasons for low or no population"],
        rows: [
          { cells: ["North America", "Coastal areas", "Forests, desert, snow-covered land"], pyqExampleId: "9267af27-baf4-4b2c-b6ba-b72bbcba0f40" },
          { cells: ["Asia", "Plains of the Ganga and Yangtze, coasts", "The Himalaya, deserts"] },
          { cells: ["Africa", "Nile valley, coastal areas", "Hot deserts, the Congo basin forest"] },
          { cells: ["South America", "Coastal areas", "The Amazon lowland forest"] },
          { cells: ["Australia", "South-eastern coast", "Desert interior"] },
        ],
      },
      pyqExampleId: "9267af27-baf4-4b2c-b6ba-b72bbcba0f40",
      selfCheckExample: {
        prompt: "The Amazon is a large river valley, yet it is thinly peopled. What does this tell us about the factors behind population distribution?",
        steps: ["River valleys usually attract people.", "The Amazon valley is covered by dense equatorial forest with an unfavourable climate."],
        answer: "Physical relief alone does not decide distribution; forests and climate matter too.",
      },
      practiceSet: [
        { prompt: "Are coastal regions and plains densely or sparsely populated?", answer: "Densely populated" },
        { prompt: "Name the regions around the poles in terms of population.", answer: "Sparsely populated snow-covered regions" },
      ],
      traps: [
        {
          title: "A river valley is not always crowded",
          body: "Most river valleys are crowded, but the **Amazon** is the book's own exception. Quote it whenever a question says river valleys are always densely populated.",
        },
      ],
    },
  ],
};
