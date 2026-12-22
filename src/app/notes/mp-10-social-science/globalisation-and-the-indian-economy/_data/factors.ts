import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_GL_FACTORS_NOTE: SubtopicNote = {
  subtopicName: "Factors that Have Enabled Globalisation",
  title: "Factors that Have Enabled Globalisation",
  oneLineDefinition:
    "Globalisation was made possible by fast improvements in transport and information technology and by liberalisation, the removal of government barriers on foreign trade and foreign investment.",
  whyItMatters:
    "2 questions, both 2-mark answers: in 2024 the paper asked the factors promoting globalisation, and in 2025 the meaning of a tariff. One wants two named factors with a line each, the other a tax on imports explained as a trade barrier.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxgl-technology-liberalisation",
      name: "Technology and liberalisation",
      intuition:
        "Two doors had to open for the world to join up. The first was technical: goods and messages had to travel fast and cheap. The second was a policy door: governments had to stop blocking imports and foreign companies.",
      definition:
        "- **Transport technology:** the past fifty years brought faster delivery of goods over long distances at lower cost. **Containers** can be loaded whole onto ships, railways, planes and trucks; they cut port handling costs and speed up exports. The cost of air transport has also fallen.\n" +
        "- **Information and communication technology:** telecommunication (telegraph, telephone including mobile phones, fax), computers and the Internet, helped by satellite communication. Information can be got and shared instantly, and e-mail and voice-mail cost very little.\n" +
        "- **Liberalisation of foreign trade and foreign investment policy:** removing barriers or restrictions set by the government. India made far-reaching changes **starting around 1991**, so goods could be imported and exported easily and foreign companies could set up factories and offices here.\n" +
        "- Pressure from international organisations such as the **WTO** supported this push to remove barriers.",
      table: {
        columns: ["Factor", "What changed", "Effect on globalisation"],
        rows: [
          { cells: ["Transport technology", "Containers, cheaper air transport", "Goods reach far markets faster and cheaper"] },
          { cells: ["Information and communication technology", "Telephones, computers, Internet, satellites", "Services and information cross the world instantly"] },
          { cells: ["Liberalisation", "Barriers on trade and investment removed (India, from about 1991)", "MNCs and imports enter freely"] },
        ],
      },
      practiceSet: [
        { prompt: "How have containers helped foreign trade?", answer: "They are loaded whole onto ships, trains, planes and trucks, cutting port handling costs and speeding up exports" },
        { prompt: "What is liberalisation?", answer: "Removing barriers or restrictions set by the government" },
        { prompt: "Around which year did India begin far-reaching changes in its trade and investment policy?", answer: "1991" },
      ],
      pyqExampleId: "448b5482-448a-4f33-b91f-00b42178b05b",
      traps: [
        {
          title: "Technology without a second factor",
          body: "Technology alone is half the answer. Liberalisation of foreign trade and foreign investment is the other main factor, and naming both is what earns 2 marks.",
        },
        {
          title: "Getting the year wrong",
          body: "India's big policy changes began around 1991, not at Independence in 1947. At Independence the government did the opposite: it put barriers on trade and investment.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxgl-trade-barriers",
      name: "Trade barriers: tariff and quota",
      intuition:
        "A government that wants fewer foreign goods does not need to ban them. It can put a tax on them so they cost more, or allow only a fixed number in. Either one is a barrier in the way of trade.",
      definition:
        "- A **tariff** is a **tax on imports**. Importers must pay it, so buyers pay a higher price for imported goods and imports fall. It is called a **trade barrier** because it sets up a restriction.\n" +
        "- A **quota** is a limit on the number of goods that can be imported. It is another trade barrier.\n" +
        "- Governments use trade barriers to increase or decrease (regulate) foreign trade and to decide what goods, and how much of each, come into the country.\n" +
        "- After Independence, India put barriers on foreign trade and foreign investment to **protect producers within the country** from foreign competition, because industries were only just coming up in the 1950s and 1960s. Only essential items such as machinery, fertilisers and petroleum were allowed in.",
      table: {
        columns: ["Barrier", "How it works", "Effect on imports"],
        rows: [
          { cells: ["Tariff (tax on imports)", "Imported goods become costlier", "Fewer are bought"] },
          { cells: ["Quota", "Only a fixed number may be imported", "Imports cannot cross the limit"] },
        ],
      },
      practiceSet: [
        { prompt: "What is a quota in foreign trade?", answer: "A limit on the number of goods that can be imported" },
        { prompt: "Why did India put barriers on foreign trade after Independence?", answer: "To protect producers within the country from foreign competition while industries were just coming up" },
        { prompt: "Name two essential items India allowed to be imported in the early years after Independence.", answer: "Any two of machinery, fertilisers, petroleum" },
      ],
      pyqExampleId: "3fccdf94-14ca-4163-b2f6-11da071b2008",
      traps: [
        {
          title: "Tariff as a tax on exports",
          body: "A tariff is a tax on IMPORTS. It makes foreign goods dearer at home so that home producers are protected.",
        },
        {
          title: "Not saying why it is a barrier",
          body: "Write that a tariff restricts trade because it raises the price of imported goods. The word barrier carries the mark.",
        },
      ],
    },
  ],
};
