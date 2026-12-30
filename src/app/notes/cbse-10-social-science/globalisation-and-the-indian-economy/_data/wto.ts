import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_GL_WTO_NOTE: SubtopicNote = {
  subtopicName: "World Trade Organisation",
  title: "The World Trade Organisation: Free Trade, but Fair?",
  oneLineDefinition:
    "The World Trade Organisation aims to liberalise international trade by making rules and seeing that countries obey them.",
  whyItMatters:
    "5 questions, one of them from a board paper (2022), which asked about the debate in the organisation on behalf of developing countries. The rest are textbook questions on its aim and on fairer trade.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctxgl-wto-aim",
      name: "Aim and membership",
      intuition:
        "Countries agree on rules for trade, and one body keeps watch that the rules are followed.",
      definition:
        "- The **World Trade Organisation (WTO)** aims to **liberalise international trade**.\n" +
        "- It was started at the **initiative of the developed countries**.\n" +
        "- It **sets rules** on international trade and sees that they are **obeyed**.\n" +
        "- About **160 countries** are members.\n" +
        "- Developed countries want developing ones to open trade and investment so that their firms can sell and set up there.",
      table: {
        columns: ["Point", "Answer"],
        rows: [
          { cells: ["Aim", "To liberalise international trade"] },
          {
            cells: ["Who started it", "Developed countries"],
            noteAmber: "The book's fill in the blanks: developed, liberalise, international trade, obeyed, free and fair, removed their barriers.",
            pyqExampleId: "ffbcea26-74e9-477f-a644-3efadd26f6a4",
          },
          { cells: ["Members", "About 160 countries"] },
          { cells: ["Work", "Makes trade rules and checks that they are followed"] },
        ],
      },
      practiceSet: [
        { prompt: "What does WTO stand for?", answer: "World Trade Organisation" },
        { prompt: "About how many countries are members?", answer: "About 160" },
        { prompt: "What should developing countries ask for in return for opening up?", answer: "That developed countries remove their own unfair barriers and support" },
      ],
      selfCheckExample: {
        prompt: "A developing country opens its market to a developed country's goods. What should it ask for in return?",
        steps: ["The developed country should remove barriers it has kept.", "It should stop unfair support to its own producers."],
        answer: "Free and fair trade, with the same rules for both",
      },
      pyqExampleId: "ffbcea26-74e9-477f-a644-3efadd26f6a4",
      traps: [
        {
          title: "Calling WTO a lender",
          body: "The WTO makes trade **rules**. It does not lend money in this chapter.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxgl-wto-debate",
      name: "The unfair trade debate",
      intuition:
        "Rules said to free trade for all can be applied unevenly, and farming shows it best.",
      definition:
        "- In practice developed countries have **unfairly retained trade barriers**, while WTO rules have **forced developing countries** to remove theirs.\n" +
        "- In the **US**, agriculture is **1 per cent of GDP** and **0.5 per cent of employment**.\n" +
        "- Yet US farmers get **huge sums** from the government for production and exports, so they sell at **abnormally low prices** abroad and hurt farmers elsewhere.\n" +
        "- Developing countries ask for **fairer rules** and can act together.",
      authoredExample: {
        prompt: "A rich country pays its cotton growers so that they can sell cheaply abroad. How does this affect a cotton farmer in a developing country?",
        steps: [
          "Cheap foreign cotton enters his market or competes with his exports.",
          "He cannot lower his price so far, as he has no such support.",
          "He sells less or earns less, though his government has already cut barriers under WTO rules.",
          "His country can argue at the WTO for the support to end.",
        ],
        answer: "The paid support lets cheap produce hurt his income, so trade is free but not fair",
      },
      selfCheckExample: {
        prompt: "Is help to make environment friendly goods the same as paying farmers to dump cheap produce abroad?",
        steps: ["The first changes what is produced for a good purpose.", "The second lets surplus push down prices in other countries."],
        answer: "No: the harm to others is what makes the second unfair",
      },
      practiceSet: [
        { prompt: "What share of US employment is in agriculture?", answer: "0.5 per cent" },
        { prompt: "Name a developed country whose farm support the book discusses.", answer: "The United States" },
      ],
      pyqExampleId: "94d0dfeb-91fd-461c-afa4-d8d36901121d",
      traps: [
        {
          title: "Saying WTO rules favour developing countries",
          body: "The book says developing countries were **made to cut barriers** while developed countries kept some.",
        },
      ],
    },
  ],
};
