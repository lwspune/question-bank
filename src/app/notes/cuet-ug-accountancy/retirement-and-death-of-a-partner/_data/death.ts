import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_AC_RD_DEATH_NOTE: SubtopicNote = {
  subtopicName: "When a Partner Dies",
  title: "When a Partner Dies",
  oneLineDefinition:
    "What changes when a partner dies, the deceased partner's capital and executor's accounts, and his share of profit from the last balance sheet to the date of death.",
  whyItMatters:
    "This page has 7 questions, 5 of them MODERATE, from every year 2023 to 2026. Four are on the deceased partner's capital and executor's accounts and the order of the work; three on his share of profit up to the date of death.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetard-executor",
      name: "Deceased partner's capital and executors",
      intuition:
        "A partner's death is treated much like a retirement, except that the money due goes to his executors, the people who settle his estate. Everything owed to him is added up in his capital account, and the balance moves to an account in his executors' name.",
      definition:
        "- The adjustments on death are those on retirement: new and gaining ratios, goodwill, revaluation of assets and liabilities (unrecorded ones included), reserves and accumulated profits, his share of profit to the date of death.\n" +
        "- The work runs in order: fix the **gaining and new ratios**; prepare the **Revaluation Account**; prepare the **deceased partner's Capital Account**; prepare his **Executor's Account**.\n" +
        "- His **Capital Account** carries his opening capital, share of profit to the date of death, share of reserves and goodwill, and his drawings.\n" +
        "- Its balance is transferred to his **Executor's Account**, from which the executors are paid; an amount not paid at once goes to the **Executor's Loan Account**.",
      table: {
        columns: ["Account", "What it holds"],
        rows: [
          { cells: ["Deceased partner's Capital", "Everything due to or from him up to death"] },
          { cells: ["Executor's Account", "The balance due, paid to his executors"] },
          { cells: ["Executor's Loan Account", "Any part of it left in the firm as a loan"] },
        ],
      },
      selfCheckExample: {
        prompt: "After all adjustments, a deceased partner's capital shows ₹48,000 due to him. What is the next entry?",
        steps: ["The balance is passed on to the people who represent him."],
        answer: "His Capital A/c Dr. To his Executor's A/c ₹48,000",
      },
      practiceSet: [
        { prompt: "Which comes first: the deceased partner's capital account or the Revaluation Account?", answer: "The Revaluation Account" },
        { prompt: "Are drawings till the date of death shown in his capital account?", answer: "Yes, on the debit side" },
        { prompt: "Where is the amount due put if it is to be paid in instalments?", answer: "The Executor's Loan Account" },
      ],
      pyqExampleId: "c60f4775-5616-4179-8502-d6e4aeba5ea8",
      traps: [
        {
          title: "Executor's account comes last",
          body: "The executor's account is prepared only after the capital account has every adjustment. It receives the final balance.",
        },
        {
          title: "Payments are not in the capital account",
          body: "Amounts paid to the executors go through the Executor's Account, not the deceased partner's Capital Account.",
        },
        {
          title: "Gainers pay for goodwill",
          body: "The deceased partner's share of goodwill is credited to his capital and debited to the continuing partners in their gaining ratio.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetard-interim",
      name: "Profit up to the date of death",
      intuition:
        "A partner who dies in the middle of a year has earned a share of that year's profit, but the year's accounts are not ready. The firm either prepares accounts to the date of death, or estimates the profit from the last year, by time or by sales.",
      definition:
        "- If final accounts are prepared to the date of death, the profit is divided through the **Profit and Loss Appropriation Account**.\n" +
        "- Otherwise the profit for the broken period is **estimated**:\n" +
        "- **Time basis:** last year's (or average) profit × months to death ÷ 12.\n" +
        "- **Sales basis:** last year's profit as a rate of last year's sales, applied to sales up to the date of death.\n" +
        "- His share is recorded as: Profit and Loss Suspense A/c Dr. To Deceased Partner's Capital A/c.\n" +
        "- At year end the suspense account is closed: **Gaining Partners' Capital A/c Dr. To Profit and Loss Suspense A/c**.",
      formula: {
        label: "Sales basis",
        latex: "\\text{Profit to death} = \\text{Sales to death} \\times \\frac{\\text{Last year's profit}}{\\text{Last year's sales}}",
      },
      authoredExample: {
        prompt: "Last year's profit was ₹96,000. A partner with 1/4 share dies on 31 July (the year begins 1 April). Find his share on the time basis.",
        steps: [
          "Profit for 4 months = 96,000 × 4/12 = 32,000.",
          "His share = 32,000 × 1/4.",
        ],
        answer: "₹8,000",
      },
      selfCheckExample: {
        prompt: "Last year's profit was ₹60,000 on sales of ₹3,00,000. Sales up to the date of death are ₹90,000. Find the firm's profit to that date.",
        steps: ["Rate = 60,000 ÷ 3,00,000 = 20%.", "90,000 × 20%."],
        answer: "₹18,000",
      },
      practiceSet: [
        { prompt: "Which account is debited with the deceased partner's share of estimated profit?", answer: "Profit and Loss Suspense Account" },
        { prompt: "Average profit ₹72,000; death after 3 months. Firm's profit to death on time basis?", answer: "₹18,000" },
        { prompt: "Profit is 10% of sales; sales to death ₹2,50,000. Profit to death?", answer: "₹25,000" },
      ],
      pyqExampleId: "d67d7c7c-bbc7-4e7b-a6bc-955f475579a2",
      traps: [
        {
          title: "Count months from the year's start",
          body: "On the time basis, count from the first day of the accounting year to the date of death: a death on 30 September in an April to March year is 6 months.",
        },
        {
          title: "Sales basis uses last year's rate",
          body: "On the sales basis, divide last year's profit by last year's sales, not by the sales up to the date of death.",
        },
        {
          title: "Suspense closes to gainers",
          body: "Profit and Loss Suspense is closed by debiting the gaining partners, who in effect pay the deceased partner's share.",
        },
      ],
    },
  ],
};
