import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_GE_HS_FACTORS_NOTE: SubtopicNote = {
  subtopicName: "Factors Affecting Human Settlements",
  title: "Factors Affecting Human Settlements",
  oneLineDefinition:
    "Why people build settlements at all, and how physical, social and economic factors decide where a settlement grows and how its houses are spaced.",
  whyItMatters:
    "Eleven questions, four from board papers: true or false on man as a social animal (2024) and on physical factors (2025), the odd factor about Antarctica (2025) and an assertion pair on types of settlement (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscghs-settlement-factors",
      name: "Physical, social and economic factors",
      intuition:
        "People live together because they need each other. Where they build depends on the land, water and climate, on safety, and on work.",
      definition:
        "**Man is a social animal** and likes to live in groups. Social needs bring many people to one place, where they build houses in a particular way: this is a **settlement**. It may range from **one house to a city**, and people live and carry out economic activities there.\n\n" +
        "**Physical, cultural and economic factors** affect settlements; they develop from the **co-relation between man and environment**.\n\n" +
        "- **Physical:** relief, altitude, soils, climate, drainage, groundwater level. They decide the **type and spacing** of settlements. In **dry regions**, houses stand along the water source.\n" +
        "- **Social:** in the past, frequent attacks made **security** a concern, which favoured **nucleated** settlements; social factors can also **fragment** a settlement.\n" +
        "- **Economic:** a settlement is also where people earn their living.",
      table: {
        columns: ["Factor", "Effect on settlement"],
        rows: [
          { cells: ["Water", "Houses along the water source in dry regions"] },
          { cells: ["Relief and soil", "Level, fertile land attracts settlement"] },
          { cells: ["Climate", "Extreme cold keeps people away, as in Antarctica"], pyqExampleId: "632cbe21-c2a9-489b-8467-e931810a1791" },
          { cells: ["Security", "Favoured compact, nucleated settlements"] },
          { cells: ["Economic activity", "Work draws people to a place"] },
        ],
      },
      pyqExampleId: "c09b1740-3d65-4f05-bdfd-9f4b75402f72",
      selfCheckExample: {
        prompt: "Why are houses in dry regions found along a river or a well?",
        steps: ["In dry regions water is scarce.", "Water is the crucial factor, so houses are built close to its source."],
        answer: "Because water is the deciding physical factor there.",
      },
      practiceSet: [
        { prompt: "True or false: the location of human settlement is not affected by physical factors.", answer: "False" },
        { prompt: "Name four physical factors that influence the type and spacing of settlements.", answer: "Relief, altitude, soils, climate (also drainage and groundwater level)" },
        { prompt: "Why did security concerns favour nucleated settlements?", answer: "Areas were often attacked, and living close together was safer" },
      ],
      traps: [
        {
          title: "Fertile soil does not explain Antarctica",
          body: "Antarctica has no permanent settlement because of its **very cold climate, frozen land and long winter**. Fertile soil is the odd factor out.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscghs-site-reading",
      name: "Choosing a site from a picture",
      intuition:
        "Look at a valley scene and ask: where is the land flat, where is the water, where is it safe? Houses go there, not on a bare steep slope.",
      definition:
        "To decide where a settlement will develop in a picture or map:\n\n" +
        "- **Flat land** on a valley floor suits houses, farms and roads.\n" +
        "- **Water** nearby (a river or lake) is essential.\n" +
        "- **Fertile soil** supports farming.\n" +
        "- A **steep, bare or snow-covered slope** is unlikely to be settled.\n\n" +
        "Economic factors such as roads and work matter along with these physical factors, and physical factors in turn shape the **economic activities** of the settlement.",
      table: {
        columns: ["Site", "Settlement likely?", "Why"],
        rows: [
          { cells: ["Valley floor near a river", "Yes", "Flat land, water, fertile soil"], pyqExampleId: "405a4dbf-9c49-4090-a301-25b2618cb75b" },
          { cells: ["High, steep, snowy slope", "No", "Cold, steep, no soil or water"] },
        ],
      },
      pyqExampleId: "405a4dbf-9c49-4090-a301-25b2618cb75b",
      selfCheckExample: {
        prompt: "Do physical factors affect the economic activities of a settlement? Give one example.",
        steps: ["Fertile flat land allows farming.", "So a settlement on such land becomes a farming village."],
        answer: "Yes; for example, fertile plains make farming the main activity.",
      },
      practiceSet: [
        { prompt: "Can economic factors matter along with physical factors for settlements?", answer: "Yes; physical, cultural and economic factors together affect settlements" },
      ],
      traps: [
        {
          title: "Give the reason with the site",
          body: "When asked where a settlement will develop, name the site **and** the factor (flat land, water, soil). A letter alone earns nothing.",
        },
      ],
    },
  ],
};
