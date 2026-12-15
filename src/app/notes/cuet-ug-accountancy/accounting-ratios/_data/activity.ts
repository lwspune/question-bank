import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_AC_AR_ACTIVITY_NOTE: SubtopicNote = {
  subtopicName: "Activity and Profitability Ratios",
  title: "Activity and Profitability Ratios",
  oneLineDefinition:
    "Turnover ratios for trade receivables, trade payables and inventory, the collection and payment periods, and the gross profit, net profit and return on investment ratios.",
  whyItMatters:
    "This page has 8 questions, 6 of them MODERATE, from 2024 and 2025. Five are on trade receivables and payables turnover and their periods, one on inventory turnover, and two on profit ratios.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetaar-turnover",
      name: "Receivables and payables turnover",
      intuition:
        "A firm that sells on credit waits to be paid, and a firm that buys on credit makes its suppliers wait. Turnover ratios count how many times a year the debts are collected or paid; dividing the days in a year by that count gives the wait in days.",
      definition:
        "- **Activity (turnover) ratios** show how quickly assets are turned into revenue.\n" +
        "- **Trade receivables turnover** = credit revenue from operations ÷ average trade receivables, where **trade receivables = debtors + bills receivable**.\n" +
        "- **Average collection period** = 365 ÷ trade receivables turnover, in days.\n" +
        "- **Trade payables turnover** = net credit purchases ÷ average trade payables, where **trade payables = creditors + bills payable**.\n" +
        "- **Average payment period** = 365 ÷ trade payables turnover, in days.\n" +
        "- **Working capital turnover** = revenue from operations ÷ working capital.",
      formula: {
        label: "Trade receivables turnover",
        latex: "\\text{Trade receivables turnover} = \\frac{\\text{Credit revenue from operations}}{\\text{Average trade receivables}}",
      },
      authoredExample: {
        prompt: "Credit revenue from operations is ₹7,30,000; debtors are ₹51,000 and bills receivable ₹22,000. Find the trade receivables turnover and the average collection period.",
        steps: [
          "Trade receivables = 51,000 + 22,000 = 73,000.",
          "Turnover = 7,30,000 ÷ 73,000 = 10 times.",
          "Collection period = 365 ÷ 10.",
        ],
        answer: "10 times; 36.5 days",
      },
      selfCheckExample: {
        prompt: "Net credit purchases are ₹3,65,000; creditors ₹27,000 and bills payable ₹46,000. Find the average payment period.",
        steps: ["Trade payables = 27,000 + 46,000 = 73,000.", "Turnover = 3,65,000 ÷ 73,000 = 5 times."],
        answer: "73 days",
      },
      practiceSet: [
        { prompt: "Trade receivables turnover is 7.3 times. Average collection period?", answer: "50 days" },
        { prompt: "Which two items make up trade payables?", answer: "Creditors and bills payable" },
        { prompt: "Into which group do turnover ratios fall?", answer: "Activity ratios" },
      ],
      pyqExampleId: "f407dd23-90e4-4d8f-9921-76d7c99256bc",
      traps: [
        {
          title: "Bills payable are trade payables",
          body: "Trade payables are creditors plus bills payable. Leaving out the bills overstates the payables turnover.",
        },
        {
          title: "Purchases for payables",
          body: "Trade payables turnover uses net credit purchases, not revenue from operations.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetaar-inventory",
      name: "Inventory turnover",
      intuition:
        "Inventory turnover counts how many times in a year the average stock is sold and replaced. Because stock is kept at cost, it is compared with the cost of what was sold, not with the selling price.",
      definition:
        "- **Inventory turnover** = cost of revenue from operations ÷ average inventory.\n" +
        "- **Average inventory** = (opening inventory + closing inventory) ÷ 2.\n" +
        "- **Cost of revenue from operations** = revenue from operations − gross profit, or opening inventory + net purchases + direct expenses − closing inventory.\n" +
        "- If gross profit is a given share of revenue, cost is the rest of the revenue.",
      formula: {
        label: "Inventory turnover",
        latex: "\\text{Inventory turnover} = \\frac{\\text{Cost of revenue from operations}}{\\text{Average inventory}}",
      },
      authoredExample: {
        prompt: "Opening inventory is ₹33,000, closing inventory ₹39,000 and cost of revenue from operations ₹4,68,000. Find the inventory turnover.",
        steps: [
          "Average inventory = (33,000 + 39,000) ÷ 2 = 36,000.",
          "Turnover = 4,68,000 ÷ 36,000.",
        ],
        answer: "13 times",
      },
      selfCheckExample: {
        prompt: "Revenue from operations is ₹5,40,000 and gross profit is 35% of revenue. Average inventory is ₹39,000. Find the inventory turnover.",
        steps: ["Cost of revenue = 65% of 5,40,000 = 3,51,000."],
        answer: "9 times",
      },
      practiceSet: [
        { prompt: "Cost of revenue from operations ₹2,24,000; average inventory ₹32,000. Inventory turnover?", answer: "7 times" },
        { prompt: "Opening inventory ₹18,000; closing inventory ₹26,000. Average inventory?", answer: "₹22,000" },
        { prompt: "Is inventory turnover worked out on revenue or on cost?", answer: "On cost of revenue from operations" },
      ],
      pyqExampleId: "4a84a041-8274-4ed2-92a4-8ee45f0529fe",
      traps: [
        {
          title: "Cost, not revenue",
          body: "Inventory is valued at cost, so it is compared with the cost of revenue from operations, not with the revenue.",
        },
        {
          title: "Average both ends",
          body: "Average inventory takes the opening and closing figures together; using one of them alone gives the wrong ratio.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetaar-profit",
      name: "Profitability ratios",
      intuition:
        "Profitability ratios express profit as a share of revenue, or of the capital that earned it, so that a large firm and a small one can be compared.",
      definition:
        "- **Gross profit ratio** = gross profit ÷ revenue from operations × 100.\n" +
        "- **Net profit ratio** = net profit ÷ revenue from operations × 100.\n" +
        "- **Operating ratio** = (cost of revenue from operations + operating expenses) ÷ revenue from operations × 100.\n" +
        "- **Return on investment** = profit before interest and tax ÷ capital employed × 100.\n" +
        "- **Revenue from operations** = cash revenue + credit revenue.\n" +
        "- **Profit before tax** = profit after tax ÷ (1 − tax rate).",
      formula: {
        label: "Gross profit ratio",
        latex: "\\text{Gross profit ratio} = \\frac{\\text{Gross profit}}{\\text{Revenue from operations}} \\times 100",
      },
      authoredExample: {
        prompt: "Cash revenue from operations is ₹1,40,000 and credit revenue ₹5,60,000. Gross profit is 35% of revenue and indirect expenses are ₹74,000. Find the net profit.",
        steps: [
          "Revenue = 1,40,000 + 5,60,000 = 7,00,000.",
          "Gross profit = 35% of 7,00,000 = 2,45,000.",
          "Net profit = 2,45,000 − 74,000.",
        ],
        answer: "₹1,71,000",
      },
      selfCheckExample: {
        prompt: "Profit after tax is ₹65,000 and the tax rate is 35%. Find the profit before tax.",
        steps: ["Profit after tax is 65% of profit before tax."],
        answer: "₹1,00,000",
      },
      practiceSet: [
        { prompt: "Gross profit ₹1,26,000 on revenue of ₹3,60,000. Gross profit ratio?", answer: "35%" },
        { prompt: "Net profit ₹27,000 on revenue of ₹3,60,000. Net profit ratio?", answer: "7.5%" },
        { prompt: "Profit before interest and tax ₹66,000; capital employed ₹5,50,000. Return on investment?", answer: "12%" },
      ],
      pyqExampleId: "56b84def-e864-49db-8a9a-cc0eb5ad33aa",
      traps: [
        {
          title: "Return on investment uses PBIT",
          body: "Return on investment takes profit before interest and tax, because capital employed includes long-term debt as well as owners' funds.",
        },
        {
          title: "Divide to gross up for tax",
          body: "Profit before tax is profit after tax divided by (1 − tax rate), not profit after tax plus the tax rate applied to it.",
        },
      ],
    },
  ],
};
