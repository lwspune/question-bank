import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_MC_TERMS_NOTE: SubtopicNote = {
  subtopicName: "Terms of Credit",
  title: "Terms of Credit and Collateral",
  oneLineDefinition:
    "The terms of credit are a loan's interest rate, collateral, documents and mode of repayment; collateral is an asset the borrower pledges until the loan is repaid.",
  whyItMatters:
    "3 questions, all written answers: in 2024, why banks may not lend to certain borrowers; in 2025, why lenders ask for collateral; and in 2026, what the terms of credit are.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtxmc-collateral",
      name: "Collateral and why lenders ask for it",
      intuition:
        "Lending is a promise you cannot see. Collateral turns the promise into something the lender can hold. If the borrower does not pay, the lender still has a way to get the money back.",
      definition:
        "- **Collateral** is an asset that the borrower owns, such as **land, a building, a vehicle, livestock or deposits with banks**, and uses as a **guarantee** to the lender until the loan is repaid.\n" +
        "- If the borrower **fails to repay**, the lender has the **right to sell the collateral** to get the payment.\n" +
        "- So lenders ask for collateral to **protect themselves** against the risk of non repayment.\n" +
        "- Common examples: **land titles, bank deposits, livestock**.\n" +
        "- The poor often have **no collateral**, which is a major reason they cannot get bank loans.",
      formula: {
        label: "How collateral protects the lender",
        latex: "\\text{Loan not repaid} \\rightarrow \\text{Lender sells collateral} \\rightarrow \\text{Money recovered}",
      },
      authoredExample: {
        prompt: "Ravi takes a bank loan to open a shop and gives the papers of his house as security. Explain the role of the house papers.",
        steps: [
          "The house is an asset Ravi owns, so its papers act as collateral.",
          "The bank keeps the papers until Ravi repays the whole loan with interest.",
          "If Ravi fails to repay, the bank has the right to sell the house to recover its money.",
          "The papers are returned to Ravi once the loan is fully repaid.",
        ],
        answer: "The house papers are collateral: a guarantee the bank can use if the loan is not repaid",
      },
      selfCheckExample: {
        prompt: "A truck owner takes a loan and pledges the truck. What happens to the truck if he repays the loan in full?",
        steps: [
          "The truck is collateral only until the loan is repaid.",
          "Once the full loan with interest is repaid, the lender's claim on the truck ends.",
        ],
        answer: "The truck stays with the owner, free of any claim",
      },
      practiceSet: [
        { prompt: "Fill in the blank: ________ is an asset that the borrower owns and uses as a guarantee until the loan is repaid.", answer: "Collateral" },
        { prompt: "Give three examples of collateral.", answer: "Land, a building and deposits with banks (also a vehicle or livestock)" },
        { prompt: "What right does a lender have if the borrower fails to repay?", answer: "The right to sell the collateral to obtain payment" },
      ],
      pyqExampleId: "3ae05e48-85a0-4610-be05-362d2b1e693f",
      traps: [
        {
          title: "Calling collateral the interest",
          body: "Interest is the extra amount paid on the loan. Collateral is an asset pledged as security; it is not a payment.",
        },
        {
          title: "Stopping at the definition",
          body: "When asked why lenders want collateral, add the reason: if the loan is not repaid, the lender can sell the asset and get the money back.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxmc-loan-terms",
      name: "The four terms of credit",
      intuition:
        "Two loans of the same amount can be very different deals. One asks for little interest and no security; the other takes your land papers and charges much more. The terms are what make the difference.",
      definition:
        "- Every loan agreement fixes an **interest rate**, paid along with the **principal** (the amount borrowed).\n" +
        "- The **terms of credit** are: the **interest rate**, the **collateral**, the **documentation required** and the **mode of repayment**.\n" +
        "- The terms **vary** from one credit arrangement to another, depending on the **nature of the lender and the borrower**.\n" +
        "- **Easy terms** mean a **low** interest rate, **easy** conditions for repayment and **less** collateral and documentation.",
      table: {
        columns: ["Term of credit", "What it means", "Example: a bank tractor loan"],
        rows: [
          { cells: ["Interest rate", "The extra amount paid each year on the loan", "9 per cent a year"] },
          { cells: ["Collateral", "An asset kept as security until repayment", "Papers of the farmer's land"] },
          { cells: ["Documentation", "Papers the lender asks to see", "Land records and proof of income"] },
          { cells: ["Mode of repayment", "How and when the loan is paid back", "Instalments after each harvest for five years"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the four terms of credit.", answer: "Interest rate, collateral, documentation requirement and mode of repayment" },
        { prompt: "Fill in the blanks: Easy terms of credit mean ________ interest rate and ________ collateral.", answer: "low; less" },
        { prompt: "On what does the variation in terms of credit depend?", answer: "On the nature of the lender and the borrower" },
      ],
      pyqExampleId: "04251b8c-bb4f-43d1-82c9-7e4f55809362",
      traps: [
        {
          title: "Naming only the interest rate",
          body: "Terms of credit are four things together: interest rate, collateral, documents and mode of repayment. Listing one or two loses marks.",
        },
        {
          title: "Thinking terms are the same everywhere",
          body: "The terms change from lender to lender. A moneylender and a bank may lend the same amount on very different terms.",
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
