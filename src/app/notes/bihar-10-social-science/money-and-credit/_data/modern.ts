import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_MC_MODERN_NOTE: SubtopicNote = {
  subtopicName: "Modern Forms of Money",
  title: "Modern Forms of Money",
  oneLineDefinition:
    "Modern money is currency (paper notes and coins) and deposits in banks, and an asset is more liquid the faster it can be turned into this money.",
  whyItMatters:
    "1 question: a 2025 MCQ asked which asset has the least liquidity, with currency, a bond, real estate and a bank deposit as the options.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxmc-deposits-liquidity",
      name: "Currency, deposits and liquidity",
      intuition:
        "Cash in your pocket can be spent this minute. Money in a bank takes a short visit or a cheque. A house can take months to sell. How quickly something turns into spendable money is its liquidity.",
      definition:
        "- **Currency:** paper notes and coins. Unlike old money of gold or grain, modern currency has no use of its own; it is accepted because the government authorises it.\n" +
        "- **Demand deposits:** money people keep in bank accounts that can be **withdrawn on demand**. Banks also pay some interest on them.\n" +
        "- A **cheque** is a paper instructing the bank to pay a fixed amount from the account holder's account to the person named on it. Because demand deposits can be paid by cheque, they work as money.\n" +
        "- **Liquidity** is how easily and quickly an asset can be turned into cash without loss.\n" +
        "- From most liquid to least liquid: **currency, bank deposit, bond, land and buildings (real estate)**.",
      table: {
        columns: ["Asset", "Liquidity", "Why"],
        rows: [
          { cells: ["Currency", "Highest", "It is cash itself"] },
          { cells: ["Bank deposit", "Very high", "Can be withdrawn on demand or paid by cheque"] },
          { cells: ["Bond", "Medium", "Must be sold first, which takes some time"] },
          {
            cells: ["Real estate (land, buildings)", "Lowest", "Finding a buyer can take months"],
            noteAmber: "Board 2025 asked which asset has the least liquidity: real estate.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Why are demand deposits counted as money?",
        steps: [
          "They can be withdrawn from the bank whenever the depositor asks.",
          "Payments can be made from them directly by cheque, without cash.",
          "So they are widely accepted as a means of payment, like currency.",
        ],
        answer: "They can be drawn on demand and used for payment by cheque.",
      },
      practiceSet: [
        { prompt: "What are the two modern forms of money?", answer: "Currency and deposits with banks" },
        { prompt: "What is a cheque?", answer: "A paper instructing the bank to pay a fixed amount from the account holder's account to the person named" },
        { prompt: "What is meant by liquidity of an asset?", answer: "How easily and quickly it can be turned into cash without loss" },
      ],
      pyqExampleId: "3543b71e-06d9-4d8a-b75d-4312433a4b40",
      traps: [
        {
          title: "Reading least as most",
          body: "The question asks the LEAST liquid. Currency is the most liquid, so it is the wrong pick; real estate is the least.",
        },
        {
          title: "High value means high liquidity",
          body: "A house may be worth a lot, but it is slow to sell. Liquidity is about speed of turning into cash, not about value.",
        },
        {
          title: "Demand deposits are not money",
          body: "They are money in the modern sense, because they can be withdrawn on demand and paid by cheque.",
        },
      ],
    },
  ],
};
