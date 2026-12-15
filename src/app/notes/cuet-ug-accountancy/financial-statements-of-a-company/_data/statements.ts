import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_AC_FS_STATEMENTS_NOTE: SubtopicNote = {
  subtopicName: "The Company Balance Sheet and Profit and Loss",
  title: "The Company Balance Sheet and Profit and Loss",
  oneLineDefinition:
    "What a company's Balance Sheet and Statement of Profit and Loss show, the order of the Statement of Profit and Loss, and the head under which each Balance Sheet item is shown.",
  whyItMatters:
    "This page has 8 questions, 5 of them MODERATE, from every year 2023 to 2026. Three are on what the statements show and the order of the Statement of Profit and Loss; five on the heads and sub-heads of the Balance Sheet.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetafs-statements",
      name: "The two statements",
      intuition:
        "A company's financial statements answer two questions: what it owns and owes on one date, and what it earned over the year. The format of both is laid down in Schedule III of the Companies Act, 2013.",
      definition:
        "- The **Balance Sheet** shows the financial position **at a point of time**: the assets, liabilities and equity on the last day of the year.\n" +
        "- The **Statement of Profit and Loss** shows the result **for a period**: the income and expenses of the year.\n" +
        "- Both follow **Schedule III** of the Companies Act, 2013; details of each item are given in **notes to accounts**.\n" +
        "- The Statement of Profit and Loss runs in order: **revenue from operations**; other income; **expenses** (cost of materials consumed, purchases of stock-in-trade, change in inventories, employee benefits, finance costs, depreciation, other expenses); profit before exceptional and extraordinary items and tax; exceptional items; **profit before extraordinary items and tax**; extraordinary items; **profit before tax**; tax; profit for the period.",
      table: {
        columns: ["Statement", "Covers"],
        rows: [
          { cells: ["Balance Sheet", "Position on one date"] },
          { cells: ["Statement of Profit and Loss", "Income and expenses for the year"] },
          { cells: ["Notes to accounts", "Details behind each figure"] },
        ],
      },
      selfCheckExample: {
        prompt: "A company's accounting year ends on 31 March 2026. On what date does its Balance Sheet show its position?",
        steps: ["The Balance Sheet is drawn up on the last day of the year."],
        answer: "31 March 2026",
      },
      practiceSet: [
        { prompt: "Which comes first in the Statement of Profit and Loss: revenue from operations or other income?", answer: "Revenue from operations" },
        { prompt: "Under which Schedule of the Companies Act, 2013 are company statements prepared?", answer: "Schedule III" },
        { prompt: "Is finance cost an expense in the Statement of Profit and Loss?", answer: "Yes" },
      ],
      pyqExampleId: "2e8802b4-378f-4366-b61d-059c8b8c0581",
      traps: [
        {
          title: "A snapshot, not a film",
          body: "The Balance Sheet describes one date; the Statement of Profit and Loss describes the whole year. Do not swap them.",
        },
        {
          title: "Extraordinary items come late",
          body: "Profit before extraordinary items and tax is struck first; extraordinary items are then deducted to reach profit before tax.",
        },
        {
          title: "Other income is not revenue from operations",
          body: "For a trading or manufacturing company, interest and dividends earned are other income, shown below revenue from operations.",
        },
        {
          title: "Detail lives in the notes",
          body: "The face of the statements shows only the heads and sub-heads; the breakdown of each is given in the notes to accounts.",
        },
        {
          title: "Expenses are grouped by nature",
          body: "Expenses are shown by their nature (materials, employee benefits, finance costs, depreciation, other expenses), not by department.",
        },
        {
          title: "Tax comes after profit before tax",
          body: "Tax expense is deducted from profit before tax to reach profit for the period; it is not one of the expenses above it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetafs-heads",
      name: "Heads and sub-heads of the Balance Sheet",
      intuition:
        "Schedule III sorts every Balance Sheet item into a fixed set of major heads and sub-heads. Questions ask where an item goes, so the skill is knowing the home of each.",
      definition:
        "- **Equity and liabilities:** **Shareholders' Funds** (share capital; reserves and surplus; money received against share warrants); share application money pending allotment; **Non-current Liabilities** (long-term borrowings, deferred tax liabilities, other long-term liabilities, long-term provisions); **Current Liabilities** (short-term borrowings, trade payables, other current liabilities, short-term provisions).\n" +
        "- **Assets:** **Non-current Assets** (property, plant and equipment, intangible assets, non-current investments, long-term loans and advances); **Current Assets** (current investments, inventories, trade receivables, cash and cash equivalents, short-term loans and advances).\n" +
        "- **Share capital:** subscribed but not fully paid capital is shown here; **calls in arrear** are deducted from it. **Reserve capital** is uncalled capital that can be called only on winding up.\n" +
        "- **Reserves and surplus:** general reserve, securities premium, revaluation reserve, sinking fund, and the balance of the Statement of Profit and Loss. A **debit balance** (loss) is shown as a **negative** figure here, and can make the total negative.\n" +
        "- **Calls in advance** are other current liabilities; **premium on redemption of debentures** is an other long-term liability.",
      table: {
        columns: ["Item", "Shown under"],
        rows: [
          { cells: ["Calls in arrear", "Share capital (deducted)"] },
          { cells: ["Calls in advance", "Other current liabilities"] },
          { cells: ["Revaluation reserve, sinking fund", "Reserves and surplus"] },
          { cells: ["Premium on redemption of debentures", "Other long-term liabilities"] },
          { cells: ["Long-term provisions", "Non-current liabilities"] },
          { cells: ["Short-term borrowings, trade payables", "Current liabilities"] },
        ],
      },
      selfCheckExample: {
        prompt: "A company has a general reserve of ₹3,00,000 and a debit balance of ₹4,50,000 in its Statement of Profit and Loss. What is shown under reserves and surplus?",
        steps: ["The loss is set off against the reserve within the same head."],
        answer: "(₹1,50,000), a negative figure",
      },
      practiceSet: [
        { prompt: "Where are calls in advance shown?", answer: "Under other current liabilities" },
        { prompt: "Under which major head do long-term provisions fall?", answer: "Non-current liabilities" },
        { prompt: "What is the part of uncalled capital that can be called only on winding up?", answer: "Reserve capital" },
      ],
      pyqExampleId: "43ddc0f1-8d6c-43d7-b6a0-6477aaab5d17",
      traps: [
        {
          title: "Calls in arrear are deducted",
          body: "Calls in arrear are not shown as an asset. They are deducted from subscribed capital under share capital.",
        },
        {
          title: "Calls in advance are a liability",
          body: "Money received before it is called is owed back to the shareholder until the call is made, so it is an other current liability.",
        },
        {
          title: "A loss can make reserves negative",
          body: "A debit balance of the Statement of Profit and Loss is shown as a negative item under reserves and surplus, even if the head then totals below zero.",
        },
        {
          title: "Redemption premium is long-term",
          body: "Premium payable on redemption of debentures is due only when they are redeemed, so it is an other long-term liability.",
        },
        {
          title: "Revaluation reserve is a reserve",
          body: "A revaluation reserve belongs under reserves and surplus, not under share capital.",
        },
        {
          title: "Twelve months decides current",
          body: "A liability due within twelve months (or the operating cycle) is current; one due later is non-current.",
        },
      ],
    },
  ],
};
