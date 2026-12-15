import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_AC_AR_LIQUIDITY_NOTE: SubtopicNote = {
  subtopicName: "Liquidity and Solvency Ratios",
  title: "Liquidity and Solvency Ratios",
  oneLineDefinition:
    "The four groups of accounting ratios, the current and quick ratios that test short-term liquidity, and the ratios that test long-term solvency.",
  whyItMatters:
    "This page has 5 questions, 3 of them EASY, from 2023, 2025 and 2026. Two are on the groups of ratios, two on the current and quick ratios, and one on the interest coverage ratio.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetaar-kinds",
      name: "The groups of accounting ratios",
      intuition:
        "A ratio compares two figures from the financial statements, so that firms of any size can be judged on one scale. Each group of ratios answers one question about the business.",
      definition:
        "- An **accounting ratio** relates two accounting figures, shown as a pure ratio, a percentage or a number of times.\n" +
        "- **Liquidity ratios** test whether short-term debts can be paid: the **current ratio** and the **quick (liquid) ratio**.\n" +
        "- **Solvency ratios** test long-term safety: **debt-equity**, **total assets to debt**, **proprietary** and **interest coverage** ratios.\n" +
        "- **Activity (turnover) ratios** show how quickly resources are used: inventory, trade receivables, trade payables and working capital turnover.\n" +
        "- **Profitability ratios** measure earning power: gross profit, net profit and return on investment.",
      table: {
        columns: ["Group", "Question it answers"],
        rows: [
          { cells: ["Liquidity", "Can short-term debts be paid?"] },
          { cells: ["Solvency", "Is the firm safe in the long run?"] },
          { cells: ["Activity", "How quickly are resources used?"] },
          { cells: ["Profitability", "How much does the firm earn?"] },
        ],
      },
      selfCheckExample: {
        prompt: "Into which group does return on investment fall?",
        steps: ["It measures what the business earns on the capital it uses."],
        answer: "Profitability ratios",
      },
      practiceSet: [
        { prompt: "Name two solvency ratios.", answer: "Any two of: debt-equity, total assets to debt, proprietary, interest coverage" },
        { prompt: "In what three forms can a ratio be expressed?", answer: "A pure ratio, a percentage, or a number of times" },
        { prompt: "Into which group does working capital turnover fall?", answer: "Activity ratios" },
      ],
      pyqExampleId: "37e87733-9deb-4b7e-843d-64236ec3cc08",
      traps: [
        {
          title: "Interest coverage is solvency",
          body: "Interest coverage uses profit, but it tests whether long-term debt can be serviced, so it is a solvency ratio.",
        },
        {
          title: "Proprietary ratio is long-term",
          body: "The proprietary ratio compares shareholders' funds with total assets. It says nothing about paying this month's bills.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetaar-current",
      name: "Current ratio and quick ratio",
      intuition:
        "Short-term debts are paid out of short-term assets. The current ratio counts all current assets; the quick ratio leaves out inventory, which may take time to sell.",
      definition:
        "- **Current ratio** = current assets ÷ current liabilities.\n" +
        "- **Quick ratio** = quick assets ÷ current liabilities.\n" +
        "- **Quick assets** = current assets − inventories − prepaid expenses.\n" +
        "- So the gap between current assets and quick assets is the inventory (with any prepaid expenses).\n" +
        "- A transaction that adds the same amount to both current assets and current liabilities pulls the ratio towards 1: it **lowers** a ratio above 1. Paying a current liability in cash does the opposite and **raises** a ratio above 1.",
      formula: {
        label: "Quick ratio",
        latex: "\\text{Quick ratio} = \\frac{\\text{Current assets} - \\text{Inventories} - \\text{Prepaid expenses}}{\\text{Current liabilities}}",
      },
      authoredExample: {
        prompt: "Current assets are ₹1,26,000, including inventories ₹36,000 and prepaid expenses ₹6,000. Current liabilities are ₹56,000. Find the current and quick ratios.",
        steps: [
          "Current ratio = 1,26,000 ÷ 56,000 = 2.25 : 1.",
          "Quick assets = 1,26,000 − 36,000 − 6,000 = 84,000.",
          "Quick ratio = 84,000 ÷ 56,000.",
        ],
        answer: "Current ratio 2.25 : 1; quick ratio 1.5 : 1",
      },
      selfCheckExample: {
        prompt: "Current assets of ₹72,000 include inventories of ₹24,000. Current liabilities are ₹32,000. Find the quick ratio.",
        steps: ["Quick assets = 72,000 − 24,000 = 48,000."],
        answer: "1.5 : 1",
      },
      practiceSet: [
        { prompt: "Current assets ₹84,000; current liabilities ₹35,000. Current ratio?", answer: "2.4 : 1" },
        { prompt: "A firm with a current ratio of 1.8 : 1 buys goods on credit. Does the ratio rise or fall?", answer: "It falls" },
        { prompt: "Is a prepaid expense a quick asset?", answer: "No" },
      ],
      pyqExampleId: "992c860a-5d82-497d-82f6-76dba3df712d",
      traps: [
        {
          title: "Inventory is not quick",
          body: "Inventory is a current asset but not a quick asset, because it must be sold before it becomes cash.",
        },
        {
          title: "Equal changes pull towards 1",
          body: "Adding the same amount to both sides does not keep the ratio the same; it moves it towards 1.",
        },
        {
          title: "Bank overdraft is current",
          body: "A bank overdraft is a current liability and belongs in the denominator of both ratios.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetaar-solvency",
      name: "Solvency ratios",
      intuition:
        "Lenders want to know two things: how much of the business is financed by debt, and whether profits comfortably cover the interest. Solvency ratios answer both.",
      definition:
        "- **Debt-equity ratio** = long-term debts ÷ shareholders' funds.\n" +
        "- **Total assets to debt ratio** = total assets ÷ long-term debts.\n" +
        "- **Proprietary ratio** = shareholders' funds ÷ total assets.\n" +
        "- **Interest coverage ratio** = net profit before interest and tax ÷ interest on long-term debt.\n" +
        "- Working back from profit after tax: profit before tax = profit after tax ÷ (1 − tax rate); then add the interest to get profit before interest and tax.",
      formula: {
        label: "Interest coverage ratio",
        latex: "\\text{Interest coverage} = \\frac{\\text{Net profit before interest and tax}}{\\text{Interest on long-term debt}}",
      },
      authoredExample: {
        prompt: "Profit after tax is ₹63,000 and the tax rate is 30%. The firm has 12% debentures of ₹3,50,000. Find the interest coverage ratio.",
        steps: [
          "Profit before tax = 63,000 ÷ 0.7 = 90,000.",
          "Interest = 12% of 3,50,000 = 42,000.",
          "Profit before interest and tax = 90,000 + 42,000 = 1,32,000.",
          "Ratio = 1,32,000 ÷ 42,000.",
        ],
        answer: "About 3.14 times",
      },
      selfCheckExample: {
        prompt: "Long-term debts are ₹4,80,000 and shareholders' funds ₹6,40,000. Find the debt-equity ratio.",
        steps: ["4,80,000 ÷ 6,40,000."],
        answer: "0.75 : 1",
      },
      practiceSet: [
        { prompt: "Shareholders' funds ₹3,60,000; total assets ₹4,50,000. Proprietary ratio?", answer: "0.8 : 1" },
        { prompt: "Profit after tax ₹42,000; tax rate 30%. Profit before tax?", answer: "₹60,000" },
        { prompt: "Profit before interest and tax ₹96,000; interest ₹24,000. Interest coverage?", answer: "4 times" },
      ],
      pyqExampleId: "6ed1914c-d8b5-40c7-b570-6a489356e256",
      traps: [
        {
          title: "Long-term debt only",
          body: "The debt-equity ratio uses long-term debts. Current liabilities are left out.",
        },
        {
          title: "Shareholders' funds include reserves",
          body: "Shareholders' funds are share capital plus reserves and surplus, not share capital alone.",
        },
      ],
    },
  ],
};
