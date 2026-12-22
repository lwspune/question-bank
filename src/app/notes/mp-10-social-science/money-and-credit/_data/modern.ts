import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_MC_MODERN_NOTE: SubtopicNote = {
  subtopicName: "Modern Forms of Money",
  title: "Modern Forms of Money: Currency and Bank Deposits",
  oneLineDefinition:
    "Today money is held as currency (paper notes and coins, issued by the Reserve Bank of India) and as demand deposits in banks, which can be paid out by cheque.",
  whyItMatters:
    "One question, from 2025: a true or false item saying that modern forms of money include currency, paper notes and coins. It is true, and the other modern form is bank deposits.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxmc-currency-deposits",
      name: "Currency and demand deposits",
      intuition:
        "A hundred rupee note is only printed paper. Nobody can eat it or wear it, yet every shop takes it. The reason is that the government stands behind it. Money in a bank account works the same way, because a cheque can pay with it.",
      definition:
        "- **Earlier forms:** Indians first used **grains and cattle** as money, then **metallic coins** of gold, silver and copper.\n" +
        "- **Currency** (paper notes and coins) is the first modern form. It is not made of precious metal and has no use of its own.\n" +
        "- Currency is accepted because it is **authorised by the government**. In India the **Reserve Bank of India** issues currency notes on behalf of the central government; no other person or organisation may issue currency.\n" +
        "- By law no one in India can refuse a payment made in rupees.\n" +
        "- **Demand deposits** are the second modern form: money kept in a bank account that can be withdrawn **on demand**. The bank pays interest on them.\n" +
        "- A **cheque** is a paper telling the bank to pay a stated amount from the payer's account to the person named on it. Because cheques let deposits settle payments without cash, demand deposits are money too.",
      table: {
        columns: ["Feature", "Currency", "Demand deposits"],
        rows: [
          { cells: ["What it is", "Paper notes and coins", "Money in a bank account"] },
          { cells: ["Issued or held by", "Reserve Bank of India, for the central government", "Banks, for their depositors"] },
          { cells: ["Why people accept it", "It is authorised by the government", "Payment by cheque is widely accepted"] },
          { cells: ["How it pays", "Handed over directly as cash", "Transferred by cheque from one account to another"] },
          { cells: ["Earns interest", "No", "Yes"] },
        ],
      },
      practiceSet: [
        { prompt: "Which two things make up modern money?", answer: "Currency (paper notes and coins) and demand deposits with banks" },
        { prompt: "Who issues currency notes in India?", answer: "The Reserve Bank of India, on behalf of the central government" },
        { prompt: "Why are bank deposits called demand deposits?", answer: "Because they can be withdrawn whenever the account holder demands" },
        { prompt: "True or false: modern currency is made of gold and silver.", answer: "False. Modern currency is not made of precious metal; it is accepted because the government authorises it" },
      ],
      pyqExampleId: "00139200-0715-4831-a01c-c2a9e15233ef",
      traps: [
        {
          title: "Saying the government prints notes itself",
          body: "The Reserve Bank of India issues currency notes on behalf of the central government. Name the RBI in a blank or a one word answer.",
        },
        {
          title: "Forgetting that deposits are money",
          body: "Modern money is currency and demand deposits. A list with only notes and coins is half the answer.",
        },
        {
          title: "Giving value to the paper",
          body: "A currency note has no use of its own. It is accepted because the government authorises it, not because of what it is made of.",
        },
      ],
    },
  ],
};
