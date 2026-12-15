import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_AC_CF_ACTIVITIES_NOTE: SubtopicNote = {
  subtopicName: "Operating, Investing and Financing Activities",
  title: "Operating, Investing and Financing Activities",
  oneLineDefinition:
    "What a cash flow statement shows, what counts as cash and cash equivalents, and how each cash flow is classed as operating, investing or financing.",
  whyItMatters:
    "This page has 8 questions, 7 of them EASY, from every year 2023 to 2026. Two are on the statement and cash equivalents, four on classifying cash flows, and two on interest and dividends.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetacf-statement",
      name: "The cash flow statement and cash equivalents",
      intuition:
        "A firm can show a profit and still run short of cash. The cash flow statement follows the cash itself: where it came from during the year and where it went.",
      definition:
        "- A **cash flow statement** shows the inflows and outflows of **cash and cash equivalents** during a period, grouped under **operating**, **investing** and **financing** activities.\n" +
        "- Companies prepare it under the Accounting Standard on cash flow statements.\n" +
        "- **Cash** is cash in hand and demand deposits with banks.\n" +
        "- **Cash equivalents** are short-term, highly liquid investments, readily convertible into known amounts of cash with little risk of a change in value: treasury bills, commercial paper, marketable securities and other current investments of this kind.\n" +
        "- Moving money between cash and cash equivalents is not a cash flow.",
      table: {
        columns: ["Activity", "What it covers"],
        rows: [
          { cells: ["Operating", "The main revenue-producing activities of the business"] },
          { cells: ["Investing", "Buying and selling long-term assets and investments"] },
          { cells: ["Financing", "Changes in owners' capital and borrowings"] },
        ],
      },
      selfCheckExample: {
        prompt: "A company puts spare cash into a two-month treasury bill. Is this shown as a cash flow?",
        steps: ["A treasury bill of this kind is a cash equivalent."],
        answer: "No: money only moves between cash and a cash equivalent",
      },
      practiceSet: [
        { prompt: "Is a marketable security a cash equivalent?", answer: "Yes" },
        { prompt: "Name the three groups of activities in a cash flow statement.", answer: "Operating, investing and financing" },
        { prompt: "Is a demand deposit with a bank cash?", answer: "Yes" },
      ],
      pyqExampleId: "4d0fe052-f03e-4b43-a0bd-0e003aa61e99",
      traps: [
        {
          title: "Cash flow is not profit",
          body: "Depreciation lowers profit but takes no cash out; a credit sale adds to profit before any cash comes in. Profit and cash flow differ.",
        },
        {
          title: "Equivalents are short-term",
          body: "Only short-term investments that turn readily into a known amount of cash are cash equivalents. Long-term investments belong to investing activities.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetacf-classify",
      name: "Classifying cash flows",
      intuition:
        "Every cash flow is sorted by what caused it: running the business, buying or selling long-term assets, or raising and repaying capital.",
      definition:
        "- **Operating activities** are the main revenue-producing activities: cash from the sale of goods and services, and from royalties, fees and commissions; cash paid to suppliers and employees; income tax paid.\n" +
        "- Changes in **current assets and current liabilities** (working capital) adjust the operating cash flow.\n" +
        "- **Investing activities**: purchase and sale of **fixed assets**, tangible and intangible, and of long-term investments; loans made to others.\n" +
        "- **Financing activities**: issue of shares and debentures and long-term borrowing (inflows); redemption of shares, repayment of loans, and interest and dividends paid (outflows).",
      table: {
        columns: ["Activity", "Inflows", "Outflows"],
        rows: [
          { cells: ["Operating", "Cash sales, receipts from customers, royalties", "Payments to suppliers and employees, income tax"] },
          { cells: ["Investing", "Sale of fixed assets and investments", "Purchase of fixed assets and investments"] },
          { cells: ["Financing", "Issue of shares, debentures, long-term loans", "Repayment of loans, redemption of shares, dividends paid"] },
        ],
      },
      selfCheckExample: {
        prompt: "A company buys shares of another company as a long-term investment. Which activity is this?",
        steps: ["It is buying a long-term investment, not raising capital."],
        answer: "Investing activity (an outflow)",
      },
      practiceSet: [
        { prompt: "Cash received from customers: which activity?", answer: "Operating" },
        { prompt: "Repayment of a long-term loan: which activity?", answer: "Financing" },
        { prompt: "An increase in inventories adjusts which activity?", answer: "Operating" },
      ],
      pyqExampleId: "e0c553b2-d7a4-405d-b4e6-488ed4178c26",
      traps: [
        {
          title: "Own shares versus others' shares",
          body: "Issuing its own shares is financing for a company. Buying another company's shares is investing.",
        },
        {
          title: "Working capital changes are operating",
          body: "A rise in trade receivables or a fall in trade payables changes operating cash flow. They are not investing or financing items.",
        },
        {
          title: "Income tax is operating",
          body: "Income tax paid is shown under operating activities unless it can be traced to a particular investing or financing item.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetacf-interest",
      name: "Interest and dividends",
      intuition:
        "Interest and dividends are classed by the kind of company. For an ordinary business, paying them is part of the cost of capital and earning interest comes from its investments; for a bank, lending is the business itself.",
      definition:
        "- For a **non-financial company**:\n" +
        "- **Interest received** on loans and investments is an **investing** inflow.\n" +
        "- **Interest paid** is a **financing** outflow.\n" +
        "- **Dividends paid** to shareholders are a **financing** outflow: they are a cost of obtaining capital.\n" +
        "- For a **financial company** (a bank or finance company), interest received and paid are **operating**, because lending is its main business. Dividends paid stay under financing.",
      table: {
        columns: ["Item", "Non-financial company", "Financial company"],
        rows: [
          { cells: ["Interest received", "Investing", "Operating"] },
          { cells: ["Interest paid", "Financing", "Operating"] },
          { cells: ["Dividends paid", "Financing", "Financing"] },
        ],
      },
      selfCheckExample: {
        prompt: "A trading company pays interest on its long-term bank loan. Which activity is this?",
        steps: ["The company is not in the business of lending."],
        answer: "Financing activity",
      },
      practiceSet: [
        { prompt: "A bank receives interest on the loans it has given. Which activity?", answer: "Operating" },
        { prompt: "A manufacturing company earns interest on its long-term investments. Which activity?", answer: "Investing" },
        { prompt: "Are dividends paid ever shown under operating activities?", answer: "No, they are financing" },
      ],
      pyqExampleId: "7f856a69-9602-4ce1-b482-4b2125d41c71",
      traps: [
        {
          title: "Banks are different",
          body: "For a bank or finance company, interest received and paid are operating cash flows, not investing or financing.",
        },
        {
          title: "Interest paid is not operating",
          body: "For an ordinary company, interest paid on borrowings is financing, even though it reduces profit like an expense.",
        },
      ],
    },
  ],
};
