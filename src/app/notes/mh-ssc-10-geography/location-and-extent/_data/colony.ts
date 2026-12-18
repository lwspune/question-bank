import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_GY_LE_COLONY_NOTE: SubtopicNote = {
  subtopicName: "Historical Background of Brazil",
  title: "Historical Background of Brazil: From Portuguese Colony to Growing Economy",
  oneLineDefinition:
    "Brazil was a Portuguese colony for more than three centuries, became independent in 1822, lived under a military government from 1930 to 1985, and is now seen as an important market.",
  whyItMatters:
    "One question, from the board's 2024 paper: a short note on the historical background of Brazil. A short note wants four or five of the book's points, in order.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ssyle-portuguese-rule",
      name: "Brazil's history in the book's points",
      intuition:
        "Brazil's story in the book has four steps: a long colonial rule, early independence, a long military rule, and a recovery that made it a growing economy.",
      definition:
        "**A short note on the historical background of Brazil, in the book's order:**\n" +
        "- For **more than three centuries**, Brazil was under **Portuguese rule**.\n" +
        "- Brazil gained its **independence in 1822**; it celebrates its Independence Day on **September 7**.\n" +
        "- From **1930 to 1985**, for more than half a century, it was under a **populist military government**.\n" +
        "- It has **overcome global financial difficulties in the late 20th century**.\n" +
        "- Brazil is seen as a **contributor to the economic growth of the world** and an **important market in the future**.\n\n" +
        "Two more facts from the book's box: Brazil has a **federal presidential republic** type of government, and the name **'Brazil' comes from 'Pau Brasil', a local wooded tree**.",
      table: {
        columns: ["Stage", "Fact from the book"],
        rows: [
          { cells: ["Colonial rule", "Portuguese, for more than three centuries"], pyqExampleId: "e4956d00-8d9d-44c5-8e82-66e3cc4e4dee", noteAmber: "Board 2024 asked a short note on this." },
          { cells: ["Independence", "1822; Independence Day on September 7"] },
          { cells: ["Military rule", "A populist military government, 1930 to 1985"] },
          { cells: ["Late 20th century", "Overcame global financial difficulties"] },
          { cells: ["Today", "A contributor to world economic growth and an important future market"] },
          { cells: ["Origin of the name", "Pau Brasil, a local wooded tree"] },
        ],
      },
      pyqExampleId: "e4956d00-8d9d-44c5-8e82-66e3cc4e4dee",
      selfCheckExample: {
        prompt: "From where does the name 'Brazil' come?",
        steps: ["The book's box says the name comes from 'Pau Brasil'.", "Pau Brasil is a local wooded tree."],
        answer: "From 'Pau Brasil', a local wooded tree.",
      },
      practiceSet: [
        { prompt: "On which date does Brazil celebrate its Independence Day?", answer: "September 7" },
        { prompt: "What difficulties did Brazil overcome in the late 20th century?", answer: "Global financial difficulties" },
      ],
      traps: [
        {
          title: "Stick to the book's points",
          body: "A short note on Brazil's history is marked on the book's points: Portuguese rule, independence in 1822, military government from 1930 to 1985, recovery from financial difficulties, and its place as a future market. Long stories from outside the book do not add marks.",
        },
      ],
    },
  ],
};
