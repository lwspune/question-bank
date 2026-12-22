import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_MC_EXCHANGE_NOTE: SubtopicNote = {
  subtopicName: "Money as a Medium of Exchange",
  title: "Money as a Medium of Exchange",
  oneLineDefinition:
    "Money is anything that people generally accept in exchange for goods and services; it ends the trouble of barter and also measures, stores and carries value.",
  whyItMatters:
    "4 questions, the most of any page. The 2024 paper asked which countries use the rupee; 2025 asked the primary function of money; 2026 asked the characteristics of money in an MCQ and, in a long answer, what money is and its economic importance.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxmc-barter-importance",
      name: "From barter to money, and why money matters",
      intuition:
        "A farmer with rice who wants shoes must find a shoemaker who wants rice at that very moment. That is hard luck most days. Money solves it: sell the rice to anyone, then buy shoes from anyone.",
      definition:
        "- **Barter system:** goods are exchanged directly for goods, without money.\n" +
        "- Barter needs a **double coincidence of wants**: what one person wants to sell is exactly what the other wishes to buy, at the same time. This rarely happens.\n" +
        "- **Money** is anything generally accepted as a **medium of exchange** and a **measure of value**. Money acts as the **intermediate** in exchange, so the double coincidence is not needed.\n" +
        "- Long ago Indians used **grains and cattle** as money, then **gold, silver and copper coins**, and now paper notes, coins and bank deposits.\n" +
        "- **Economic importance of money:**\n" +
        "- It removes the difficulties of barter and makes buying and selling easy.\n" +
        "- It measures the value of every good, so prices can be compared.\n" +
        "- It lets people save and store value for the future.\n" +
        "- It makes loans, credit and payments at a later date possible.\n" +
        "- It helps production, trade and investment, and so the growth of the economy.",
      table: {
        columns: ["Barter", "Money"],
        rows: [
          { cells: ["Needs a double coincidence of wants", "No double coincidence needed"] },
          { cells: ["No common measure of value", "Every good gets a price"] },
          { cells: ["Goods like grain rot and are hard to store", "Value can be saved easily"] },
          {
            cells: ["Loans are hard to settle", "Loans and later payments are easy"],
            noteAmber: "Board 2026 asked what money is and its economic importance.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "What is the double coincidence of wants? Give an example.",
        steps: [
          "It means both parties must want what the other has, at the same time.",
          "Example: a weaver with cloth who wants wheat must find a farmer with wheat who wants cloth.",
          "Without such a match, barter cannot take place.",
        ],
        answer: "Both sides wanting each other's goods at once, as the weaver and the farmer must.",
      },
      practiceSet: [
        { prompt: "What is the barter system?", answer: "The direct exchange of goods for goods without the use of money" },
        { prompt: "Name two things Indians used as money in very early times.", answer: "Grains and cattle" },
        { prompt: "Why is money called an intermediate in exchange?", answer: "It stands between the sale of one good and the purchase of another, so the two need not happen with the same person" },
      ],
      pyqExampleId: "7324c7ea-8fbf-4857-b0b3-fb0d317231dc",
      traps: [
        {
          title: "Defining money as only notes and coins",
          body: "Money is anything generally accepted in exchange. Notes and coins are examples; bank deposits are money too.",
        },
        {
          title: "Importance written as one line",
          body: "A long answer on importance needs four or five separate points, each on its own line: easy exchange, measure of value, saving, loans, growth.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxmc-functions",
      name: "Primary and secondary functions of money",
      intuition:
        "Money's two main jobs come first: it is used to buy and sell, and it puts a price on everything. Its other jobs, keeping value safe for later or sending it far away, come after these.",
      definition:
        "- **Primary (main) functions:**\n" +
        "- **Medium of exchange:** money is used to buy and sell goods and services.\n" +
        "- **Measure of value:** the value of every good is stated in money, as its price.\n" +
        "- **Secondary functions:**\n" +
        "- **Store of value:** money can be saved and used later.\n" +
        "- **Standard of deferred payment:** loans and payments due in future can be settled in money.\n" +
        "- **Transfer of value:** money can be sent from one person or place to another.",
      table: {
        columns: ["Function", "Type", "Meaning"],
        rows: [
          {
            cells: ["Medium of exchange", "Primary", "Used to buy and sell"],
            noteAmber: "Board 2025 asked the primary function of money: medium of exchange.",
          },
          { cells: ["Measure of value", "Primary", "Every good gets a price"] },
          { cells: ["Store of value", "Secondary", "Saving for later"] },
          { cells: ["Standard of deferred payment", "Secondary", "Settling future payments and loans"] },
          { cells: ["Transfer of value", "Secondary", "Sending value to another person or place"] },
        ],
      },
      selfCheckExample: {
        prompt: "A shopkeeper writes a price of Rs 40 on a box of pencils. Which function of money does this show?",
        steps: [
          "The price tells the value of the pencils in money.",
          "Stating value in money is the measure of value.",
        ],
        answer: "Measure of value, a primary function.",
      },
      practiceSet: [
        { prompt: "Name the two primary functions of money.", answer: "Medium of exchange and measure of value" },
        { prompt: "A father sends money to his son studying in another city. Which function of money is this?", answer: "Transfer of value" },
        { prompt: "Is store of value a primary or a secondary function?", answer: "Secondary" },
      ],
      pyqExampleId: "99fedb42-2aa8-440b-83de-b1e618cc1b5f",
      traps: [
        {
          title: "Store of value as primary",
          body: "Store of value is a secondary function. When the options pair it with medium of exchange as \"both\", the pair is wrong.",
        },
        {
          title: "Transfer of value as the main job",
          body: "Sending money is useful, but it is a secondary function. The first job of money is to act as a medium of exchange.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxmc-features-rupee",
      name: "Features of money and the rupee",
      intuition:
        "A piece of paper with no use of its own buys food and clothes because everyone agrees to accept it and the law says no one may refuse it.",
      definition:
        "- **General acceptability:** everyone accepts it in payment.\n" +
        "- **Legal tender:** it is authorised by the government, and the law says it **cannot be refused** in settling payments. No one in India can legally refuse a payment in rupees.\n" +
        "- **Medium of exchange:** it is used to buy and sell.\n" +
        "- Good money is also easy to carry, lasts long and can be divided into small parts.\n" +
        "- In India the **Reserve Bank of India** issues currency notes on behalf of the central government. No other person or organisation may issue currency.\n" +
        "- **The rupee** is the name of the currency of **India, Nepal, Pakistan and Sri Lanka**.",
      table: {
        columns: ["Feature", "What it means"],
        rows: [
          {
            cells: ["General acceptability", "Accepted by all"],
            noteAmber: "Board 2026 asked the characteristics of money: all three options, so all of these.",
          },
          { cells: ["Legal tender", "Backed by law, cannot be refused"] },
          { cells: ["Medium of exchange", "Used for buying and selling"] },
          {
            cells: ["Rupee", "Currency of India, Nepal, Pakistan and Sri Lanka"],
            noteAmber: "Board 2024 asked which countries use the rupee: all of these.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Why is a currency note accepted though the paper itself is of no use?",
        steps: [
          "The currency is authorised by the government of the country.",
          "The law makes the rupee legal tender, so no one in India can refuse it in payment.",
          "So everyone accepts it as a medium of exchange.",
        ],
        answer: "Because the government authorises it and the law makes it legal tender.",
      },
      practiceSet: [
        { prompt: "Who issues currency notes in India?", answer: "The Reserve Bank of India, on behalf of the central government" },
        { prompt: "What is meant by legal tender?", answer: "Money backed by law, which cannot be refused in payment" },
      ],
      pyqExampleId: "1a8f699a-2021-4da2-91a0-c94155e3fe89",
      traps: [
        {
          title: "Only India uses the rupee",
          body: "Nepal, Pakistan and Sri Lanka also call their currency the rupee. When all three are options with \"all of these\", pick all of these.",
        },
        {
          title: "Any bank can print notes",
          body: "Only the Reserve Bank of India issues currency notes, on behalf of the central government.",
        },
      ],
    },
  ],
};
