import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_AC_DS_REALISATION_NOTE: SubtopicNote = {
  subtopicName: "Realisation and Settling the Accounts",
  title: "Realisation and Settling the Accounts",
  oneLineDefinition:
    "The Realisation Account and its entries, working out the gain or loss on realisation, the order in which a firm's money is paid out under Section 48, and closing the partners' accounts.",
  whyItMatters:
    "This page has 16 questions, every year from 2023 to 2026, and the chapter's one HARD. Four ask Realisation Account entries, three work out a realisation loss or the cash from stock, five are on the order of payment under Section 48, and four on closing the partners' accounts.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetads-entries",
      name: "Realisation Account entries",
      intuition:
        "On dissolution every asset is sold and every outside liability paid. Realisation Account collects all of it in one place: the assets go in on the debit side at book value, the liabilities on the credit side, then what the assets fetch and what the liabilities cost. Its balance is the gain or loss on closing down.",
      definition:
        "- Realisation Account is a **nominal account**.\n" +
        "- **Assets** (except cash, bank and fictitious assets) are transferred to its **debit** at book value. **Outside liabilities**, a bank overdraft among them, are transferred to its **credit**.\n" +
        "- Assets sold: Bank Dr. To Realisation. Liabilities paid: Realisation Dr. To Bank.\n" +
        "- An asset taken over by a partner: Partner's Capital Dr. To Realisation. A liability taken over by a partner: Realisation Dr. To Partner's Capital.\n" +
        "- **Unrecorded assets** sold or taken over are credited to Realisation; **unrecorded liabilities** paid are debited to it.\n" +
        "- **Realisation expenses** paid by the firm: Realisation Dr. To Bank. Paid by a partner on the firm's behalf: Realisation Dr. To Partner's Capital. To be borne by a partner but paid by the firm: Partner's Capital Dr. To Bank.\n" +
        "- The gain or loss on realisation is shared in the **profit-sharing ratio**.",
      table: {
        columns: ["Event", "Debit", "Credit"],
        rows: [
          { cells: ["Asset sold", "Bank", "Realisation"] },
          { cells: ["Liability paid", "Realisation", "Bank"] },
          { cells: ["Asset taken by a partner", "Partner's Capital", "Realisation"] },
          { cells: ["Expenses paid by the firm", "Realisation", "Bank"] },
          { cells: ["Expenses paid by a partner for the firm", "Realisation", "Partner's Capital"] },
        ],
      },
      selfCheckExample: {
        prompt: "A partner takes over the firm's computer at an agreed value. Which side of Realisation Account shows it?",
        steps: ["The firm gets value for an asset, as if it had sold it."],
        answer: "The credit side (Partner's Capital is debited)",
      },
      practiceSet: [
        { prompt: "Is cash transferred to Realisation Account?", answer: "No" },
        { prompt: "An unrecorded liability is paid. Which account is debited?", answer: "Realisation Account" },
        { prompt: "In what ratio is a realisation loss shared?", answer: "The profit-sharing ratio" },
      ],
      pyqExampleId: "9d60ef5e-3881-4e85-a7c5-eadb32211579",
      traps: [
        {
          title: "Who bears versus who pays",
          body: "If the expenses are the firm's, Realisation is debited, whoever pays them. If a partner has to bear them, they never touch Realisation: his capital is charged.",
        },
        {
          title: "Unrecorded assets are gains",
          body: "An unrecorded asset, sold or taken over, brings in value: it goes to the credit of Realisation, not the debit.",
        },
        {
          title: "Profit-sharing ratio, not capital ratio",
          body: "Realisation gain or loss is shared like any profit or loss: in the profit-sharing ratio, unless the deed says otherwise.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetads-gain",
      name: "Gain or loss on realisation",
      intuition:
        "Add up the debit side (assets at book value, liabilities paid, expenses) and the credit side (liabilities at book value, cash from assets, assets taken by partners). The difference is the gain or loss. Only what actually comes in as money is cash; what a partner takes is settled through his capital.",
      definition:
        "- Debit side: assets at book value, liabilities paid, unrecorded liabilities paid, realisation expenses.\n" +
        "- Credit side: outside liabilities at book value, cash from assets sold, value of assets taken over by partners, unrecorded assets.\n" +
        "- Credit greater than debit: **gain**; debit greater: **loss**.\n" +
        "- An asset sold at a discount brings its book value less the discount; at a gain, book value plus the gain. An asset taken by a partner brings **no cash**.",
      formula: {
        label: "Gain or loss on realisation",
        latex: "\\text{Gain (or loss)} = \\text{Total credits} - \\text{Total debits of Realisation Account}",
      },
      authoredExample: {
        prompt: "Assets other than cash have a book value of ₹3,00,000; creditors are ₹60,000. The assets realise ₹2,40,000, creditors are paid in full, and expenses are ₹6,000. Find the gain or loss on realisation.",
        steps: [
          "Debits: 3,00,000 + 60,000 + 6,000 = 3,66,000.",
          "Credits: 60,000 + 2,40,000 = 3,00,000.",
        ],
        answer: "Loss of ₹66,000",
      },
      selfCheckExample: {
        prompt: "Stock of ₹48,000: a partner takes a quarter of it at 5% below book value, and the rest is sold at a gain of 30%. How much cash comes from the stock?",
        steps: ["Sold part = 36,000 × 1.30 = 46,800.", "The partner's part is settled through his capital."],
        answer: "₹46,800",
      },
      practiceSet: [
        { prompt: "Debit side ₹4,10,000, credit side ₹3,70,000. Gain or loss?", answer: "Loss of ₹40,000" },
        { prompt: "Machinery of ₹80,000 is sold at a loss of 25%. Cash received?", answer: "₹60,000" },
        { prompt: "Does a partner taking over an asset bring cash into the firm?", answer: "No" },
      ],
      pyqExampleId: "ffd19877-54b6-4cda-a741-225604b061e2",
      traps: [
        {
          title: "Liabilities appear twice",
          body: "Liabilities go to the credit at book value and the payment goes to the debit. If paid in full, the two cancel; forgetting one side throws the answer off by the whole amount.",
        },
        {
          title: "Cash only from what is sold",
          body: "When a question asks for cash received, leave out anything a partner takes over. It is a credit to Realisation but not a receipt of cash.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetads-order",
      name: "Order of payment under Section 48",
      intuition:
        "When a firm closes, its money goes out in order of who has the strongest claim: outsiders first, then partners for what they lent, then partners for what they put in as capital, and anything left is shared as profit.",
      definition:
        "- Section 48 of the Indian Partnership Act, 1932 governs the settlement of accounts on dissolution.\n" +
        "- The assets of the firm, including sums the partners contribute to make up deficiencies, are applied in this order:\n" +
        "- (1) **debts of the firm to third parties**;\n" +
        "- (2) **advances (loans) by partners**, as distinct from capital, proportionately;\n" +
        "- (3) **capital** due to each partner, proportionately;\n" +
        "- (4) the **surplus**, shared in the profit-sharing ratio.\n" +
        "- A loan by a partner's **spouse** is an outside liability: it goes to Realisation and is paid with the third-party debts, before partners' loans.\n" +
        "- Section 48 also says how **losses**, including deficiencies of capital, are made good.",
      table: {
        columns: ["Order", "Paid to"],
        rows: [
          { cells: ["1", "Outside creditors (third parties)"] },
          { cells: ["2", "Partners' loans to the firm"] },
          { cells: ["3", "Partners' capitals"] },
          { cells: ["4", "Surplus, in profit-sharing ratio"] },
        ],
      },
      selfCheckExample: {
        prompt: "A firm owes its creditors and also owes a partner the loan he gave it. Which is paid first?",
        steps: ["Third-party debts come before partners' loans."],
        answer: "The creditors",
      },
      practiceSet: [
        { prompt: "Is a partner's loan paid before or after his capital?", answer: "Before" },
        { prompt: "Where does a loan from a partner's wife go on dissolution?", answer: "To Realisation Account, as an outside liability" },
        { prompt: "In what ratio is a surplus left after paying capitals shared?", answer: "The profit-sharing ratio" },
      ],
      pyqExampleId: "c8195dbc-2c16-411a-91be-aec46177a918",
      traps: [
        {
          title: "Loans before capital",
          body: "A partner's loan is a debt of the firm to him; his capital is his ownership. The loan is paid first, and it never goes to Realisation Account.",
        },
        {
          title: "Spouse's loan is outside",
          body: "A loan from a partner's husband or wife is not a partner's loan. It is an outside liability, paid with the creditors.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetads-closing",
      name: "Closing the partners' accounts",
      intuition:
        "Once realisation is done, each partner's capital account holds everything owed to or by him. Accumulated profits and losses are shared out, the realisation result is added, and the final balance is settled in cash: the firm pays a partner whose account is in credit, and a partner in debit pays the firm.",
      definition:
        "- **Accumulated profits and reserves** go to the partners' capitals in the profit-sharing ratio; an **accumulated loss** (a debit balance of Profit and Loss Account) is debited to them in the same ratio.\n" +
        "- A missing figure such as the Profit and Loss balance is found by balancing: total liabilities and capitals against total assets.\n" +
        "- A **partner's loan** is paid: Partner's Loan Dr. To Bank.\n" +
        "- A partner whose capital shows a **debit balance** brings in cash: Bank Dr. To Partner's Capital.\n" +
        "- A partner with a **credit balance** is paid: Partner's Capital Dr. To Bank.\n" +
        "- So the capital accounts are finally **closed through the Bank (or Cash) Account**.",
      table: {
        columns: ["Settlement", "Debit", "Credit"],
        rows: [
          { cells: ["Partner's loan paid", "Partner's Loan", "Bank"] },
          { cells: ["Partner in debit brings cash", "Bank", "Partner's Capital"] },
          { cells: ["Partner in credit is paid", "Partner's Capital", "Bank"] },
          { cells: ["Accumulated loss shared", "Partners' Capitals", "Profit and Loss"] },
        ],
      },
      selfCheckExample: {
        prompt: "Capitals are ₹5,00,000 and creditors ₹1,20,000; assets total ₹5,70,000. What is the Profit and Loss Account balance?",
        steps: ["Liabilities and capitals 6,20,000 against assets 5,70,000.", "The assets side is short, so the balance is a debit (a loss)."],
        answer: "Debit balance of ₹50,000",
      },
      practiceSet: [
        { prompt: "Through which account are capital accounts finally closed?", answer: "Bank or Cash Account" },
        { prompt: "A partner's capital shows a debit balance after realisation. What does he do?", answer: "Brings in cash to clear it" },
        { prompt: "In what ratio is a general reserve shared on dissolution?", answer: "The profit-sharing ratio" },
      ],
      pyqExampleId: "60e64358-cc58-4677-a7c8-d0afc8db3632",
      traps: [
        {
          title: "Not through Realisation",
          body: "Capital accounts receive the realisation result, but they are closed by cash paid or received, not through Realisation Account.",
        },
        {
          title: "Debit balance of Profit and Loss is a loss",
          body: "A Profit and Loss Account on the assets side is an accumulated loss. It reduces each partner's capital in the profit-sharing ratio.",
        },
      ],
    },
  ],
};
