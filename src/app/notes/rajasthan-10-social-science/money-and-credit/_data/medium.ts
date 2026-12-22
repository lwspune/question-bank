import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_MC_MEDIUM_NOTE: SubtopicNote = {
  subtopicName: "Money as a Medium of Exchange",
  title: "Money as a Medium of Exchange: From Barter to Coins",
  oneLineDefinition:
    "Money stands in the middle of every exchange, so nobody has to find a person who wants exactly what they have; before coins, India used grains and cattle as money.",
  whyItMatters:
    "3 questions, all one-mark parts: a blank on the barter system in 2023, an MCQ in 2025 on the metals Indian coins were made of (gold, silver and copper, so all of these), and a one-line answer in 2026 on what was used as money before coins (grains and cattle).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxmc-barter",
      name: "Barter and the double coincidence of wants",
      intuition:
        "A potter wants rice. Under barter he must find a rice grower who also wants pots, at the same time. With money he simply sells the pots to anyone and buys rice from anyone.",
      definition:
        "- **Barter system:** goods are exchanged directly for other goods, **without the use of money**.\n" +
        "- **Double coincidence of wants:** what one person wants to sell is exactly what the other wants to buy, and the other way round. In barter, this is an **essential feature**, and it is hard to find.\n" +
        "- Money removes this need. It is the **intermediate step**: you sell your good for money to anyone, and with that money you buy what you want from anyone else.\n" +
        "- Because money acts as the intermediate in exchange, it is called a **medium of exchange**.",
      table: {
        columns: ["Point", "Barter system", "Exchange with money"],
        rows: [
          {
            cells: ["How goods change hands", "Goods for goods, with no money", "Goods for money, then money for goods"],
            noteAmber: "Board 2023 asked the blank: in the barter system goods are exchanged without money.",
            pyqExampleId: "578fe84a-eb1c-4447-8ca4-c649c6c90e3a",
          },
          { cells: ["Double coincidence of wants", "Needed every time", "Not needed"] },
          { cells: ["Finding a partner", "Must find someone who wants your good AND has the good you want", "Any buyer will do; any seller will do"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the name for the condition in which each person wants what the other has to sell?", answer: "Double coincidence of wants" },
        { prompt: "Why is money called a medium of exchange?", answer: "Because it acts as the intermediate in the exchange of goods" },
        { prompt: "A tailor wants wheat but the wheat farmer wants a bicycle, not clothes. Can they barter?", answer: "No. There is no double coincidence of wants" },
      ],
      selfCheckExample: {
        prompt: "How does money solve the problem of double coincidence of wants? Use the example of a weaver who wants milk.",
        steps: [
          "Under barter, the weaver must find a milkman who wants cloth, which may take a long time.",
          "With money, the weaver sells cloth to any buyer for money.",
          "He then buys milk from any milkman with that money, whatever the milkman needs.",
        ],
        answer: "Money is the step in between: the weaver sells cloth for money and buys milk with it, so no double coincidence is needed",
      },
      pyqExampleId: "578fe84a-eb1c-4447-8ca4-c649c6c90e3a",
      traps: [
        {
          title: "Spelling or naming the barter system",
          body: "The direct exchange of goods without money is the barter system. Do not write \"exchange system\" or \"trade system\".",
        },
        {
          title: "Half a definition of double coincidence",
          body: "Both sides must want what the other has. If only one side wants the other's good, there is no double coincidence.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxmc-early-money",
      name: "What India used as money: grains, cattle, metal coins, paper",
      intuition:
        "Money has changed its form many times. First it was things people used every day, then coins of precious metal, and now notes and coins that are worth nothing in themselves.",
      definition:
        "- Before coins came in, many kinds of objects were used as money. From the very early ages, **Indians used grains and cattle as money**.\n" +
        "- Then came **metallic coins of gold, silver and copper**. This phase lasted well into the last century.\n" +
        "- **Modern currency** (paper notes and coins) is **not made of precious metal** and is not an object of everyday use. It has no use of its own.\n" +
        "- It is still accepted because it is **authorised by the government**. (The next page explains this.)",
      table: {
        columns: ["Stage", "What was used as money", "Useful in itself?"],
        rows: [
          {
            cells: ["Before coins", "Grains and cattle", "Yes, people ate grain and kept cattle"],
            noteAmber: "Board 2026 asked what was used as money before coins: grains and cattle.",
            pyqExampleId: "ae14f771-51da-48bd-9a82-39a8b21c0b8b",
          },
          {
            cells: ["Metal coins", "Coins of gold, silver and copper", "Yes, the metal had value"],
            noteAmber: "Board 2025 asked which metals: the answer was all of these, gold, silver and copper.",
            pyqExampleId: "0af56027-6185-41a1-b8e7-039a46cdabba",
          },
          { cells: ["Modern currency", "Paper notes and coins", "No, it has no use of its own"] },
        ],
      },
      practiceSet: [
        { prompt: "Until when did the phase of gold, silver and copper coins continue?", answer: "Well into the last century" },
        { prompt: "Is modern currency made of precious metal?", answer: "No" },
        { prompt: "Why is modern currency accepted though it has no use of its own?", answer: "Because it is authorised by the government of the country" },
      ],
      selfCheckExample: {
        prompt: "Give two ways in which modern currency is different from the money used in early India.",
        steps: [
          "Early money was grains and cattle, or coins of gold, silver and copper; modern currency is not made of precious metal.",
          "Grain and cattle were things of everyday use; modern currency has no use of its own.",
        ],
        answer: "Modern currency is not made of precious metal and has no use of its own, unlike grain, cattle and metal coins",
      },
      pyqExampleId: "ae14f771-51da-48bd-9a82-39a8b21c0b8b",
      traps: [
        {
          title: "Picking only one metal",
          body: "Indian coins were made of gold, silver AND copper. If \"All of these\" is an option and all three metals are listed, choose it.",
        },
        {
          title: "Writing coins for \"before coins\"",
          body: "Before coins, the book names grains and cattle. Metal coins came after them.",
        },
        {
          title: "Thinking a note has value of its own",
          body: "A paper note is worth something only because the government authorises it, not because of the paper.",
        },
      ],
    },
  ],
};
