import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_GL_WTO_NOTE: SubtopicNote = {
  subtopicName: "World Trade Organisation",
  title: "World Trade Organisation",
  oneLineDefinition:
    "The World Trade Organisation (WTO) aims to liberalise international trade: it sets rules for trade between countries and sees that they are obeyed.",
  whyItMatters:
    "1 question: a one-sentence answer in 2024 asked the aim of the WTO. The same facts also serve a longer answer on whether trade under the WTO is fair.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxgl-wto-aim",
      name: "The WTO: its aim and its fairness",
      intuition:
        "Think of the WTO as a referee for world trade whose job is to keep the field open. The trouble the book points out is that the strong teams keep their own walls while making the weaker ones pull theirs down.",
      definition:
        "- **Aim:** to **liberalise international trade**, that is, to remove barriers so trade between countries is free.\n" +
        "- It was **started at the initiative of developed countries**. It sets **rules for international trade** and sees that these rules are obeyed.\n" +
        "- About **160 countries** are members.\n" +
        "- **In practice trade is not fair.** WTO rules have forced developing countries to remove trade barriers, but developed countries have unfairly kept theirs.\n" +
        "- The book's example: in the US, agriculture is only 1 per cent of GDP and 0.5 per cent of total employment, yet US farmers get huge sums from their government. So they sell farm goods abroad at very low prices, and farmers in other countries suffer.",
      table: {
        columns: ["Point", "What the book says"],
        rows: [
          { cells: ["Aim", "Liberalise international trade"] },
          { cells: ["Started by", "The initiative of developed countries"] },
          { cells: ["Work", "Makes rules for international trade and sees they are obeyed"] },
          { cells: ["Members", "About 160 countries"] },
          { cells: ["The complaint", "Developing countries removed barriers; developed countries kept theirs and still pay their farmers"] },
        ],
      },
      practiceSet: [
        { prompt: "At whose initiative was the WTO started?", answer: "Developed countries" },
        { prompt: "About how many countries are members of the WTO?", answer: "About 160" },
        { prompt: "Why do developing countries say trade under the WTO is not fair?", answer: "They removed trade barriers as WTO rules asked, but developed countries kept their barriers and still give their farmers vast sums of money" },
      ],
      pyqExampleId: "47c03932-2706-437d-a17a-a2f1a2d8ee13",
      traps: [
        {
          title: "Saying the WTO protects home producers",
          body: "The WTO works to REMOVE trade barriers. Protecting home producers with barriers is what a government did before liberalisation, the opposite of the WTO's aim.",
        },
        {
          title: "WTO started by developing countries",
          body: "It was started at the initiative of developed countries. Developing countries are the ones now asking for fairer rules.",
        },
      ],
    },
  ],
};
