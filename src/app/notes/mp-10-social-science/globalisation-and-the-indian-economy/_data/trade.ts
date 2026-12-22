import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_GL_TRADE_NOTE: SubtopicNote = {
  subtopicName: "Foreign Trade and Integration of Markets",
  title: "Foreign Trade and Integration of Markets",
  oneLineDefinition:
    "Foreign trade lets producers sell beyond their own country and buyers choose goods made abroad, and in doing so it joins the markets of different countries together.",
  whyItMatters:
    "2 questions, both 2-mark answers: in 2024 an OR asked the main medium that connected countries in the past, and in 2026 the paper asked what foreign trade is. Both need the book's term and one line on what trade does.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxgl-foreign-trade",
      name: "Foreign trade and what it does",
      intuition:
        "A toy maker in one country can sell only to the children of that country, unless the toys cross the border. Trade is that crossing. It widens the market for the seller and the choice for the buyer, and it makes sellers in two countries rivals.",
      definition:
        "- **Foreign trade** is the buying and selling of goods and services between countries.\n" +
        "- **For producers** it is a chance to reach beyond the **domestic market** (the market of their own country) and compete in markets of other countries.\n" +
        "- **For buyers**, importing goods made in another country widens the choice beyond what is made at home.\n" +
        "- The book's example: Chinese toy makers start sending cheap plastic toys of new designs to India. Within a year, 70 to 80 per cent of toy shops have Chinese toys in place of Indian ones. Indian buyers get more choice at lower prices, Chinese makers expand, Indian toy makers lose.",
      table: {
        columns: ["Who", "What foreign trade does for them"],
        rows: [
          { cells: ["Producers", "Can sell in markets outside their own country"] },
          { cells: ["Buyers", "Get a wider choice of goods than the home market makes"] },
          { cells: ["Producers who lose", "Face rivals from abroad, as Indian toy makers did"] },
        ],
      },
      practiceSet: [
        { prompt: "What is a domestic market?", answer: "The market of the producer's own country" },
        { prompt: "How do buyers gain when goods are imported?", answer: "Their choice of goods widens beyond what is made in their own country" },
        { prompt: "In the book's toy example, who lost from the import of Chinese toys?", answer: "Indian toy makers, whose toys sold much less" },
      ],
      pyqExampleId: "9022d551-8e2d-4c53-81e3-ea429c5cb63f",
      traps: [
        {
          title: "Foreign trade mixed up with foreign investment",
          body: "Foreign trade is buying and selling goods across borders. Foreign investment is an MNC putting money into land, buildings and machines in another country. Do not swap the two.",
        },
        {
          title: "A meaning with no function",
          body: "For 2 marks, give the meaning and one line on what it does: producers reach markets abroad, buyers get more choice.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxgl-integration-markets",
      name: "From trade to integrated markets",
      intuition:
        "Once the same toys sit on shelves in two countries, their prices start to come together and their makers start watching each other, though they live thousands of miles apart. That is what joined, or integrated, markets look like.",
      definition:
        "- **In the past**, foreign trade was the **main channel** connecting countries. Trade routes linked India and South Asia to markets in the East and the West, and trading interests drew companies such as the **East India Company** to India.\n" +
        "- When trade opens, goods move from one market to another, the **choice of goods rises**, the **prices of similar goods tend to become equal**, and producers in the two countries **compete closely**.\n" +
        "- So foreign trade results in the **integration of markets** in different countries.\n" +
        "- **Now** countries are also linked by foreign investment by MNCs, by technology and by the flow of services. The rapid joining of countries through trade and investment is called **globalisation**, and MNCs play a major role in it.",
      table: {
        columns: ["Then", "Now"],
        rows: [
          { cells: ["Countries linked mainly by foreign trade", "Linked by trade and also by MNC investment"] },
          { cells: ["Raw material, food stuff and finished goods crossed borders", "Goods, services, investment and technology move between countries"] },
          { cells: ["Production mostly within one country", "Production spread and integrated across countries"] },
        ],
      },
      practiceSet: [
        { prompt: "What happens to the prices of similar goods in two markets when trade opens between them?", answer: "They tend to become equal" },
        { prompt: "What is the process of rapid integration or interconnection between countries called?", answer: "Globalisation" },
        { prompt: "Which trading company was drawn to India by trading interests?", answer: "The East India Company" },
      ],
      pyqExampleId: "526ba663-84c7-4807-ac43-0877329157d3",
      traps: [
        {
          title: "Saying MNCs connected countries in the past",
          body: "In the past the main channel was foreign trade. MNC investment as a big link came later, in the last few decades.",
        },
        {
          title: "Movement of people as a big new link",
          body: "People can link countries too, but the book says movement of people has not increased much in recent decades because of restrictions.",
        },
      ],
    },
  ],
};
