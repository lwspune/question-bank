import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_MC_SITUATIONS_NOTE: SubtopicNote = {
  subtopicName: "Two Different Credit Situations",
  title: "Two Credit Situations: When Credit Helps and When It Traps",
  oneLineDefinition:
    "Credit is a loan given now against a promise to pay later; it raised Salim's earnings, but after a crop failure it pushed Swapna into a debt trap.",
  whyItMatters:
    "2 questions. A 2026 fill in the blank asks where the poor meet most of their credit needs (informal sources), and a 2024 written answer asks why banks may not lend to certain borrowers.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxmc-salim-swapna",
      name: "Credit: Salim's case and Swapna's case",
      intuition:
        "The same loan can lift one person and sink another. What decides it is the risk. If the business goes well the loan is repaid with profit; if the crop fails the loan keeps growing.",
      definition:
        "- **Credit (loan)** is an agreement in which the **lender** gives the **borrower** money, goods or services in return for a **promise of future payment**.\n" +
        "- **Salim**, a shoe maker, took leather on credit from his supplier and a cash advance from a large trader for a festival order. He delivered on time, made a profit and repaid. Credit helped him meet the **working capital** needs of production.\n" +
        "- **Swapna**, a small farmer with three acres of groundnut, borrowed from a **moneylender**. Pests destroyed the crop, she could not repay, and she had to sell part of her land. This is a **debt trap**.\n" +
        "- In rural areas the main demand for credit is for **crop production**, and repayment depends on the income from the crop.\n" +
        "- Whether credit is useful depends on the **risks** in the situation and whether there is **support in case of loss**.\n" +
        "- Poor households, like Swapna's, meet **most of their credit needs from informal sources** such as moneylenders, traders and relatives.",
      table: {
        columns: ["Question", "Salim", "Swapna"],
        rows: [
          { cells: ["Why credit was needed", "To buy raw material and pay workers for a big order", "To meet the costs of cultivation"] },
          { cells: ["Source of the loan", "Leather supplier and a large trader", "A moneylender"] },
          { cells: ["The risk", "Failing to finish the order on time", "Crop failure from pests"] },
          { cells: ["The outcome", "Profit, loan repaid, earnings up", "Debt grew, part of the land sold"] },
          { cells: ["Effect of credit", "Positive: it raised earnings", "Negative: a debt trap"] },
        ],
      },
      practiceSet: [
        { prompt: "What is a debt trap?", answer: "A situation where a borrower cannot repay a loan, the debt keeps growing, and getting out of it is very painful" },
        { prompt: "What is the main demand for credit in rural areas?", answer: "Credit for crop production" },
        { prompt: "On what two things does the usefulness of credit depend?", answer: "The risks in the situation and whether there is some support in case of loss" },
        { prompt: "Fill in the blank: Credit for buying raw material and paying wages is used to meet ________ needs.", answer: "working capital" },
      ],
      pyqExampleId: "5f2705b6-25f8-45f6-85c2-acb22722eb0b",
      traps: [
        {
          title: "Writing formal instead of informal",
          body: "Most loans of poor households come from informal sources: moneylenders, traders, relatives and friends. Formal loans go mostly to richer households.",
        },
        {
          title: "Calling all credit good",
          body: "Credit helps when the borrower's income rises. In a high risk case, as with a crop failure, it can leave the borrower worse off than before.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtxmc-bank-refusal",
      name: "Why a bank may refuse a loan",
      intuition:
        "A bank lends other people's deposits, so it must be sure of getting the money back. When a borrower has nothing to pledge, no papers, and an uncertain income, the bank sees too much risk.",
      definition:
        "Write the reasons as separate points:\n" +
        "- **No collateral:** the borrower has no asset such as land, a building or bank deposits to offer as security. This is one of the major reasons the poor do not get bank loans.\n" +
        "- **No documents:** the borrower cannot show papers such as employment records or proof of a regular income.\n" +
        "- **Risk of non repayment:** a small farmer's income depends on the crop, and a crop failure can make repayment impossible.",
      formula: {
        label: "The bank's test",
        latex: "\\text{Collateral} + \\text{Documents} + \\text{Sure income} \\rightarrow \\text{Loan}",
      },
      authoredExample: {
        prompt: "Kamla, a landless farm worker, asks a bank for a loan to buy a goat. Give reasons why the bank may refuse.",
        steps: [
          "Kamla owns no land or house, so she has no collateral to offer.",
          "She works on daily wages and has no salary slip or employment record to show.",
          "Her income is uncertain, so the bank fears the loan will not be repaid.",
        ],
        answer: "No collateral, no documents and a high risk of non repayment",
      },
      selfCheckExample: {
        prompt: "Why are banks often unwilling to lend to small farmers in a year of poor rainfall?",
        steps: [
          "Repayment of a crop loan depends on the income from the crop.",
          "Poor rainfall raises the chance of crop failure, so the loan may not be repaid.",
        ],
        answer: "The risk of crop failure makes repayment uncertain",
      },
      practiceSet: [
        { prompt: "Name one major reason that prevents the poor from getting bank loans.", answer: "They have no collateral to offer" },
        { prompt: "Which documents might a bank ask a salaried person for before giving a loan?", answer: "Employment records and salary details" },
        { prompt: "Why are moneylenders often willing to lend without collateral?", answer: "They know the borrowers personally" },
      ],
      pyqExampleId: "f9a29db4-998b-4f67-ab00-a25982cd11a8",
      traps: [
        {
          title: "Only one reason in a written answer",
          body: "Give at least three separate reasons, each in its own point: collateral, documents and risk of non repayment.",
        },
        {
          title: "Blaming high interest",
          body: "Banks charge lower interest than moneylenders. They refuse a loan because of risk and missing security, not because the borrower cannot pay a high rate.",
        },
      ],
    },
  ],
};
