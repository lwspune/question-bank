import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_XIE_TRADE_NOTE: SubtopicNote = {
  subtopicName: "International Trade and Finance",
  title: "International Trade and Finance",
  oneLineDefinition:
    "How India rewards exporters and how much foreign ownership each sector allows, and the figures for reserves, remittances and the rupee that recent reports gave.",
  whyItMatters:
    "Five questions in the bank, all from shifts of March 2026: four moderate and one hard. Three of the five ask a figure or a ruling from a recent report, so learn each number with its year and its source.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbxietr-exports",
      name: "Export rewards and FDI limits",
      intuition:
        "The government pays exporters back in a form they can use to settle duties, and it decides, sector by sector, how much of an Indian business a foreigner may own.",
      definition:
        "Export rewards:\n" +
        "- **MEIS** (Merchandise Exports from India Scheme, Foreign Trade Policy 2015-20) paid a share of the export value as **Duty Credit Scrips**. A scrip is **freely transferable** and pays customs and other duties; it is not cash.\n" +
        "- **SEIS** did the same for **services** exports.\n" +
        "- **RoDTEP** replaced MEIS from 1 January 2021; it refunds taxes hidden in the cost of exported goods.\n\n" +
        "FDI routes:\n" +
        "- **Automatic route**: no prior approval is needed.\n" +
        "- **Government route**: the investment needs the government's approval first.",
      table: {
        columns: ["Sector", "FDI limit", "Route"],
        rows: [
          { cells: ["Multi-brand retail", "51%", "Government"] },
          { cells: ["Single-brand retail", "100%", "Automatic"] },
          { cells: ["Defence", "74%", "Automatic (more with approval)"] },
          { cells: ["E-commerce marketplace", "100%", "Automatic"] },
        ],
        caption: "MEIS rewards came as Duty Credit Scrips, which an exporter could sell to another firm.",
      },
      pyqExampleId: "889c7697-985a-4cd3-a8aa-d097e0d50896",
      selfCheckExample: {
        prompt: "A foreign company wants to own the whole of a single-brand clothing chain in India. Is that allowed, and by which route?",
        steps: ["Single-brand retail is open to 100% FDI.", "That 100% comes under the automatic route."],
        answer: "Yes: 100% under the automatic route.",
      },
      practiceSet: [
        { prompt: "Which scheme replaced MEIS from 1 January 2021?", answer: "RoDTEP" },
        { prompt: "Up to what share is FDI in defence allowed under the automatic route?", answer: "74%" },
        { prompt: "What does the government route for FDI mean?", answer: "The investment needs the government's approval first" },
        { prompt: "Which scheme gave Duty Credit Scrips to services exporters?", answer: "SEIS" },
      ],
      traps: [
        {
          title: "51 is multi-brand, 100 is single-brand",
          body: "**Multi-brand** retail allows FDI only up to **51%**, and only with approval. **Single-brand** retail allows **100%**. Options swap the two numbers.",
        },
        {
          title: "A scrip is not a cash voucher",
          body: "A **Duty Credit Scrip** pays duties and can be sold to another firm. It is not cash, it is not an export tax rebate and it gives no shares in any company.",
        },
        {
          title: "Automatic means no prior approval",
          body: "Under the **automatic route** the investor only informs the RBI afterwards. The **government route** is the one that needs approval first.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbxietr-reserves",
      name: "Reserves, remittances and the rupee",
      intuition:
        "Money that comes into India from abroad is counted in one of two accounts, and the reserves the RBI holds show how safe the country is if that money stops. These questions ask a recent figure, so learn it with its year.",
      definition:
        "The balance of payments has two parts:\n" +
        "- The **current account**: trade in goods and services, income, and **private transfers**, which are the **remittances** Indians abroad send home.\n" +
        "- The **capital account**: FDI, portfolio investment and loans.\n\n" +
        "Figures to learn:\n" +
        "- The **Economic Survey 2024-25**: foreign exchange reserves of about **USD 640 billion** at the end of December 2024, enough for about **90%** of the external debt and about **10.9 months** of imports.\n" +
        "- **Remittances in 2024-25**: a record **135.46 billion dollars** (RBI), about 14% more than in 2023-24. India receives more remittances than any other country.\n\n" +
        "The exchange rate:\n" +
        "- The **IMF** classifies how each member's exchange rate really behaves. In **2025** it moved India from a **stabilized arrangement** to a **crawl-like arrangement**.\n" +
        "- The **RBI** holds and manages India's reserves.",
      table: {
        columns: ["Measure", "Figure or fact", "Source"],
        rows: [
          { cells: ["Reserves, end of December 2024", "About USD 640 billion", "Economic Survey 2024-25"] },
          { cells: ["Share of external debt covered", "About 90%", "Economic Survey 2024-25"], pyqExampleId: "6af4ce50-1ecf-4a7f-8dea-264ce06fe690" },
          { cells: ["Months of imports covered", "About 10.9", "Economic Survey 2024-25"] },
          { cells: ["Remittances, 2024-25", "135.46 billion dollars, a record", "RBI"], pyqExampleId: "72dbd903-cb1d-4b37-9d99-2cf1fb943296" },
          { cells: ["India's exchange rate regime, 2025", "Crawl-like arrangement", "IMF"] },
        ],
      },
      pyqExampleId: "f071f8b1-67b7-4989-9f34-3c320dee1584",
      selfCheckExample: {
        prompt: "Indian nurses working in the Gulf send part of their pay home. In which account of the balance of payments is this money recorded?",
        steps: ["Money sent home by workers abroad is a remittance, a private transfer.", "Private transfers belong to the current account, not to the capital account."],
        answer: "The current account.",
      },
      practiceSet: [
        { prompt: "About how many months of imports could India's reserves pay for at the end of December 2024?", answer: "About 10.9 months" },
        { prompt: "Which country receives the most remittances in the world?", answer: "India" },
        { prompt: "Is FDI recorded in the current account or the capital account?", answer: "The capital account" },
        { prompt: "Which institution holds and manages India's foreign exchange reserves?", answer: "The Reserve Bank of India" },
      ],
      traps: [
        {
          title: "90% of debt, not 90 months",
          body: "At the end of December 2024 the reserves covered about **90%** of the **external debt** and about **10.9 months** of **imports**. Keep each number with its measure.",
        },
        {
          title: "Remittances are current account",
          body: "Money sent home by workers is a **private transfer** in the **current account**. FDI and loans are the **capital account**.",
        },
        {
          title: "The record belongs to 2024-25",
          body: "The record of **135.46 billion dollars** is for **2024-25**. The year before was about 118.7 billion dollars, so a figure near that is the older year, not the record.",
        },
      ],
    },
  ],
};
