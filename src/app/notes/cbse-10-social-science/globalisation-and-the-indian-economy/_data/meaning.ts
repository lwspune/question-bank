import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_GL_MEANING_NOTE: SubtopicNote = {
  subtopicName: "What is Globalisation",
  title: "What is Globalisation: The Meaning and Its Many Sides",
  oneLineDefinition:
    "Globalisation is the process of rapid integration or interconnection between countries, mainly through foreign trade and foreign investment.",
  whyItMatters:
    "12 questions, six of them from board papers, in 2023, 2024 and 2025. The board asked for the meaning in MCQs and for longer answers on globalisation as a many sided idea.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctxgl-definition",
      name: "The definition and its signs",
      intuition:
        "Globalisation is not one event. It is countries becoming more tied together as goods, money and know how move more freely.",
      definition:
        "- **Globalisation:** the **process of rapid integration or interconnection between countries**.\n" +
        "- It comes from **greater foreign trade** and **greater foreign investment**, which integrate **production and markets**.\n" +
        "- **MNCs** play a major role, and a large part of foreign trade is controlled by them.\n" +
        "- More **goods, services, investments and technology** move between countries.\n" +
        "- The movement of **people** has **not increased much**, because of restrictions.\n" +
        "- It brings **greater competition** among producers.",
      table: {
        columns: ["Moves between countries", "Much more than before?"],
        rows: [
          { cells: ["Goods and services", "Yes"] },
          { cells: ["Investments and technology", "Yes"] },
          {
            cells: ["People", "No, there are many restrictions"],
            noteAmber: "Meaning MCQs: pick the rapid integration of countries. Removing tax barriers or inviting companies are steps, not the meaning.",
            pyqExampleId: "c60c128e-4916-461d-9ee7-dfba5092fed3",
          },
        ],
      },
      practiceSet: [
        { prompt: "Which two things mainly bring about globalisation?", answer: "Greater foreign trade and greater foreign investment" },
        { prompt: "Which companies play a major role in globalisation?", answer: "Multinational corporations" },
        { prompt: "Does globalisation raise or lower competition among producers?", answer: "It raises it" },
      ],
      selfCheckExample: {
        prompt: "Kiran now buys a phone designed abroad and assembled in India, with parts from several countries. Which features of globalisation does this show?",
        steps: [
          "Trade: parts cross borders.",
          "Investment and MNCs: a company organises production in several places.",
          "Technology: design and orders travel instantly.",
        ],
        answer: "Integration of production and markets across countries",
      },
      pyqExampleId: "c60c128e-4916-461d-9ee7-dfba5092fed3",
      traps: [
        {
          title: "Saying people now move freely",
          body: "The book says movement of **people** has not risen much. Options that include people are wrong where the question lists what moves rapidly.",
        },
        {
          title: "Defining globalisation as liberalisation",
          body: "Liberalisation is **removing barriers**. It helps globalisation but is not its definition.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxgl-dimensions",
      name: "The many sides of globalisation",
      intuition:
        "Besides trade and money, countries are tied by services, technology and people. A long answer should walk through each.",
      definition:
        "Ways in which countries are linked:\n" +
        "- **Foreign trade** of goods.\n" +
        "- **Services** done in one country for buyers in another.\n" +
        "- **Foreign investment** by MNCs.\n" +
        "- **Technology** moving across borders.\n" +
        "- **People** moving for better income, jobs or education.",
      table: {
        columns: ["Side", "Example from the chapter"],
        rows: [
          {
            cells: ["Trade", "Chinese toys sold in India"],
            noteAmber: "Board 2023 asked why it is multi-dimensional, 2024 and 2025 asked for the definition with examples. Use one case per point.",
            pyqExampleId: "2399a082-7577-40d6-9959-3bd32763e2c0",
          },
          { cells: ["Investment", "Ford's car plant near Chennai"] },
          { cells: ["Services", "Call centres in India for customers abroad"] },
          { cells: ["Technology", "A London magazine designed in Delhi"] },
        ],
      },
      practiceSet: [
        { prompt: "Name a service that India does for companies abroad.", answer: "Any one: call centre work, data entry, accounting, design" },
        { prompt: "Why do people move to another country?", answer: "For better income, better jobs or better education" },
      ],
      selfCheckExample: {
        prompt: "Sort these into trade and investment: India exports rice; a foreign company builds a phone factory here.",
        steps: ["Rice crossing the border is trade.", "Building a factory is investment."],
        answer: "Rice export is foreign trade; the factory is foreign investment",
      },
      pyqExampleId: "2399a082-7577-40d6-9959-3bd32763e2c0",
      traps: [
        {
          title: "A definition with no example",
          body: "\"Explain with examples\" needs named cases such as Ford, Cargill or call centres.",
        },
      ],
    },
  ],
};
