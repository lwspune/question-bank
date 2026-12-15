import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BS_FK_EXCHANGE_NOTE: SubtopicNote = {
  subtopicName: "Stock Exchange, Trading and SEBI",
  title: "Stock Exchange, Trading and SEBI",
  oneLineDefinition:
    "What a stock exchange does, how shares are bought and sold through a broker and a demat account, and the functions of SEBI.",
  whyItMatters:
    "This page has 7 questions from 2023, 2024 and 2026, 2 EASY and 5 MODERATE. Three ask the order of the steps in trading or in opening a demat account.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetsfk-exchange",
      name: "The stock exchange and SEBI",
      intuition:
        "A stock exchange is the secondary market: the place where existing shares change hands. SEBI watches over it so that investors get a fair deal.",
      definition:
        "- **Stock exchange:** an institution that provides a platform for buying and selling **existing securities**: it is the **secondary market**. New issues are sold in the primary market.\n" +
        "- **Functions:** **providing liquidity and marketability** to existing securities; **pricing of securities**; **safety of transactions**, so the investing public gets a safe and fair deal; **contributing to economic growth**; and **spreading the equity cult**.\n" +
        "- **Settlement:** before the reforms, trades were settled on a **weekly or fortnightly** cycle. **Rolling settlement** on **T+2** (two days after the trade) became compulsory in **2003**, and India moved to **T+1** in **2023**.\n" +
        "- **SEBI** (Securities and Exchange Board of India), set up in **1988** and given statutory powers in **1992**, protects investors and regulates and develops the securities market. **Protective functions:** prohibiting insider trading, checking price rigging, prohibiting fraudulent and unfair trade practices, educating investors, and promoting fair practices. **Regulatory functions:** registering brokers, sub-brokers and other intermediaries, regulating takeover bids, and levying fees. **Developmental functions:** training intermediaries, conducting research, and a flexible approach to market growth.",
      table: {
        columns: ["SEBI function", "Examples"],
        rows: [
          { cells: ["Protective", "Insider trading, price rigging, investor education"] },
          { cells: ["Regulatory", "Registering brokers, takeover bids, fees"] },
          { cells: ["Developmental", "Training intermediaries, research"] },
        ],
      },
      selfCheckExample: {
        prompt: "SEBI runs workshops to teach small investors how to read a company's financial statements. Which kind of function is this?",
        steps: ["Educating investors protects them."],
        answer: "A protective function",
      },
      practiceSet: [
        { prompt: "Is a stock exchange a primary or a secondary market?", answer: "A secondary market" },
        { prompt: "In which year did SEBI get statutory powers?", answer: "1992" },
        { prompt: "On what basis were trades settled before the reforms?", answer: "Weekly or fortnightly" },
      ],
      pyqExampleId: "919e0fd7-ecf3-4753-b023-82cfffa97e7e",
      traps: [
        {
          title: "The exchange trades existing shares",
          body: "A stock exchange does not raise new money for companies; it is where already issued securities change hands.",
        },
        {
          title: "Settlement is now T+1",
          body: "T+2 rolling settlement came in 2003, but India completed its move to T+1 settlement in 2023.",
        },
        {
          title: "Registering intermediaries is regulatory",
          body: "Registering brokers and sub-brokers is a regulatory function of SEBI, not a developmental one.",
        },
        {
          title: "Training is developmental",
          body: "Training intermediaries and conducting research are SEBI's developmental functions.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetsfk-trading",
      name: "Screen-based trading and the demat system",
      intuition:
        "Shares are no longer paper certificates passed by hand. An investor trades through a registered broker on a computer screen, and the shares sit electronically in a demat account.",
      definition:
        "- **Screen-based trading** uses a fully automated, computer-based system: buy and sell orders are matched electronically and anonymously.\n" +
        "- **Trading procedure:** (1) **approach a registered broker** and sign a **broker-client agreement**; (2) **open a demat account**; (3) **place an order** with the broker to buy or sell; the broker issues an **order confirmation slip**; (4) the broker **goes online**, connects to the exchange and **matches the share with the best available price**; (5) the order is **executed electronically**, and the broker issues a **contract note**; (6) the investor pays for or delivers the shares, and settlement follows.\n" +
        "- **Demat account:** shares held in electronic form. The depositories in India are **NSDL** and **CDSL**, and an investor deals with them through a **depository participant (DP)**, such as a bank or broker.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["Demat", "Shares held electronically"] },
          { cells: ["Depository", "NSDL or CDSL, which holds the records"] },
          { cells: ["Depository participant", "The agent, such as a bank or broker"] },
          { cells: ["Contract note", "Record of a trade that was executed"] },
        ],
      },
      selfCheckExample: {
        prompt: "After the broker buys 100 shares for an investor on the exchange, the investor receives a document showing the number of shares, the price and the time of the trade. What is this document?",
        steps: ["It records a trade already executed."],
        answer: "A contract note",
      },
      practiceSet: [
        { prompt: "Name the two depositories in India.", answer: "NSDL and CDSL" },
        { prompt: "Which comes first in trading: opening a demat account or placing an order?", answer: "Opening a demat account" },
        { prompt: "Who issues the order confirmation slip?", answer: "The broker" },
      ],
      pyqExampleId: "9b0cc456-7503-49a7-9d3a-0ec7bfd166ac",
      traps: [
        {
          title: "Confirmation slip versus contract note",
          body: "The order confirmation slip confirms the order was placed; the contract note records the trade once executed.",
        },
        {
          title: "The broker comes first",
          body: "An investor cannot trade directly on the exchange; the first step is to approach a registered broker.",
        },
        {
          title: "Depository versus participant",
          body: "NSDL and CDSL are the depositories; the bank or broker the investor deals with is only a depository participant.",
        },
      ],
    },
  ],
};
