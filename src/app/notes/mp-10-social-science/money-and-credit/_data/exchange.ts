import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_MC_EXCHANGE_NOTE: SubtopicNote = {
  subtopicName: "Money as a Medium of Exchange",
  title: "Money as a Medium of Exchange",
  oneLineDefinition:
    "Money is accepted by everyone in exchange for goods and services, so it removes the need for a double coincidence of wants that barter depends on.",
  whyItMatters:
    "One question, from 2026: a written answer on what money is. A full answer names money as a medium of exchange and says what problem of barter it solves.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtxmc-medium",
      name: "Barter, double coincidence of wants and money",
      intuition:
        "A potter wants rice. Under barter he must find a rice farmer who also wants pots, and that can take days. With money he sells his pots to anyone, then buys rice from any farmer. Money is the bridge between the two deals.",
      definition:
        "- **Barter system:** goods are exchanged directly for goods, without money.\n" +
        "- **Double coincidence of wants:** what one person wants to sell is exactly what the other person wants to buy. Barter cannot work without it.\n" +
        "- **Money** is anything that everyone accepts in exchange for goods and services.\n" +
        "- Money is the **intermediate step**: sell your goods for money first, then use the money to buy what you want. So the need for a double coincidence of wants is gone.\n" +
        "- Because money stands in the middle of every exchange, it is called a **medium of exchange**.",
      formula: {
        label: "Exchange with money",
        latex: "\\text{Goods} \\rightarrow \\text{Money} \\rightarrow \\text{Other goods}",
      },
      authoredExample: {
        prompt: "A weaver wants to buy a bicycle. How does money make this easier than barter? Answer in points.",
        steps: [
          "Under barter, the weaver must find a bicycle seller who also wants cloth. Both wants must match: this is the double coincidence of wants.",
          "With money, the weaver sells cloth to any buyer for money.",
          "Then the weaver pays that money to any bicycle seller, who accepts it whether or not he needs cloth.",
          "Money acts as the step in between, so it is a medium of exchange.",
        ],
        answer: "Money removes the need for a double coincidence of wants, so each sale and purchase can be done separately",
      },
      selfCheckExample: {
        prompt: "Why is barter difficult for a farmer who grows only sugarcane and needs medicines?",
        steps: [
          "The farmer must find a chemist who wants sugarcane.",
          "Such a chemist is hard to find, so the exchange may never happen.",
        ],
        answer: "Barter needs a double coincidence of wants, which rarely happens",
      },
      practiceSet: [
        { prompt: "What is a barter system?", answer: "A system where goods are exchanged directly for goods, without the use of money" },
        { prompt: "Why is money called a medium of exchange?", answer: "Because it acts as the intermediate step in every exchange: goods are sold for money and money is used to buy other goods" },
        { prompt: "Which feature is essential in a barter system?", answer: "Double coincidence of wants" },
      ],
      pyqExampleId: "3018d82d-15cd-4529-8df3-67638a6d064a",
      traps: [
        {
          title: "Defining money as only coins and notes",
          body: "Money is anything generally accepted as a medium of exchange. Coins and notes are one modern form; bank deposits are another.",
        },
        {
          title: "Leaving out the problem money solves",
          body: "A full answer says that money removes the need for a double coincidence of wants. Writing only \"money is used to buy things\" loses marks.",
        },
      ],
    },
  ],
};
