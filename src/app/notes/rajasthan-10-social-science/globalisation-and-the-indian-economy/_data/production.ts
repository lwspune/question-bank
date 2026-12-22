import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_GL_PRODUCTION_NOTE: SubtopicNote = {
  subtopicName: "Production Across Countries",
  title: "Production Across Countries",
  oneLineDefinition:
    "A multinational corporation owns or controls production in more than one country, spreads the steps of production to wherever they cost least, and also controls much of the world's foreign trade.",
  whyItMatters:
    "3 questions, all one-mark parts of Section A. A 2023 MCQ asked which company owns or controls production in more than one country, a 2024 blank asked the name for investment by MNCs, and a 2025 blank asked what else a large part of is controlled by MNCs.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxgl-what-an-mnc-is",
      name: "Multinational corporations and foreign investment",
      intuition:
        "A local bakery makes and sells bread in one town. A multinational does each step in a different country: designs in one, makes parts in another, assembles in a third, answers phone calls from a fourth. The test is simple: does it own or control production in more than one nation?",
      definition:
        "- Until the middle of the **twentieth century**, production was organised mostly **within countries**. Only raw materials, food stuff and finished goods crossed borders, and **trade** was the main link between distant countries.\n" +
        "- A **multinational corporation (MNC)** is a company that **owns or controls production in more than one nation**.\n" +
        "- MNCs set up offices and factories where they get **cheap labour and other resources**, so that their cost of production is low and their profits are higher.\n" +
        "- **Investment** is money spent to buy assets such as land, buildings, machines and other equipment. **Investment made by MNCs is called foreign investment.** Any investment is made in the hope of earning profits.",
      table: {
        columns: ["Step of the book's example", "Where it is done", "Why there"],
        rows: [
          {
            cells: ["Design in research centres", "The United States", "Its research centres design the products"],
            noteAmber: "Board 2023 asked which company controls production in more than one country.",
            pyqExampleId: "21dc5530-9aef-4436-8927-c29ffe8da0f5",
          },
          { cells: ["Making the components", "China", "A cheap manufacturing location"] },
          { cells: ["Assembly", "Mexico and Eastern Europe", "Close to the markets of the US and Europe"] },
          { cells: ["Customer care", "Call centres in India", "Skilled engineers and educated English-speaking youth"] },
        ],
      },
      selfCheckExample: {
        prompt: "What do we call the money spent to buy assets like land, buildings and machines?",
        steps: ["Buying such assets in the hope of profit is called investment.", "When an MNC makes it, it is foreign investment."],
        answer: "Investment",
      },
      practiceSet: [
        {
          prompt: "Before MNCs, what was the main channel connecting distant countries?",
          answer: "Trade",
        },
        {
          prompt: "Why do MNCs set up offices and factories where labour and resources are cheap?",
          answer: "So that their cost of production is low and they can earn greater profits.",
        },
        {
          prompt: "In the book's example, how much could spreading production across borders save the MNC?",
          answer: "Probably 50 to 60 per cent of its costs.",
        },
      ],
      pyqExampleId: "21dc5530-9aef-4436-8927-c29ffe8da0f5",
      traps: [
        {
          title: "A big company is an MNC",
          body: "Size is not the test. A company is an MNC only when it owns or controls production in more than one nation. Selling abroad alone does not make it one.",
        },
        {
          title: "Foreign trade for foreign investment",
          body: "Money an MNC spends on land, buildings and machines is foreign investment. Buying and selling goods across borders is foreign trade. The blanks test the two terms separately.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtxgl-mncs-and-trade",
      name: "MNCs, foreign trade and globalisation",
      intuition:
        "An MNC's car plant does not only sell cars where it stands. It ships cars to other countries and parts to its own factories elsewhere. So when MNCs grow, trade between countries grows with them.",
      definition:
        "- In the past two to three decades more and more MNCs have looked for **cheap locations** for production, so **foreign investment** has been rising.\n" +
        "- At the same time **foreign trade** has been rising fast, and **a large part of the foreign trade is also controlled by MNCs**.\n" +
        "- Example: the **Ford Motors** plant in India makes cars for Indian markets, exports cars to other developing countries and exports car components to its many factories around the world.\n" +
        "- Greater foreign investment plus greater foreign trade gives **greater integration of production and markets**. **Globalisation** is this process of rapid integration or interconnection between countries, and MNCs play a major role in it.\n" +
        "- Countries are also linked by the **movement of people**, but this has not grown much in recent decades because of restrictions.",
      formula: {
        label: "What globalisation is made of",
        latex: "\\text{More foreign investment} + \\text{More foreign trade} \\Rightarrow \\text{Globalisation}",
      },
      authoredExample: {
        prompt: "Why are MNCs said to play a major role in globalisation? Give two reasons.",
        steps: [
          "MNCs invest in factories and offices in many countries, so foreign investment rises and production in different countries gets linked.",
          "MNCs also control a large part of foreign trade, exporting finished goods and components between countries, so markets get linked too.",
        ],
        answer: "They raise foreign investment and they control much of foreign trade, and these two together integrate countries.",
      },
      selfCheckExample: {
        prompt: "Name the ways in which countries can be linked to each other.",
        steps: [
          "Through the movement of goods and services.",
          "Through the movement of investments and technology, and through the movement of people.",
        ],
        answer: "By the movement of goods, services, investments, technology and people.",
      },
      practiceSet: [
        { prompt: "Define globalisation in one line.", answer: "The process of rapid integration or interconnection between countries." },
        {
          prompt: "Why has the movement of people between countries not grown much in recent decades?",
          answer: "Because of various restrictions on it.",
        },
        {
          prompt: "Give one reason why people usually move from one country to another.",
          answer: "In search of better income, better jobs or better education.",
        },
      ],
      pyqExampleId: "67e08ba7-7ab8-49e3-b047-e4c000eb9b2c",
      traps: [
        {
          title: "Globalisation means only trade",
          body: "The book joins two flows: foreign investment and foreign trade. An answer that names only trade leaves out the MNCs' factories, which are half the story.",
        },
      ],
    },
  ],
};
