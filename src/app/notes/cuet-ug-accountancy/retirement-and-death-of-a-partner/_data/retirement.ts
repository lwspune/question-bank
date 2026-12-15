import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_AC_RD_RETIREMENT_NOTE: SubtopicNote = {
  subtopicName: "Retirement and the Gaining Ratio",
  title: "Retirement and the Gaining Ratio",
  oneLineDefinition:
    "The gaining ratio, revaluation and reserves when a partner retires, and how the amount due to him is worked out and the continuing partners' capitals adjusted.",
  whyItMatters:
    "This page has 10 questions, six of them from 2026, 7 of them EASY. Four are on the gaining ratio, two on reserves and revaluation, and four on the amount due to the retiring partner and the order of the accounts.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetard-gaining",
      name: "The gaining ratio",
      intuition:
        "When a partner leaves, his share does not disappear: the partners who stay take it over. What each takes over is his gain, and the ratio of those gains decides who compensates the retiring partner for goodwill.",
      definition:
        "- **Gain** of a continuing partner = new share − old share. The **gaining ratio** is the ratio of these gains.\n" +
        "- If nothing is said about how the retiring partner's share is taken over, the continuing partners take it in their **old ratio**: the gaining ratio equals their old ratio.\n" +
        "- After retirement or death, the continuing partners share **future profits** in their **new ratio**. The gaining ratio is used for goodwill and for adjustments between them.\n" +
        "- The gaining ratio on retirement is the mirror of the sacrificing ratio on admission.",
      formula: {
        label: "Gain of a continuing partner",
        latex: "\\text{Gain} = \\text{New share} - \\text{Old share}",
      },
      authoredExample: {
        prompt: "P, Q and R share 3 : 2 : 1. P retires, and Q and R will share 3 : 2. Find the gaining ratio.",
        steps: [
          "Q: 3/5 − 2/6 = 18/30 − 10/30 = 8/30.",
          "R: 2/5 − 1/6 = 12/30 − 5/30 = 7/30.",
        ],
        answer: "8 : 7",
      },
      selfCheckExample: {
        prompt: "L, M and N share 2 : 2 : 1. L retires and nothing is said about the new ratio. What is the new ratio of M and N?",
        steps: ["They take over L's share in their old ratio 2 : 1."],
        answer: "2 : 1",
      },
      practiceSet: [
        { prompt: "Old share 1/4, new share 2/5. Gain?", answer: "3/20" },
        { prompt: "Which ratio is used to share future profits after a retirement?", answer: "The new ratio" },
        { prompt: "Which ratio decides how continuing partners compensate the retiring partner for goodwill?", answer: "The gaining ratio" },
      ],
      pyqExampleId: "88f427e2-1a74-4db5-be57-3bdd72a8120f",
      traps: [
        {
          title: "Use a common denominator",
          body: "Old and new shares usually have different denominators. Bring them to a common one before subtracting, or the gains come out wrong.",
        },
        {
          title: "Gaining is not the new ratio",
          body: "The gaining ratio is used for goodwill and adjustments. Future profits are shared in the new ratio, which is a different thing unless nothing is said.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetard-revaluation",
      name: "Reserves and revaluation on retirement",
      intuition:
        "Everything the firm gained or lost before the partner left was earned or suffered by all the partners together, the retiring one included. So reserves, accumulated profits and losses and the revaluation result are all shared among all the partners, in the old ratio.",
      definition:
        "- Reserves and accumulated profits are credited, and accumulated losses debited, to **all the partners** (the retiring one included) in the **old ratio**.\n" +
        "- Assets and liabilities are revalued: increases in assets and decreases in liabilities are gains; decreases in assets and increases in liabilities are losses.\n" +
        "- The net revaluation gain or loss goes to all the partners in the **old ratio**.",
      formula: {
        label: "Net revaluation result",
        latex: "\\text{Result} = \\text{Total gains} - \\text{Total losses}",
      },
      authoredExample: {
        prompt: "On a retirement, land of ₹40,000 is revalued at ₹47,000, stock of ₹12,000 falls by 10%, and a provision of ₹900 is made on debtors. Find the revaluation result.",
        steps: [
          "Gain on land 7,000.",
          "Losses: stock 1,200 and provision 900, total 2,100.",
        ],
        answer: "Gain of ₹4,900",
      },
      selfCheckExample: {
        prompt: "A General Reserve of ₹21,000 stands in the books when A retires from a firm where A, B and C share 1 : 1 : 1. How much does A get?",
        steps: ["Reserves go to all the partners in the old ratio."],
        answer: "₹7,000",
      },
      practiceSet: [
        { prompt: "Is a revaluation loss shared by the retiring partner?", answer: "Yes, in the old ratio" },
        { prompt: "Gains ₹9,000, losses ₹6,500. Revaluation result?", answer: "Gain of ₹2,500" },
        { prompt: "An asset of ₹50,000 is written down to ₹42,000. Gain or loss?", answer: "Loss of ₹8,000" },
      ],
      pyqExampleId: "14b9d5d6-03c2-4d7d-801f-4113b8e15dd2",
      traps: [
        {
          title: "Old ratio for all",
          body: "Reserves and revaluation results on retirement are shared in the old ratio among all the partners, never only among the continuing ones.",
        },
        {
          title: "A provision is a loss",
          body: "A new provision for doubtful debts reduces the value of debtors, so it is a loss on revaluation, even though nothing is sold.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetard-settlement",
      name: "Amount due to the retiring partner",
      intuition:
        "Everything that belongs to the retiring partner is added to his capital account and everything he owes is taken off. The final balance is what the firm owes him, paid in cash or kept as a loan.",
      definition:
        "- **Credited** to his capital: opening capital, his share of profit up to the date of retirement, his share of goodwill, his share of reserves and accumulated profits, his share of any revaluation gain, interest on capital.\n" +
        "- **Debited** to his capital: drawings, interest on drawings, his share of goodwill already in the books written off, his share of accumulated losses, his share of any revaluation loss.\n" +
        "- The balance is paid in cash, transferred to his **Loan Account**, or partly each.\n" +
        "- The accounts are prepared in order: Revaluation Account, partners' current accounts (closed into capitals), partners' capital accounts, the new Balance Sheet.\n" +
        "- **Adjusting continuing partners' capitals:** if the total capital is to stay the same, it is split in the new ratio; each partner brings in a shortfall or withdraws a surplus.",
      table: {
        columns: ["Item", "Effect on amount due"],
        rows: [
          { cells: ["Share of profit to date of retirement", "Adds"] },
          { cells: ["Share of goodwill", "Adds"] },
          { cells: ["Share of reserves and revaluation gain", "Adds"] },
          { cells: ["Drawings", "Reduces"] },
          { cells: ["Share of accumulated losses or revaluation loss", "Reduces"] },
        ],
      },
      selfCheckExample: {
        prompt: "Continuing partners X and Y will share 2 : 1 and keep a total capital of ₹1,50,000. What should each hold?",
        steps: ["1,50,000 × 2/3 and × 1/3."],
        answer: "X ₹1,00,000, Y ₹50,000",
      },
      practiceSet: [
        { prompt: "Is the retiring partner credited with his share of goodwill?", answer: "Yes" },
        { prompt: "Where does the amount due go if it is not paid at once?", answer: "To his Loan Account" },
        { prompt: "Which account is prepared before the partners' capital accounts?", answer: "Revaluation Account" },
      ],
      pyqExampleId: "a43a7ba1-63a6-4bfb-a99b-090d6937f085",
      traps: [
        {
          title: "Profit to the date of retirement",
          body: "A partner retiring mid-year is entitled to his share of profit up to that date, credited to his capital along with everything else.",
        },
        {
          title: "Capitals in the new ratio",
          body: "When continuing partners adjust capitals, split the total in their new ratio, not in their old ratio.",
        },
        {
          title: "A loan is not a payment",
          body: "An amount transferred to the retiring partner's Loan Account is still owed to him. It leaves his capital account but not the firm's books.",
        },
      ],
    },
  ],
};
