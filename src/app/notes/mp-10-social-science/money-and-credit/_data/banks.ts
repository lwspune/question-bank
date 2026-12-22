import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_MC_BANKS_NOTE: SubtopicNote = {
  subtopicName: "Loan Activities of Banks",
  title: "Loan Activities of Banks",
  oneLineDefinition:
    "Banks keep a small part of their deposits as cash and lend the rest; they charge more interest on loans than they pay on deposits, and that difference is their main income.",
  whyItMatters:
    "One question, from 2023: a fill in the blank on what banks pay a lower rate of interest on. The answer word is deposits.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtxmc-bank-income",
      name: "How banks use deposits and earn",
      intuition:
        "A bank is a meeting point. People with spare money leave it there, and people who need money borrow it. The bank stands in the middle and keeps the gap between the two interest rates.",
      definition:
        "- Banks keep only a **small share of deposits as cash**. Banks in India hold about **15 per cent** of their deposits as cash, to pay depositors who come to withdraw on any day.\n" +
        "- The **major portion** of deposits is used to **give loans**.\n" +
        "- So banks **mediate** between those who have **surplus funds** (depositors) and those who **need funds** (borrowers).\n" +
        "- Banks charge a **higher interest rate on loans** than they pay **on deposits**.\n" +
        "- The difference between the interest taken from borrowers and the interest paid to depositors is the bank's **main source of income**.",
      formula: {
        label: "Bank's main income",
        latex: "\\text{Income} = \\text{Interest charged on loans}-\\text{Interest paid on deposits}",
      },
      authoredExample: {
        prompt: "A bank receives deposits of Rs 1,00,000 and pays 4% a year on them. It keeps 15% as cash and lends the rest at 10% a year. Find its income from this for one year.",
        steps: [
          "Cash kept: 15% of Rs 1,00,000 = Rs 15,000.",
          "Amount lent: Rs 1,00,000 minus Rs 15,000 = Rs 85,000.",
          "Interest earned on loans: 10% of Rs 85,000 = Rs 8,500.",
          "Interest paid to depositors: 4% of Rs 1,00,000 = Rs 4,000.",
          "Income: Rs 8,500 minus Rs 4,000 = Rs 4,500.",
        ],
        answer: "Rs 4,500",
      },
      selfCheckExample: {
        prompt: "A bank has deposits of Rs 2,00,000 and keeps 15% of them as cash. How much can it lend?",
        steps: [
          "Cash kept: 15% of Rs 2,00,000 = Rs 30,000.",
          "Amount it can lend: Rs 2,00,000 minus Rs 30,000 = Rs 1,70,000.",
        ],
        answer: "Rs 1,70,000",
      },
      practiceSet: [
        { prompt: "What is the main source of income of a bank?", answer: "The difference between the interest it charges on loans and the interest it pays on deposits" },
        { prompt: "About what share of their deposits do banks in India keep as cash?", answer: "About 15 per cent" },
        { prompt: "Why does a bank keep some of its deposits as cash?", answer: "To pay the depositors who come to withdraw money on any given day" },
        { prompt: "Between which two groups do banks mediate?", answer: "Depositors, who have surplus funds, and borrowers, who need funds" },
      ],
      pyqExampleId: "bd02bc5f-b81a-45ae-b524-e357b19c7b21",
      traps: [
        {
          title: "Swapping loans and deposits",
          body: "Banks charge MORE on loans and pay LESS on deposits. If it were the other way round, a bank would lose money on every loan.",
        },
        {
          title: "Thinking banks keep all deposits as cash",
          body: "Banks hold only a small share (about 15 per cent in India) as cash. Most of the deposits are lent out.",
        },
      ],
    },
  ],
};
