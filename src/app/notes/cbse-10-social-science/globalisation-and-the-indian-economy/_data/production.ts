import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_GL_PRODUCTION_NOTE: SubtopicNote = {
  subtopicName: "Production Across Countries",
  title: "Production Across Countries: What a Multinational Does",
  oneLineDefinition:
    "A multinational corporation owns or controls production in more than one country and places each part of it where it is cheapest or most useful.",
  whyItMatters:
    "5 questions, mostly textbook ones on what a multinational is and why it spreads out. One board paper, in 2023, asked how production is organised across countries under globalisation.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctxgl-mnc",
      name: "Trade then, multinationals now",
      intuition:
        "Long ago countries mostly sold each other finished goods and raw material. Today a company can make different parts of one product in different countries.",
      definition:
        "- Until the middle of the twentieth century, production was organised **within countries**. Only raw material, food and finished goods crossed borders, and **trade** was the main link.\n" +
        "- Colonies such as India sent out raw materials and food and brought in finished goods.\n" +
        "- A **multinational corporation (MNC)** owns or controls production in **more than one nation**.\n" +
        "- MNCs choose places with **cheap labour and other resources**, to cut costs and earn more profit.\n" +
        "- Most of the best known ones are American, Japanese or European, such as Nike, Coca-Cola, Honda and Nokia, because of their wealth and technology.",
      table: {
        columns: ["Point", "Multinational corporation", "Domestic company"],
        rows: [
          {
            cells: ["Where it produces", "In more than one country", "In one country"],
            noteAmber: "The book tests this with Ford Motors: an American company with production spread over 26 countries, so it is an MNC.",
            pyqExampleId: "43ff2acc-a802-4380-9e31-1eb7008608a6",
          },
          { cells: ["Why it moves", "To find cheap labour, resources and nearby markets", "Stays where it is"] },
          { cells: ["Wealth", "Many top ones exceed the budgets of developing country governments", "Usually much smaller"] },
        ],
      },
      practiceSet: [
        { prompt: "What was the main channel connecting countries before MNCs rose?", answer: "Foreign trade" },
        { prompt: "What did colonies like India mostly export?", answer: "Raw materials and food stuff" },
        { prompt: "Why do MNCs look for cheap labour?", answer: "To lower the cost of production and earn greater profits" },
      ],
      selfCheckExample: {
        prompt: "A biscuit firm has one factory, in its home state, and sells only within India. Is it a multinational?",
        steps: ["An MNC owns or controls production in more than one nation.", "This firm produces in India only."],
        answer: "No, it is a domestic company",
      },
      pyqExampleId: "43ff2acc-a802-4380-9e31-1eb7008608a6",
      traps: [
        {
          title: "Any company that exports is an MNC",
          body: "Selling abroad is not enough. An MNC **produces**, or controls production, in more than one country.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxgl-spread",
      name: "Splitting production into small parts",
      intuition:
        "Each step of making a product goes to the country that does that step best.",
      definition:
        "- Under an MNC the **production process is divided into small parts** and spread across the globe.\n" +
        "- The book's example: an industrial equipment maker **designs in the United States**, makes **components in China**, **assembles in Mexico and Eastern Europe**, and runs **customer care from India**.\n" +
        "- China offers cheap manufacturing, Mexico and Eastern Europe are close to the US and European markets, and India has skilled engineers and educated English speaking youth.\n" +
        "- Such spreading can save the company **50 to 60 per cent** of costs.",
      authoredExample: {
        prompt: "Picture a company that sells headphones. Plan where it might do each step, and say why, using the reasons the chapter gives.",
        steps: [
          "Design in a country with strong research centres, where the company has its experts.",
          "Make parts where manufacturing is cheap, to lower cost.",
          "Assemble near the biggest buyers, so goods reach them quickly.",
          "Handle customer calls where educated English speaking youth are available.",
        ],
        answer: "Each step goes where cost, skill or nearness to the market is best, so production is organised across countries",
      },
      selfCheckExample: {
        prompt: "Why is India chosen for customer care in the book's example?",
        steps: ["Call centres need people who speak English.", "India has educated English speaking youth."],
        answer: "Because it has educated, English speaking young people",
      },
      practiceSet: [
        { prompt: "Where are components made in the book's equipment example?", answer: "China" },
        { prompt: "What gain can spreading production bring to an MNC?", answer: "Large savings in cost, perhaps 50 to 60 per cent in the book's example" },
      ],
      pyqExampleId: "e12978a5-481f-42ef-bebf-c18515388828",
      traps: [
        {
          title: "Listing only one country",
          body: "Answers on how production is organised need the **parts** and the **places**, not just \"MNCs go abroad\".",
        },
      ],
    },
  ],
};
