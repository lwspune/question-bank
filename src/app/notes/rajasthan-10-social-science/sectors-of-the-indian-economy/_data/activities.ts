import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_SI_ACTIVITIES_NOTE: SubtopicNote = {
  subtopicName: "Sectors of Economic Activities",
  title: "Sectors of Economic Activities: Primary, Secondary, Tertiary",
  oneLineDefinition:
    "Economic activities are grouped into three sectors by the nature of the work: taking goods from nature, making goods by manufacturing, or giving services.",
  whyItMatters:
    "3 questions, all one-mark parts: 2023 asked what the primary sector means, 2024 the other name of the tertiary sector (service sector), and 2025 the sector also called the agriculture and related sector (primary). Each sector's second name is a favourite blank.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxsi-second-names",
      name: "Each sector and its second name",
      intuition:
        "Follow a bag of sugar back to the field. Someone grew the cane, a mill made the sugar, and a truck and a shop brought the bag to you. Those are three kinds of work, and each kind has two names you must know.",
      definition:
        "- **Primary sector:** we produce a good by **exploiting natural resources** directly. It forms the base for everything made later. Most of its products come from agriculture, dairy, fishing and forestry, so it is also called the **agriculture and related sector**.\n" +
        "- **Secondary sector:** natural products are **changed into other forms by manufacturing**. The making can happen in a factory, a workshop or at home. As this sector grew with the industries that came up, it is also called the **industrial sector**.\n" +
        "- **Tertiary sector:** activities that **make no good themselves** but **support** the primary and secondary sectors, such as transport, storage, communication, banking and trade. Because they produce services and not goods, it is also called the **service sector**.\n" +
        "- The service sector also takes in teachers, doctors, washermen, barbers, cobblers and lawyers, and new services built on information technology.",
      table: {
        columns: ["Sector", "Second name", "One example"],
        rows: [
          {
            cells: ["Primary", "Agriculture and related sector", "Catching fish in a river"],
            noteAmber: "Board 2025 asked which sector is also called the agriculture and related sector: primary.",
            pyqExampleId: "e6695d52-b4c9-4609-8f57-d5ae538bcf4e",
          },
          { cells: ["Secondary", "Industrial sector", "Turning sugarcane into gur"] },
          {
            cells: ["Tertiary", "Service sector", "A bank lending money to a trader"],
            noteAmber: "Board 2024 asked the blank: the tertiary sector is also called the service sector.",
            pyqExampleId: "9ce6e8a2-a185-4242-ac79-88101c302015",
          },
        ],
        caption: "The book's basis for this grouping is the nature of the activity.",
      },
      practiceSet: [
        { prompt: "To which sector does a lawyer's work belong?", answer: "The tertiary (service) sector" },
        { prompt: "To which sector does storing grain in a godown belong?", answer: "The tertiary sector" },
        { prompt: "To which sector does making bricks from earth belong?", answer: "The secondary sector" },
        { prompt: "Must secondary sector work happen in a factory?", answer: "No. It can be done in a factory, a workshop or at home" },
      ],
      selfCheckExample: {
        prompt: "A woman keeps cows and sells the milk; her son drives a tempo that carries the milk to town. Name the sector of each job.",
        steps: [
          "Keeping cows gives milk straight from a natural source: dairy, so primary.",
          "Driving the tempo makes no good; it carries goods, which is transport, so tertiary.",
        ],
        answer: "Dairy: primary sector. Transport: tertiary (service) sector",
      },
      pyqExampleId: "e6695d52-b4c9-4609-8f57-d5ae538bcf4e",
      traps: [
        {
          title: "Industrial for tertiary",
          body: "The industrial sector is the secondary sector. The tertiary sector's second name is the service sector.",
        },
        {
          title: "Thinking home work cannot be secondary",
          body: "Weaving cloth or making gur at home is still manufacturing. Judge by what the work does, not by where it is done.",
        },
        {
          title: "Calling a trader primary because he sells crops",
          body: "Selling vegetables or grain makes nothing new. It is trade, so it belongs to the tertiary sector.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtxsi-define-sector",
      name: "Defining a sector in one line",
      intuition:
        "A one-mark \"what do you understand by\" question wants two things: what the sector does, and one or two examples. Say both and the mark is safe.",
      definition:
        "Build the answer in two parts:\n" +
        "- **What it does:** primary uses natural resources directly; secondary changes natural products by manufacturing; tertiary gives services that support the other two.\n" +
        "- **Examples:** primary (agriculture, dairy, fishing, forestry); secondary (sugar from sugarcane, cloth from cotton, bricks from earth); tertiary (transport, storage, communication, banking, trade).",
      formula: {
        label: "A one-mark definition",
        latex: "\\text{what the sector does} + \\text{one or two examples}",
      },
      authoredExample: {
        prompt: "Distinguish between the primary and the secondary sector, with one example of each.",
        steps: [
          "Primary: goods are produced by using natural resources directly. Example: growing wheat.",
          "Secondary: natural products are changed into other forms by manufacturing. Example: grinding wheat into flour in a mill.",
          "So the secondary sector is the next step after the primary sector.",
        ],
        answer: "The primary sector takes goods from nature (growing wheat); the secondary sector changes them by manufacturing (making flour)",
      },
      selfCheckExample: {
        prompt: "How is the tertiary sector different from the other two sectors?",
        steps: [
          "The primary and secondary sectors produce goods.",
          "The tertiary sector produces no good of its own; it gives services, such as transport, storage and banking, that help the other two.",
        ],
        answer: "It produces services, not goods, and supports the primary and secondary sectors",
      },
      practiceSet: [
        { prompt: "Why is the primary sector called primary?", answer: "Because it forms the base for all the products made later" },
        { prompt: "Making gur from sugarcane: primary or secondary activity?", answer: "Secondary (a natural product is changed into another form)" },
      ],
      pyqExampleId: "a36c4c1c-3eb5-45cd-90ba-70da2041a877",
      traps: [
        {
          title: "A definition with no example",
          body: "A bare definition can lose the mark. Add at least one example of the sector to every definition.",
        },
        {
          title: "Thinking tertiary means least important",
          body: "Tertiary only means the third kind of activity. In India it has become the largest producing sector, ahead of the primary sector.",
        },
      ],
    },
  ],
};
