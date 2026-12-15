import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BS_FM_DECISIONS_NOTE: SubtopicNote = {
  subtopicName: "Financial Decisions, Planning and Capital Needs",
  title: "Financial Decisions, Planning and Capital Needs",
  oneLineDefinition:
    "The aim of financial management, its three decisions, financial planning, and what decides a firm's fixed and working capital.",
  whyItMatters:
    "This page has 11 questions from every year 2023 to 2026, all EASY. Four of the 2025 questions came from one case about a renewable energy company.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetsfm-decisions",
      name: "Aim and decisions of financial management",
      intuition:
        "Financial management is about getting money, using it well and deciding what to do with the profit. Every choice is judged by one test: does it make the owners richer?",
      definition:
        "- **Financial management** is concerned with the optimal procurement as well as the usage of finance, choosing the best investment and financing alternatives by weighing their **costs and benefits**.\n" +
        "- **Objective:** the primary aim is to **maximise shareholders' wealth**, which is reflected in the **market price of the shares**.\n" +
        "- **Investment decision:** how the firm's funds are invested in different assets. Long-term investment decisions are **capital budgeting decisions**; short-term ones are working capital decisions.\n" +
        "- **Financing decision:** how much finance is raised from which long-term sources, that is, the mix of **debt and equity**.\n" +
        "- **Dividend decision:** how much of the profit is **distributed** to shareholders and how much is **retained** in the business. Its factors include the **amount and stability of earnings**, growth opportunities, cash flow and **shareholders' preference**.",
      table: {
        columns: ["Decision", "Question it answers"],
        rows: [
          { cells: ["Investment", "Where should the funds be invested?"] },
          { cells: ["Financing", "From which sources should funds be raised?"] },
          { cells: ["Dividend", "How much profit should be paid out?"] },
        ],
      },
      selfCheckExample: {
        prompt: "A company must choose between buying a new plant and upgrading its old one, each lasting fifteen years. Which financial decision is this?",
        steps: ["It concerns a long-term investment in fixed assets."],
        answer: "An investment decision (capital budgeting)",
      },
      practiceSet: [
        { prompt: "What is the primary aim of financial management?", answer: "To maximise shareholders' wealth" },
        { prompt: "Where is shareholders' wealth reflected?", answer: "In the market price of the shares" },
        { prompt: "Which decision splits profit between paying out and keeping?", answer: "The dividend decision" },
      ],
      pyqExampleId: "22955a4c-0f29-4ae1-85e4-aaef6df88ff5",
      traps: [
        {
          title: "Wealth, not profit",
          body: "The aim is to maximise shareholders' wealth, not merely revenue or profit for one year.",
        },
        {
          title: "Capital budgeting is long term",
          body: "Capital budgeting decisions commit funds to long-term assets; they are not about preparing a budget of capital.",
        },
        {
          title: "Two kinds of investment decision",
          body: "Long-term investment is capital budgeting; short-term investment in current assets is a working capital decision.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetsfm-planning",
      name: "Financial planning",
      intuition:
        "Before spending, a firm works out how much money it will need, when, and where it will come from. Running short stops the business; holding too much wastes money.",
      definition:
        "- **Financial planning** is essentially the preparation of a **financial blueprint** of an organisation's future operations.\n" +
        "- It estimates the **quantum of funds** required for a given period and their **timing**, taking into account the firm's **growth, performance and investments**.\n" +
        "- **Objectives:** to ensure **availability of funds** whenever required, and to see that the firm **does not raise resources unnecessarily**. It seeks a proper **matching of funds requirements and their availability**.\n" +
        "- **Importance:** it helps the firm prepare for the future, avoid business shocks and surprises, coordinate various business functions, reduce waste, and link the present with the future.",
      table: {
        columns: ["Financial planning decides", "Example"],
        rows: [
          { cells: ["How much money is needed", "Funds for a new factory"] },
          { cells: ["When it is needed", "Payments due in each quarter"] },
          { cells: ["Neither too little nor too much", "No idle funds, no shortage"] },
        ],
      },
      selfCheckExample: {
        prompt: "A firm estimates that its expansion will need funds in three instalments over the next two years. Which concept of financial management is this?",
        steps: ["It is estimating the amount and timing of funds."],
        answer: "Financial planning",
      },
      practiceSet: [
        { prompt: "What are the two objectives of financial planning?", answer: "To ensure funds are available when required, and to avoid raising funds unnecessarily" },
        { prompt: "What is financial planning essentially the preparation of?", answer: "A financial blueprint of future operations" },
        { prompt: "Name one point of importance of financial planning.", answer: "Any one of: prepares for the future, avoids shocks, coordinates functions, reduces waste, links present with future" },
      ],
      pyqExampleId: "2d9277d5-da34-4ac5-93a4-63e7bda28de4",
      traps: [
        {
          title: "Too much is also a problem",
          body: "Financial planning avoids surplus funds as well as shortage, since idle money adds cost and earns nothing.",
        },
        {
          title: "Amount before mix",
          body: "Financial planning first decides how much is needed; how to split it between debt and equity is a later decision.",
        },
        {
          title: "Timing matters",
          body: "Funds must be available when the payments fall due, not just in the right total for the year.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetsfm-capital",
      name: "Fixed and working capital",
      intuition:
        "Fixed capital buys the assets a firm keeps for years; working capital pays for the day-to-day running. Different businesses need very different amounts of each.",
      definition:
        "- **Fixed capital** is invested in long-term assets; decisions on it are capital budgeting decisions, judged on the **viability of long-term projects**. **Factors:** nature of business (a trading firm needs less than a manufacturing one), scale of operations, choice of technique, technology upgradation, growth prospects, diversification, financing alternatives and level of collaboration.\n" +
        "- **Working capital** is the investment in current assets, needed for **smooth day-to-day operations**; managing it means **optimising cash flow**, managing inventory and handling credit.\n" +
        "- **Factors affecting working capital:** nature of business; scale of operations; **business cycle** (a boom needs more); **seasonal factors**; **production cycle** (a longer cycle needs more); **credit allowed** to customers (liberal credit needs more); operating efficiency; availability of raw material; growth prospects; level of competition; and inflation.",
      table: {
        columns: ["Factor", "Needs more working capital when"],
        rows: [
          { cells: ["Business cycle", "There is a boom"] },
          { cells: ["Production cycle", "The cycle is longer"] },
          { cells: ["Credit allowed", "Customers get longer credit"] },
          { cells: ["Inflation", "Prices are rising"] },
        ],
      },
      selfCheckExample: {
        prompt: "A woollen garments maker produces all year but sells mostly in winter. How does this affect its working capital in the months before winter?",
        steps: ["Stock piles up before the selling season, tying up funds."],
        answer: "It needs more working capital",
      },
      practiceSet: [
        { prompt: "Does a trading firm need more or less fixed capital than a manufacturing firm?", answer: "Less" },
        { prompt: "Does a firm with a longer production cycle need more or less working capital?", answer: "More" },
        { prompt: "Which process evaluates long-term investment projects?", answer: "Capital budgeting" },
      ],
      pyqExampleId: "9a2593ab-0717-4146-ba6d-0ac4d4bdba2b",
      traps: [
        {
          title: "Boom means more working capital",
          body: "In a boom, sales and production rise, so more working capital is needed, not less.",
        },
        {
          title: "Credit to customers ties up funds",
          body: "Selling on longer credit means money comes in later, so the firm needs more working capital meanwhile.",
        },
        {
          title: "Efficiency saves working capital",
          body: "A firm that turns over its stock and collects its debts quickly needs less working capital.",
        },
      ],
    },
  ],
};
