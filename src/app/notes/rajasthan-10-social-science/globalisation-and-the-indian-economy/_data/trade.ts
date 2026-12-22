import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_GL_TRADE_NOTE: SubtopicNote = {
  subtopicName: "Foreign Trade and Integration of Markets",
  title: "Foreign Trade and Integration of Markets",
  oneLineDefinition:
    "Foreign trade lets producers sell beyond their own country and buyers choose beyond home-made goods, and as goods move, prices even out and the markets of countries join together.",
  whyItMatters:
    "2 questions. A 2023 written question asked for three arguments that foreign trade integrates the markets of different countries, and a 2026 MCQ asked which of four taxes is a trade barrier.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtxgl-markets-join",
      name: "How foreign trade integrates markets",
      intuition:
        "Before Chinese toys came, an Indian child chose only among Indian toys. Once they arrived, the same shop held both, the prices moved closer, and a toy maker in India was now competing with one in China. Two markets had become one.",
      definition:
        "- For a long time **foreign trade** has been the main channel connecting countries. It was trading interests that brought companies like the **East India Company** to India.\n" +
        "- For **producers**, foreign trade is a chance to reach beyond **domestic markets** (the markets of their own country) and compete in markets of other countries.\n" +
        "- For **buyers**, imports widen the **choice of goods** beyond what is produced at home.\n" +
        "**The Chinese toys example:** Chinese makers export cheaper toys with new designs to India. Within a year **70 to 80 per cent** of toy shops replace Indian toys with Chinese ones. Indian buyers get more choice at lower prices; Chinese makers expand; Indian toy makers face losses.\n" +
        "**So, with open trade:** goods travel between markets, choice rises, prices of similar goods tend to become equal, and producers of two countries compete closely though thousands of miles apart. This is the **integration of markets**.",
      formula: {
        label: "Chain of market integration",
        latex: "\\text{Goods move} \\rightarrow \\text{More choice} \\rightarrow \\text{Prices even out} \\rightarrow \\text{Close competition}",
      },
      authoredExample: {
        prompt: "India begins exporting steel to China. How does this link the steel markets of the two countries?",
        steps: [
          "Indian steel makers now reach buyers beyond their domestic market, in China.",
          "Chinese buyers of steel get a wider choice: Chinese steel or Indian steel.",
          "As steel moves between the two markets, prices of similar steel in both tend to become equal, and steel makers of the two countries compete closely. The two markets become integrated.",
        ],
        answer: "Producers reach a new market, buyers get more choice, prices tend to equalise and producers compete, so the markets are integrated.",
      },
      selfCheckExample: {
        prompt: "In the Chinese toys example, who gained and who lost?",
        steps: [
          "Indian buyers gained more choice at lower prices, and Chinese toy makers got a chance to expand.",
          "Indian toy makers lost, as their toys sold much less.",
        ],
        answer: "Indian buyers and Chinese makers gained; Indian toy makers lost.",
      },
      practiceSet: [
        { prompt: "What are domestic markets?", answer: "The markets of a producer's own country." },
        {
          prompt: "What happens to the prices of similar goods in two markets once trade opens?",
          answer: "They tend to become equal.",
        },
        {
          prompt: "Distinguish between foreign trade and foreign investment in one line each.",
          answer: "Foreign trade is the buying and selling of goods between countries. Foreign investment is money an MNC spends on assets such as land, buildings and machines in another country.",
        },
      ],
      pyqExampleId: "88673895-411a-4cb5-8a22-ed9bb4a82c43",
      traps: [
        {
          title: "Three points that say one thing",
          body: "Wider choice, equal prices and close competition are three different results. Writing 'goods come from abroad' three ways earns one point, not three.",
        },
        {
          title: "Everyone gains from trade",
          body: "The book's own example has a loser: Indian toy makers faced losses. A balanced answer can say so.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxgl-what-a-barrier-is",
      name: "Trade barriers",
      intuition:
        "A barrier on a road slows the traffic. A tax on imports does the same to foreign goods: they cost more, so fewer come in.",
      definition:
        "- Suppose the government puts a **tax on imported toys**. Importers pay the tax, buyers pay a higher price, Chinese toys are no longer cheap, imports fall and Indian toy makers prosper.\n" +
        "- **A tax on imports is an example of a trade barrier.** It is called a barrier because a restriction has been set up.\n" +
        "- Governments use trade barriers to **increase or decrease (regulate)** foreign trade and to decide what kinds of goods, and how much of each, should come into the country.",
      table: {
        columns: ["Option seen in MCQs", "Is it a trade barrier?", "Why"],
        rows: [
          {
            cells: ["Tax on imports", "Yes", "It makes foreign goods dearer and restricts what comes in"],
            noteAmber: "Board 2026 asked which of four taxes is a trade barrier.",
            pyqExampleId: "b0984777-fc7f-45d5-a6f5-e52d8fd1811e",
          },
          { cells: ["Income tax", "No", "It is a tax on a person's income, not on goods crossing a border"] },
          { cells: ["Tax on exports", "Not the book's example", "The book's example of a barrier is a tax on imports"] },
        ],
      },
      selfCheckExample: {
        prompt: "If India taxes imported toys, what happens to Indian toy makers, and why?",
        steps: [
          "Buyers have to pay a higher price on imported toys, so imports from China fall.",
          "With less competition, Indian toy makers prosper.",
        ],
        answer: "They prosper, because the tax makes imported toys dearer and imports fall.",
      },
      practiceSet: [
        {
          prompt: "Why is a tax on imports called a barrier?",
          answer: "Because it sets up a restriction on foreign trade.",
        },
        {
          prompt: "Give two things a government can decide with trade barriers.",
          answer: "What kinds of goods should come into the country, and how much of each.",
        },
      ],
      pyqExampleId: "b0984777-fc7f-45d5-a6f5-e52d8fd1811e",
      traps: [
        {
          title: "Any tax is a trade barrier",
          body: "Income tax has nothing to do with goods crossing borders. The barrier the book teaches is a tax on imports.",
        },
      ],
    },
  ],
};
