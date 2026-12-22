import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_GL_MEANING_NOTE: SubtopicNote = {
  subtopicName: "What is Globalisation",
  title: "What is Globalisation",
  oneLineDefinition:
    "Globalisation is the process of fast integration, or joining together, of the economies of different countries through the movement of goods, services, capital, technology and people.",
  whyItMatters:
    "1 question: a 2025 MCQ asked what moves between countries as a result of globalisation, with capital, labour and technology as the options and all of these as the answer.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxgl-what-flows",
      name: "What moves between countries",
      intuition:
        "Picture the countries of the world as rooms in one big house. Earlier the doors were mostly shut. Globalisation opens the doors, so goods, money, machines, know-how and even people can pass from one room to another.",
      definition:
        "- **Globalisation** is the process of rapid integration or interconnection between countries.\n" +
        "- It happens mainly through **more foreign trade** (buying and selling goods across borders) and **more foreign investment** (companies putting money into land, factories and machines in other countries).\n" +
        "- **Multinational corporations (MNCs)** play the biggest part, because they spread production over many countries.\n" +
        "- Five things can move: **goods, services, capital (investment), technology and people (labour)**.\n" +
        "- People move for better jobs, better income or better education. But this movement has **not grown much**, because countries put many restrictions on it.",
      table: {
        columns: ["What moves", "An example"],
        rows: [
          { cells: ["Goods", "Toys made in one country sold in the markets of another"] },
          { cells: ["Services", "A call centre in India answering customers in another country"] },
          { cells: ["Capital", "A foreign company buying land and machines to set up a factory in India"] },
          { cells: ["Technology", "New machines and production methods shared by a foreign partner"] },
          {
            cells: ["Labour", "Engineers and nurses going abroad for work"],
            noteAmber: "Board 2025 asked what flows between countries under globalisation: capital, labour and technology, so all of these.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "What do you mean by globalisation? Write two lines.",
        steps: [
          "Line 1: Globalisation is the process of rapid integration of the economies of different countries.",
          "Line 2: It takes place through greater foreign trade and foreign investment, so that goods, services, capital, technology and people move between countries.",
        ],
        answer: "Rapid integration of countries' economies through foreign trade and foreign investment.",
      },
      practiceSet: [
        { prompt: "Name the two main ways through which countries get linked in globalisation.", answer: "Foreign trade and foreign investment" },
        { prompt: "Which companies play the biggest role in globalisation?", answer: "Multinational corporations (MNCs)" },
        { prompt: "Why has the movement of people between countries not grown much?", answer: "Because countries put many restrictions on people coming in" },
      ],
      pyqExampleId: "ff2a431b-88eb-4dac-a603-6f035db9bf01",
      traps: [
        {
          title: "Picking only one flow",
          body: "When the options are capital, labour and technology and the last option is \"all of these\", choose all of these. Globalisation moves every one of them, not just money.",
        },
        {
          title: "Thinking people move as freely as goods",
          body: "Labour is one of the flows, but it is the most restricted. Goods, services and capital have moved far more than people.",
        },
        {
          title: "Calling it only foreign trade",
          body: "Trade alone is half the answer. A full meaning names both foreign trade and foreign investment, and the role of MNCs.",
        },
      ],
    },
  ],
};
