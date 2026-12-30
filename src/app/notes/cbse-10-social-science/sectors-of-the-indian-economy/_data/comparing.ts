import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_SI_COMPARING_NOTE: SubtopicNote = {
  subtopicName: "Comparing the Three Sectors",
  title: "GDP and the Change in Sectors over Time",
  oneLineDefinition:
    "Sectors are compared by the value of final goods and services they produce, which adds up to GDP, and by the people they employ.",
  whyItMatters:
    "11 questions, five of them from board papers between 2024 and 2026: two 1 mark items on GDP, a 2 mark answer on why only final goods are counted in 2026 and two 3 mark answers on GDP in 2025.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxsi-final-goods",
      name: "Count only final goods and services",
      intuition:
        "The price of a shirt already contains the price of the yarn and the cotton inside it. Adding all three counts the cotton three times.",
      definition:
        "- To add unlike things, economists add their **values**, not their numbers.\n" +
        "- **Intermediate goods** are used up in making final goods.\n" +
        "- **Final goods** reach the consumer.\n" +
        "- Only final goods and services are counted, because their value **already includes** the intermediate goods.\n" +
        "- Another route: add the **value added** at each stage; it gives the same total.",
      authoredExample: {
        prompt: "In a year a country makes cars worth 500, steel used in those cars worth 200, bread worth 100 and flour used in that bread worth 40 (crore rupees). Find what is counted. (2 marks)",
        steps: [
          "Final goods: cars and bread.",
          "Steel and flour are intermediate goods, already inside their prices.",
          "Total \\(= 500 + 100 = 600\\).",
        ],
        answer: "600 crore rupees",
      },
      selfCheckExample: {
        prompt: "Sugarcane is sold for Rs 50, the sugar made from it for Rs 80, and sweets made with that sugar for Rs 150. What goes into GDP?",
        steps: ["The sweets are the final good.", "Rs 50 and Rs 80 are already inside Rs 150."],
        answer: "Rs 150",
      },
      practiceSet: [
        { prompt: "Is flour bought by a bakery to make bread an intermediate or final good?", answer: "Intermediate" },
        { prompt: "Is bread bought by a family a final good?", answer: "Yes" },
        { prompt: "Why are numbers of goods not added directly?", answer: "Cars, nails and furniture cannot be added as numbers, so their values are used" },
      ],
      pyqExampleId: "52cf1883-8555-4a71-946c-e7940a904e4b",
      traps: [
        {
          title: "Calling a good intermediate by its name",
          body: "Flour bought by a family for home use is a final good. It is the use that decides.",
        },
        {
          title: "Adding every sale",
          body: "Adding each sale along the chain counts the same value more than once and makes GDP too large.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxsi-gdp",
      name: "Gross Domestic Product",
      intuition:
        "GDP is one number for how big an economy is in a year.",
      definition:
        "- **GDP:** the value of all **final** goods and services produced **within a country** in a **particular year**.\n" +
        "- It is the **sum of the production of the three sectors**.\n" +
        "- It shows how big the economy is; a government ministry estimates it in India.\n" +
        "- A definition answer needs all three bold ideas.",
      table: {
        columns: ["Point", "Answer"],
        rows: [
          {
            cells: ["What is added", "Value of final goods and services"],
            noteAmber: "Board 2025 asked to define GDP and explain its importance (3 marks).",
          },
          { cells: ["Where", "Within the country"] },
          { cells: ["For how long", "One particular year"] },
          { cells: ["Use", "Shows the size of the economy and the share of each sector"] },
        ],
      },
      selfCheckExample: {
        prompt: "In a year the primary sector of a country produces goods worth 300, the secondary 500 and the tertiary 1,200 (crore rupees, all final). Find the GDP and the share of the tertiary sector.",
        steps: [
          "GDP \\(= 300 + 500 + 1200 = 2000\\).",
          "Share \\(= \\dfrac{1200}{2000} \\times 100 = 60\\%\\).",
        ],
        answer: "GDP 2,000 crore rupees; tertiary 60 per cent",
      },
      practiceSet: [
        { prompt: "What does GDP stand for?", answer: "Gross Domestic Product" },
        { prompt: "Do goods made last year count in this year's GDP?", answer: "No, only the production of the particular year" },
        { prompt: "Which three totals are added to get GDP?", answer: "Primary, secondary and tertiary production" },
      ],
      pyqExampleId: "512f0d82-3d40-4f43-94d5-29a34e6bcb67",
      traps: [
        {
          title: "Leaving out 'final' or 'particular year'",
          body: "A definition without these two words is incomplete.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxsi-history",
      name: "How sectors changed in the developed countries",
      intuition:
        "First most people farmed, then they worked in factories, and later most worked in services.",
      definition:
        "- **Early stage:** primary sector the most important in production and employment.\n" +
        "- **First shift:** with new ways of manufacturing, factories grew and the **secondary** sector took the lead over more than a hundred years.\n" +
        "- **Second shift:** in the past hundred years the **tertiary** sector became the biggest, in production and in employment.\n" +
        "- India has followed this only in production, not in jobs.",
      table: {
        columns: ["Stage", "Most important sector", "Where most people worked"],
        rows: [
          { cells: ["Early development", "Primary", "Farms"] },
          { cells: ["After industry grew", "Secondary", "Factories"] },
          { cells: ["Past hundred years", "Tertiary", "Services"] },
        ],
      },
      selfCheckExample: {
        prompt: "In a country most people farm and most of its output is farm produce. Which stage of development is it at?",
        steps: ["The primary sector leads in both output and jobs.", "That matches the early stage."],
        answer: "The early stage of development",
      },
      practiceSet: [
        { prompt: "Which sector leads in developed countries today?", answer: "Tertiary" },
        { prompt: "Which sector gained in the first shift?", answer: "Secondary" },
        { prompt: "What allowed the first shift to happen?", answer: "New methods of manufacturing and the growth of factories" },
      ],
      pyqExampleId: "3adacd13-c621-45db-87ea-8ac81876f351",
      traps: [
        {
          title: "Skipping the middle stage",
          body: "The order is primary, then secondary, then tertiary. Industry led before services did.",
        },
      ],
    },
  ],
};
