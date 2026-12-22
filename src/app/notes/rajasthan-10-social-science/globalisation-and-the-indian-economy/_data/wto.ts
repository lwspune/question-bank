import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_GL_WTO_NOTE: SubtopicNote = {
  subtopicName: "World Trade Organisation",
  title: "World Trade Organisation",
  oneLineDefinition:
    "The World Trade Organisation aims to liberalise international trade: it lays down rules for trade between countries and sees that they are obeyed.",
  whyItMatters:
    "2 questions. A 2024 written question asked for any two main functions of the WTO, and a 2025 one-line answer asked its main aim.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxgl-wto-rules",
      name: "The WTO: aim, functions and the question of fairness",
      intuition:
        "A referee writes the rules of a match and makes sure both teams keep them. The WTO is meant to do that for world trade. The book's question is whether the referee treats the big teams and the small teams alike.",
      definition:
        "- Some very powerful international organisations say **all barriers** to foreign trade and investment are harmful and trade should be **free**.\n" +
        "- The **WTO** is one such organisation. **Its aim is to liberalise international trade.**\n" +
        "- It was started at the initiative of the **developed countries**. About **160 countries** are currently its members.\n" +
        "- In practice, the **developed countries have unfairly kept their trade barriers**, while WTO rules have forced the **developing countries** to remove theirs. The debate on trade in **agricultural products** is an example.",
      table: {
        columns: ["What the WTO does", "In the book's words"],
        rows: [
          {
            cells: ["Its aim", "To liberalise international trade"],
            noteAmber: "Board 2025 asked the main aim of the WTO.",
            pyqExampleId: "486f4a43-c210-497b-9935-fa962c9b1975",
          },
          { cells: ["Function 1", "Establishes rules regarding international trade"], noteAmber: "Board 2024 asked for any two functions." },
          { cells: ["Function 2", "Sees that these rules are obeyed"] },
        ],
      },
      selfCheckExample: {
        prompt: "At whose initiative was the WTO started?",
        steps: ["The book says it began at the initiative of one group of countries.", "That group is the developed countries."],
        answer: "The developed countries.",
      },
      practiceSet: [
        { prompt: "About how many countries are members of the WTO?", answer: "About 160" },
        {
          prompt: "Why do developing countries say the WTO's working is unfair?",
          answer: "Because WTO rules forced them to remove trade barriers, while the developed countries have unfairly kept their own.",
        },
      ],
      pyqExampleId: "486f4a43-c210-497b-9935-fa962c9b1975",
      traps: [
        {
          title: "The WTO puts up barriers",
          body: "Its aim is the opposite: to liberalise trade, that is, to remove barriers. It frames rules and sees they are obeyed.",
        },
        {
          title: "The WTO treats all countries alike",
          body: "It is supposed to allow free trade for all, but the book says developed countries have unfairly kept their barriers while developing countries were made to remove theirs. Farm trade is the example.",
        },
      ],
    },
  ],
};
