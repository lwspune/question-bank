import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_MC_LENDING_NOTE: SubtopicNote = {
  subtopicName: "Loan Activities of Banks",
  title: "Loan Activities of Banks: From Savers to Borrowers",
  oneLineDefinition:
    "Banks take deposits from people with spare money, hold back a small part as cash and lend the rest, earning from the gap between two interest rates.",
  whyItMatters:
    "9 questions, seven of them from board papers, spread over 2022 to 2026. Most ask for the functions or role of banks; 2024 asked two MCQs, one on the purpose of bank loans and one, with a picture, on how a bank earns its income.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxmc-mediate",
      name: "The bank as a go-between",
      intuition:
        "Some people have money they do not need today. Others need money today. The bank stands between them.",
      definition:
        "- Banks **accept deposits** and pay interest on them.\n" +
        "- They keep only a small part as cash, about **15 per cent** in India these days, to pay depositors who come to withdraw.\n" +
        "- On any one day only some depositors come, so this is enough.\n" +
        "- They use the **major part** to give **loans** for many economic activities.\n" +
        "- So they **mediate** between those with surplus funds (depositors) and those who need funds (borrowers).",
      formula: {
        label: "Cash held back and money lent",
        latex: "\\text{Cash kept} \\approx 15\\% \\text{ of deposits},\\quad \\text{Money left to lend} \\approx 85\\% \\text{ of deposits}",
      },
      authoredExample: {
        prompt: "A town bank holds deposits of 40 lakh rupees. Using the book's figure, show how it can serve both depositors and borrowers.",
        steps: [
          "Cash kept for withdrawals: 15 per cent of 40 lakh is 6 lakh rupees.",
          "Money available for loans: 40 lakh minus 6 lakh is 34 lakh rupees.",
          "Depositors can still draw cash on a normal day, because only some of them come on any one day.",
          "Borrowers such as farmers, traders and small industries get the loans.",
        ],
        answer: "About 6 lakh rupees stays as cash and about 34 lakh rupees can be lent",
      },
      selfCheckExample: {
        prompt: "Why does a bank not keep all the deposits as cash?",
        steps: [
          "Only a part of the depositors ask for cash on any given day.",
          "The money not needed for them can be lent.",
          "Loans meet the needs of borrowers and earn interest for the bank.",
        ],
        answer: "A small cash reserve is enough for daily withdrawals, so the rest can be lent",
      },
      practiceSet: [
        { prompt: "Roughly what share of deposits do Indian banks hold as cash?", answer: "About 15 per cent" },
        { prompt: "Which two groups does a bank link?", answer: "Depositors with surplus money and borrowers who need money" },
        { prompt: "Name two activities for which banks lend.", answer: "Any two: farming, business, small industry, housing, trade" },
      ],
      pyqExampleId: "670caf31-db7f-4d65-a63d-72577b0b349d",
      traps: [
        {
          title: "Answering only \"banks give loans\"",
          body: "A question on the role of banks wants the full chain: accept deposits, pay interest, keep some cash, lend the rest, link savers with borrowers, earn the difference.",
        },
        {
          title: "Saying banks lend all the deposits",
          body: "They lend the **major part**. A small part stays as cash for withdrawals.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxmc-bank-income",
      name: "How a bank earns",
      intuition:
        "The bank buys the use of money at a lower price and sells it at a higher one.",
      definition:
        "- Banks charge a **higher** rate of interest on loans than they pay on deposits.\n" +
        "- The **difference** between the interest taken from borrowers and the interest paid to depositors is the bank's **main source of income**.",
      formula: {
        label: "Main income of a bank",
        latex: "\\text{Income} = \\text{Interest from borrowers} - \\text{Interest paid to depositors}",
      },
      authoredExample: {
        prompt: "In one year a bank collects 9 lakh rupees of interest from borrowers and pays 5 lakh rupees of interest to depositors. What is its main income from this?",
        steps: [
          "Interest from borrowers is 9 lakh rupees.",
          "Interest paid to depositors is 5 lakh rupees.",
          "Difference: 9 minus 5 is 4 lakh rupees.",
        ],
        answer: "4 lakh rupees, the gap between the two interest amounts",
      },
      selfCheckExample: {
        prompt: "A bank pays 4 rupees a year on every 100 rupees saved and takes 11 rupees a year on every 100 rupees lent. What is the gap?",
        steps: ["Rate on loans is 11 per cent.", "Rate on deposits is 4 per cent.", "The gap is 11 minus 4, that is 7."],
        answer: "7 rupees on every 100 rupees",
      },
      practiceSet: [
        { prompt: "Which interest rate is higher in a bank, on loans or on deposits?", answer: "On loans" },
        { prompt: "What is the main source of a bank's income?", answer: "The difference between interest charged from borrowers and interest paid to depositors" },
      ],
      pyqExampleId: "e670560e-6837-4489-b993-693c7f38cd17",
      traps: [
        {
          title: "Confusing amounts with interest",
          body: "Income is the gap between two **interest** payments. It is not the gap between the money deposited and the money lent.",
        },
      ],
    },
  ],
};
