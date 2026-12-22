import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_SI_INDIA_NOTE: SubtopicNote = {
  subtopicName: "Primary, Secondary and Tertiary Sectors in India",
  title: "Primary, Secondary and Tertiary Sectors in India",
  oneLineDefinition:
    "GDP is the value of all final goods and services produced in a country in a year; in India the tertiary sector became the largest producing sector by 2013-14, yet the primary sector still employs the most people.",
  whyItMatters:
    "2 questions, both one-mark MCQs with the same answer: which sector contributes the most to India's GDP (2024 and 2025). The answer both years was the tertiary or service sector, so learn why it grew and how GDP is counted.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btxsi-gdp",
      name: "How GDP is counted: final goods only",
      intuition:
        "If you count the mangoes, then the pulp made from them, then the juice made from the pulp, you have counted the same mango three times. GDP counts only the juice that reaches the buyer, because its price already includes the mango and the pulp.",
      definition:
        "- We cannot add up kilograms of wheat and numbers of coconuts, so we add up their **values** (quantity × price).\n" +
        "- **Final goods** reach the consumer. **Intermediate goods** are used up in making final goods, such as wheat and flour used for biscuits.\n" +
        "- Only **final goods and services** are counted. Their value already includes the intermediate goods, so counting both would count the same thing many times.\n" +
        "- **GDP (Gross Domestic Product)** is the value of all final goods and services produced **within a country** during **a particular year**. It is the sum of the production of the three sectors and shows how big the economy is.\n" +
        "- In India GDP is measured by a **central government ministry** with the help of the states and union territories.",
      formula: {
        label: "GDP of a year",
        latex: "\\text{GDP} = \\text{primary} + \\text{secondary} + \\text{tertiary (final goods and services only)}",
      },
      authoredExample: {
        prompt: "A farmer sells mangoes to a factory for Rs 1,200. The factory sells mango pulp to a juice maker for Rs 2,000. The juice is sold to buyers for Rs 3,500. What value goes into GDP?",
        steps: [
          "Mangoes and pulp are intermediate goods: they are used up in making the juice.",
          "The juice is the final good. Its price of Rs 3,500 already includes the mangoes and the pulp.",
          "Adding all three, \\(1200 + 2000 + 3500 = 6700\\) rupees, would count the mangoes three times and the pulp twice.",
        ],
        answer: "Rs 3,500, the value of the final good only",
      },
      selfCheckExample: {
        prompt: "In a year a country's primary sector produced Rs 50,000 crore, its secondary sector Rs 70,000 crore and its tertiary sector Rs 1,30,000 crore of final goods and services. Find its GDP and the tertiary sector's share.",
        steps: [
          "GDP is the sum of the three sectors: \\(50000 + 70000 + 130000 = 250000\\) crore rupees.",
          "Tertiary share: \\(\\frac{130000}{250000} \\times 100 = 52\\) per cent.",
        ],
        answer: "GDP Rs 2,50,000 crore; tertiary share 52 per cent",
      },
      practiceSet: [
        { prompt: "Is the flour that a bakery buys to make bread a final good or an intermediate good?", answer: "An intermediate good" },
        { prompt: "GDP is the value of which goods and services?", answer: "All final goods and services produced within a country in a year" },
        { prompt: "Who measures GDP in India?", answer: "A central government ministry, with the help of the states and union territories" },
      ],
      traps: [
        {
          title: "Adding every sale",
          body: "Adding the value of the crop, the half-made good and the finished good counts the same thing more than once. Count only the final good.",
        },
        {
          title: "Goods made abroad",
          body: "GDP counts only what is produced within the country during the year, not goods bought from other countries.",
        },
        {
          title: "Adding quantities instead of values",
          body: "Kilograms of rice and numbers of shirts cannot be added. Multiply each quantity by its price, then add the values.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxsi-largest",
      name: "The tertiary sector is the largest producer",
      intuition:
        "Fifty years ago most families in a village earned from the field. Today the same village has a mobile shop, a bank branch, a coaching centre and a bus service. Production in services has grown fastest, even though many people still farm.",
      definition:
        "- In **developed countries** the primary sector was most important at first, then the secondary, and over the past hundred years the **tertiary** sector.\n" +
        "- In India, between **1973-74 and 2013-14**, production grew in all three sectors but **most in the tertiary sector**. In **2013-14** it became the **largest producing sector**, replacing the primary sector. Its share of GDP that year was **between 50 and 60 per cent**.\n" +
        "- **Why services grew:** basic services such as hospitals, schools, post offices, police, courts and banks are needed; growth of farming and industry needs transport, trade and storage; higher incomes raise demand for eating out, tourism and private schools; and new **information and communication technology** services have grown fast.\n" +
        "- **But not in jobs:** more than half of India's workers are still in the **primary sector**, which produces only about **one sixth** of GDP. Not all of the service sector is growing well: many small shopkeepers and repair persons barely earn a living.",
      table: {
        columns: ["Measure", "Largest sector in India"],
        rows: [
          {
            cells: ["Share of GDP (production)", "Tertiary (service) sector"],
            pyqExampleId: "e5bf4c81-2d77-4baa-9c43-fce913ad648e",
            noteAmber: "Board 2024 asked which sector contributes the most to India's GDP.",
          },
          {
            cells: ["Same question in other words", "Tertiary sector"],
            pyqExampleId: "b9faf180-81ec-4b36-81c7-9e711de245a9",
            noteAmber: "Board 2025 asked it again with primary, secondary and tertiary as the options.",
          },
          { cells: ["Share of employment", "Primary sector, more than half the workers"] },
          { cells: ["Largest producer in 1973-74", "Primary sector"] },
        ],
      },
      pyqExampleId: "e5bf4c81-2d77-4baa-9c43-fce913ad648e",
      practiceSet: [
        { prompt: "In which year did the tertiary sector become the largest producing sector in India?", answer: "2013-14" },
        { prompt: "Which sector employs the most people in India?", answer: "The primary sector" },
        { prompt: "Give two reasons why the tertiary sector is growing in India.", answer: "Basic services like schools and hospitals are needed, and new IT services have grown fast (or more demand from higher incomes, more transport and trade)" },
      ],
      traps: [
        {
          title: "Most workers, so most GDP",
          body: "The primary sector employs the most people but produces only about one sixth of GDP. The largest share of GDP comes from the tertiary sector.",
        },
        {
          title: "Two names, one answer",
          body: "The board writes \"service sector\" in one year and \"tertiary sector\" in another. They are the same sector, and both are the right answer.",
        },
        {
          title: "Every service job is doing well",
          body: "Only a part of the service sector is growing well. Many small shopkeepers, repair persons and transport persons barely earn a living.",
        },
      ],
    },
  ],
};
