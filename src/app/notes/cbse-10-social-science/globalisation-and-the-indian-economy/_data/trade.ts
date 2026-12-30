import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_GL_TRADE_NOTE: SubtopicNote = {
  subtopicName: "Foreign Trade and Integration of Markets",
  title: "Foreign Trade: How Two Markets Become One",
  oneLineDefinition:
    "Foreign trade lets producers sell abroad and buyers choose imported goods, so markets in different countries get joined.",
  whyItMatters:
    "12 questions, seven of them from board papers, at least one in every year from 2022 to 2026. Besides written answers on how trade connects markets, 2026 asked an MCQ on imported cotton and an assertion and reason item.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxgl-integration",
      name: "Trade as the main link between countries",
      intuition:
        "When goods can cross borders, a buyer in one country is served by a seller in another, and the two markets start moving together.",
      definition:
        "- Trade has linked countries for a long time: routes from India and South Asia to the East and the West, and companies such as the **East India Company** drawn by trade.\n" +
        "- It lets **producers** reach **beyond domestic markets**.\n" +
        "- It gives **buyers** a **wider choice**.\n" +
        "- Goods travel between markets, **prices of similar goods tend to become equal**, and producers thousands of miles apart **compete closely**.\n" +
        "- This is **integration of markets**.\n" +
        "- **Trade** is exports and imports of goods. **Foreign investment** is buying assets such as factories abroad.",
      authoredExample: {
        prompt: "Suppose Indian mango growers start selling to a distant country where mangoes are costly. Trace how the two markets become linked.",
        steps: [
          "Growers reach beyond their own market and sell abroad.",
          "Buyers there get more choice of fruit.",
          "With more mangoes on sale there, their price falls, while the price at home may rise, so the two prices move closer.",
          "Sellers in both countries now compete, even though they are far apart.",
        ],
        answer: "Trade moves goods, widens choice and pulls prices together, so the two markets are integrated",
      },
      selfCheckExample: {
        prompt: "What is one difference between foreign trade and foreign investment?",
        steps: ["Trade moves goods across borders.", "Investment moves money to set up or buy production abroad."],
        answer: "Trade is exchange of goods; investment is spending on assets in another country",
      },
      practiceSet: [
        { prompt: "Which company came to India drawn by trade?", answer: "The East India Company" },
        { prompt: "What tends to happen to prices of similar goods when trade opens?", answer: "They tend to become equal" },
        { prompt: "Which opportunity does trade give producers?", answer: "To sell and compete in markets of other countries" },
      ],
      pyqExampleId: "62138ba5-8948-47b3-8365-2a9b049f6e87",
      traps: [
        {
          title: "Trade and integration without the link",
          body: "Do not stop at \"goods are exchanged\". Say **choice rises, prices move together and producers compete**, which joins the markets.",
        },
        {
          title: "Assertion and reason on trade",
          body: "The book gives producers reaching abroad and buyers getting more choice as two gains of trade. In an assertion and reason item, ask if R really explains A before picking (A) or (B).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxgl-trade-effects",
      name: "Who wins and who loses when goods come in",
      intuition:
        "Imported goods help buyers and the exporter, but press the makers of the same goods at home.",
      definition:
        "- The book's case: **Chinese toys** enter India. Being **cheaper with new designs**, they win over buyers, and within a year **70 to 80 per cent** of toy shops replace Indian toys with them.\n" +
        "- **Buyers** get more choice and lower prices; **Chinese toy makers** expand; **Indian toy makers** face losses.\n" +
        "- The same logic fits **steel** and **cotton**: more supply from abroad lowers the price and hurts home producers.",
      table: {
        columns: ["Effect on", "What happens"],
        rows: [
          { cells: ["Buyers of the imported good", "More choice at lower prices"] },
          { cells: ["Exporting producers", "Wider market, more sales"] },
          {
            cells: ["Home producers of the same good", "Lower prices, less profit"],
            noteAmber: "Board 2026 asked about importing cotton: growing it becomes less profitable and the domestic price falls.",
            pyqExampleId: "89f496db-484a-4672-ba1d-2b12fece4a73",
          },
          { cells: ["Industries that use the good", "Cheaper input, lower cost"] },
        ],
      },
      practiceSet: [
        { prompt: "What share of toy shops switched from Indian to Chinese toys within a year, in the book's case?", answer: "70 to 80 per cent" },
        { prompt: "Why did buyers prefer the Chinese toys?", answer: "Lower prices and new designs" },
        { prompt: "Who is hurt when cheaper toys are imported?", answer: "Indian toy makers" },
      ],
      selfCheckExample: {
        prompt: "Cheap imported bicycles enter a country. What happens to its bicycle buyers and its bicycle makers?",
        steps: ["Buyers get more models and lower prices.", "Home makers sell less and earn less."],
        answer: "Buyers gain and home makers lose",
      },
      pyqExampleId: "89f496db-484a-4672-ba1d-2b12fece4a73",
      traps: [
        {
          title: "Saying imports help everyone",
          body: "Imports help buyers but can harm home producers of the same good. Name both.",
        },
      ],
    },
  ],
};
