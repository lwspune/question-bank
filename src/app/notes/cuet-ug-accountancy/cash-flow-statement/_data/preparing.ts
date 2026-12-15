import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_AC_CF_PREPARING_NOTE: SubtopicNote = {
  subtopicName: "Preparing the Cash Flow Statement",
  title: "Preparing the Cash Flow Statement",
  oneLineDefinition:
    "The order in which the statement is prepared, working out cash from operating activities step by step, and which transactions involve no cash and stay out.",
  whyItMatters:
    "This page has 5 questions, 3 of them MODERATE, from 2023 and 2024. Three are on the order of the steps and cash from operating activities; two on investing and financing flows and non-cash transactions.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetacf-operating",
      name: "Cash from operating activities",
      intuition:
        "Profit is the starting point, but it contains items that moved no cash and items that belong elsewhere. Remove those, then allow for money tied up in, or released from, working capital.",
      definition:
        "- The statement is prepared in order: work out **net profit before tax** (and extraordinary items) in a working note; then cash from **operating**, then **investing**, then **financing** activities.\n" +
        "- Operating cash flow by the indirect method runs in steps:\n" +
        "- Start from **net profit before tax**.\n" +
        "- Add back **non-cash and non-operating charges** (depreciation, goodwill amortised, loss on sale of assets, interest paid) and deduct **non-operating incomes** (profit on sale of assets, interest and dividends received). This gives **operating profit before working capital changes**.\n" +
        "- Adjust for **working capital changes**: deduct an increase in current assets or a decrease in current liabilities; add the reverse. This gives **cash generated from operations**.\n" +
        "- Deduct **income tax paid** to reach **net cash flow from operating activities**.",
      formula: {
        label: "Operating cash flow",
        latex: "\\text{Net operating cash flow} = \\text{Operating profit before WC changes} \\pm \\Delta\\text{WC} - \\text{Tax paid}",
      },
      authoredExample: {
        prompt: "Net profit before tax is ₹1,60,000; depreciation ₹24,000; profit on sale of machinery ₹6,000; trade receivables rose by ₹18,000; trade payables rose by ₹9,000; income tax paid ₹38,000. Find net cash from operating activities.",
        steps: [
          "Operating profit before working capital changes = 1,60,000 + 24,000 − 6,000 = 1,78,000.",
          "Cash generated from operations = 1,78,000 − 18,000 + 9,000 = 1,69,000.",
          "Net cash from operating activities = 1,69,000 − 38,000.",
        ],
        answer: "₹1,31,000",
      },
      selfCheckExample: {
        prompt: "Operating profit before working capital changes is ₹90,000. Inventories fell by ₹12,000 and trade payables fell by ₹7,000. Find cash generated from operations.",
        steps: ["A fall in inventories releases cash; a fall in payables uses cash."],
        answer: "₹95,000",
      },
      practiceSet: [
        { prompt: "Is depreciation added back or deducted?", answer: "Added back" },
        { prompt: "Is a profit on sale of a fixed asset added or deducted?", answer: "Deducted" },
        { prompt: "Is an increase in trade receivables added or deducted?", answer: "Deducted" },
      ],
      pyqExampleId: "c3f508f3-f3e7-4ee9-afb0-e418bd20f304",
      traps: [
        {
          title: "Start before tax",
          body: "If net profit after tax is given, add back the provision for tax made during the year to reach net profit before tax.",
        },
        {
          title: "Current asset up, cash down",
          body: "An increase in a current asset means cash is tied up in it, so it is deducted, not added.",
        },
        {
          title: "Gain on sale belongs to investing",
          body: "A profit on selling an asset is taken out of operating profit; the full sale proceeds appear under investing activities.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetacf-noncash",
      name: "Investing, financing and non-cash transactions",
      intuition:
        "Only transactions that move cash or cash equivalents enter the statement. Some large transactions change the balance sheet without any cash changing hands, and those stay out.",
      definition:
        "- Investing and financing flows are shown in **full**: the whole price paid for an asset is an outflow, the whole proceeds of a sale an inflow.\n" +
        "- **Non-cash transactions** are left out of the statement: shares or debentures issued to a vendor for assets; conversion of debentures into shares; bonus shares issued out of reserves or securities premium.\n" +
        "- They are disclosed elsewhere in the financial statements.\n" +
        "- Redeeming shares or debentures pays out cash, including any premium on redemption: a **financing outflow**.",
      table: {
        columns: ["Transaction", "In the cash flow statement?"],
        rows: [
          { cells: ["Shares issued to a vendor for assets", "No"] },
          { cells: ["Debentures converted into shares", "No"] },
          { cells: ["Bonus shares issued", "No"] },
          { cells: ["Debentures redeemed in cash", "Yes, financing outflow"] },
        ],
      },
      selfCheckExample: {
        prompt: "A company sells old furniture for ₹14,000 cash. How is it shown?",
        steps: ["Furniture is a fixed asset; cash comes in."],
        answer: "Investing activity, inflow ₹14,000",
      },
      practiceSet: [
        { prompt: "Shares of ₹80,000 issued to a vendor for a building. Shown in the statement?", answer: "No, it is a non-cash transaction" },
        { prompt: "Debentures of ₹1,20,000 redeemed in cash. How shown?", answer: "Financing outflow ₹1,20,000" },
        { prompt: "Bonus shares issued out of general reserve. Shown?", answer: "No" },
      ],
      pyqExampleId: "3e2e1bac-df4d-4b45-8145-2622280a7ed2",
      traps: [
        {
          title: "Non-cash deals stay out",
          body: "A large issue of shares to a vendor changes assets and capital, but no cash moves, so it is not in the statement.",
        },
        {
          title: "Show the full proceeds",
          body: "When an asset is sold, the whole sale price is the investing inflow, not just the profit made on it.",
        },
        {
          title: "Redemption premium is cash too",
          body: "When shares or debentures are redeemed at a premium, the premium is paid out in cash along with the face value.",
        },
      ],
    },
  ],
};
