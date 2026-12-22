import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_MC_LENDING_NOTE: SubtopicNote = {
  subtopicName: "Loan Activities of Banks",
  title: "Loan Activities of Banks, and the Terms of Credit",
  oneLineDefinition:
    "A bank keeps a small part of its deposits as cash, lends out the rest at a higher interest rate than it pays depositors, and lives on the difference.",
  whyItMatters:
    "2 questions, both written answers: 2023 asked to explain the lending activities of banks briefly, and 2024 asked a short note on the loan activities of banks. Learn the book's four points in order.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtxmc-bank-lending",
      name: "What a bank does with its deposits",
      intuition:
        "On any one day only a few depositors come to take out cash. So the bank needs to hold only a little cash and can lend the rest to people who need it.",
      definition:
        "- Banks keep only a **small part of their deposits as cash**. Banks in India these days hold **about 15 per cent** of their deposits as cash, to pay depositors who may come to withdraw on any day.\n" +
        "- They use the **major part of the deposits to give loans**, because there is a huge demand for loans for economic activities.\n" +
        "- So banks **mediate** between those who have **surplus funds (depositors)** and those who **need funds (borrowers)**.\n" +
        "- Banks charge a **higher interest rate on loans** than they pay on deposits. The difference is their **main source of income**.",
      formula: {
        label: "A bank's income",
        latex: "\\text{bank's main income} = \\text{interest charged on loans} - \\text{interest paid on deposits}",
      },
      authoredExample: {
        prompt: "A bank has deposits of Rs 50 crore and keeps 15 per cent of them as cash. How much does it keep as cash, and how much can it lend?",
        steps: [
          "Cash kept \\(= \\dfrac{15}{100} \\times 50 = 7.5\\) crore rupees.",
          "Available for loans \\(= 50 - 7.5 = 42.5\\) crore rupees.",
        ],
        answer: "Rs 7.5 crore as cash and Rs 42.5 crore for loans",
      },
      selfCheckExample: {
        prompt: "In a year a bank pays 5 per cent interest on deposits of Rs 2,00,000 and lends the same Rs 2,00,000 at 11 per cent. What does it earn from the difference?",
        steps: [
          "Interest received on loans \\(= \\dfrac{11}{100} \\times 2{,}00{,}000 = 22{,}000\\) rupees.",
          "Interest paid on deposits \\(= \\dfrac{5}{100} \\times 2{,}00{,}000 = 10{,}000\\) rupees.",
          "Difference \\(= 22{,}000 - 10{,}000 = 12{,}000\\) rupees.",
        ],
        answer: "Rs 12,000",
      },
      practiceSet: [
        { prompt: "About what share of their deposits do banks in India keep as cash?", answer: "About 15 per cent" },
        { prompt: "Whom do banks link through their lending?", answer: "Depositors, who have surplus funds, and borrowers, who need funds" },
        { prompt: "A bank keeps 15 per cent of deposits of Rs 80 crore as cash. How much cash is that?", answer: "\\(\\dfrac{15}{100} \\times 80 = 12\\) crore rupees" },
      ],
      pyqExampleId: "718fcd4c-9d18-4779-a510-f99e8d400deb",
      traps: [
        {
          title: "Saying banks keep all deposits in their safe",
          body: "Banks keep only about 15 per cent as cash. The major part is lent out.",
        },
        {
          title: "Interest the wrong way round",
          body: "Banks charge MORE on loans than they pay on deposits. If they did the opposite, they would have no income.",
        },
        {
          title: "Leaving out the bank's income",
          body: "A note on lending is incomplete without the last point: the difference between the two interest rates is the bank's main income.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtxmc-credit-terms",
      name: "Credit, collateral and the terms of credit",
      intuition:
        "A lender wants two things: interest for the use of the money, and a way to get it back if things go wrong. The terms of a loan spell both out.",
      definition:
        "- **Credit (loan):** an agreement in which the lender supplies the borrower with money, goods or services in return for the **promise of future payment**.\n" +
        "- Every loan has an **interest rate**, paid along with the **principal**.\n" +
        "- **Collateral:** an asset the borrower owns (land, a building, a vehicle, livestock, deposits with banks), used as a **guarantee** to the lender until the loan is repaid. If the loan is not repaid, the lender may sell it.\n" +
        "- **Terms of credit:** the interest rate, the collateral, the documents required and the **mode of repayment**, taken together. They vary with the lender and the borrower.",
      formula: {
        label: "Terms of credit",
        latex: "\\text{interest rate} + \\text{collateral} + \\text{documents} + \\text{mode of repayment}",
      },
      authoredExample: {
        prompt: "Ravi takes a loan of Rs 2,00,000 from a bank to buy a tractor, at 10 per cent a year, repayable in monthly instalments over 4 years. The bank keeps the tractor's papers. Name his terms of credit and find the interest for the first year.",
        steps: [
          "Interest rate: 10 per cent a year.",
          "Collateral: the papers of the tractor.",
          "Mode of repayment: monthly instalments over 4 years.",
          "Interest for one year \\(= \\dfrac{10}{100} \\times 2{,}00{,}000 = 20{,}000\\) rupees.",
        ],
        answer: "10 per cent interest, the tractor's papers as collateral, monthly instalments over 4 years; Rs 20,000 interest in the first year",
      },
      selfCheckExample: {
        prompt: "Why do lenders ask for collateral?",
        steps: [
          "Collateral is an asset of the borrower held as a guarantee.",
          "If the borrower fails to repay, the lender can sell it and recover the money.",
        ],
        answer: "To be sure of getting the money back: if the loan is not repaid, the lender can sell the collateral",
      },
      practiceSet: [
        { prompt: "Give two common examples of collateral.", answer: "Any two: land titles, deposits with banks, livestock, a building, a vehicle" },
        { prompt: "What four things together make up the terms of credit?", answer: "Interest rate, collateral, documentation and mode of repayment" },
      ],
      traps: [
        {
          title: "Collateral as a fee",
          body: "Collateral is not paid to the lender. It is the borrower's asset, held as a guarantee and returned when the loan is repaid.",
        },
        {
          title: "Leaving out a term",
          body: "There are four terms of credit. Documentation is the one students most often forget.",
        },
      ],
    },
  ],
};
