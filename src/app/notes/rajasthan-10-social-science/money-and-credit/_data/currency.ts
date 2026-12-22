import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_MC_CURRENCY_NOTE: SubtopicNote = {
  subtopicName: "Modern Forms of Money",
  title: "Modern Forms of Money: Currency, Deposits and Cheques",
  oneLineDefinition:
    "Modern money is currency (notes and coins issued under the government's authority) and deposits in banks, which can be paid out by cheque.",
  whyItMatters:
    "5 questions, the most of any page here. Who issues currency notes in India was asked three years running (MCQs in 2023 and 2024, a one-line answer in 2025: the Reserve Bank of India). 2025 asked a written answer on the details to fill in a cheque, and 2026 asked what a cheque is and why it matters.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxmc-rbi-currency",
      name: "Currency and the Reserve Bank of India",
      intuition:
        "A hundred-rupee note is only printed paper. Everyone accepts it because the law of the country stands behind it, and only one body in India may issue it.",
      definition:
        "- **Currency:** paper notes and coins. It is accepted as a medium of exchange because it is **authorised by the government**.\n" +
        "- In India, the **Reserve Bank of India (RBI)** issues currency notes **on behalf of the central government**.\n" +
        "- By Indian law **no other person or organisation** may issue currency.\n" +
        "- The law makes the **rupee** a medium of payment that **cannot be refused** in settling a transaction in India. So the rupee is widely accepted.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          {
            cells: ["Who issues currency notes in India?", "The Reserve Bank of India"],
            noteAmber: "Board 2024 put the Central Government and State Bank of India among the options. The issuer is the RBI.",
            pyqExampleId: "fbbcf4ea-01e0-42ca-8475-d09cbac66c91",
          },
          { cells: ["On whose behalf?", "The central government"] },
          { cells: ["Can a private bank issue notes?", "No, the law allows no other individual or organisation"] },
          { cells: ["Can a person refuse payment in rupees?", "No, not legally, in India"] },
        ],
      },
      practiceSet: [
        { prompt: "On whose behalf does the RBI issue currency notes?", answer: "The central government" },
        { prompt: "Why is a currency note accepted as a medium of exchange?", answer: "Because it is authorised by the government of the country" },
        { prompt: "Can anyone in India legally refuse a payment made in rupees?", answer: "No" },
      ],
      selfCheckExample: {
        prompt: "Why is the rupee widely accepted as a medium of exchange in India?",
        steps: [
          "The RBI issues it on behalf of the central government, and no one else may issue currency.",
          "The law says the rupee cannot be refused in settling transactions in India.",
        ],
        answer: "Because the government authorises it and the law says no one in India can refuse payment in rupees",
      },
      pyqExampleId: "fbbcf4ea-01e0-42ca-8475-d09cbac66c91",
      traps: [
        {
          title: "State Bank of India for the RBI",
          body: "The State Bank of India is a commercial bank. Notes are issued by the Reserve Bank of India.",
        },
        {
          title: "The Central Government as the issuer",
          body: "The RBI issues notes on behalf of the central government. When asked which institution issues them, write the RBI, not the government.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtxmc-cheque",
      name: "Demand deposits and the cheque",
      intuition:
        "Money in a bank account still works as money. A cheque is the instruction that moves it from one account to another without any cash changing hands.",
      definition:
        "- People keep their extra cash in banks. Banks accept the deposits and pay **interest** on them, and the money is safe.\n" +
        "- Since these deposits can be withdrawn **on demand**, they are called **demand deposits**.\n" +
        "- **Cheque:** a paper instructing the bank to pay a specific amount from the person's account to the person in whose name the cheque has been issued.\n" +
        "- With a cheque, payments are made **directly, without cash**. This facility gives demand deposits the essential feature of money, a **medium of exchange**, so the book counts them as a modern form of money.\n" +
        "- A cheque leaf carries the **account number, the bank branch code and the cheque number**.",
      formula: {
        label: "How a cheque payment moves",
        latex: "\\text{payer's account} \\xrightarrow{\\text{cheque}} \\text{payee's account}",
      },
      authoredExample: {
        prompt: "A cloth trader in Jaipur pays Rs 25,000 to a dye supplier by cheque. Describe how the payment is completed.",
        steps: [
          "The trader, who has an account in a bank, writes a cheque for Rs 25,000 in the supplier's name.",
          "This instructs his bank to pay that amount from his account to the supplier.",
          "The supplier deposits the cheque in his own bank account.",
          "In a couple of days the money moves from one account to the other. No cash is used.",
        ],
        answer: "The cheque tells the trader's bank to transfer Rs 25,000 to the supplier's account, so the payment is made without cash",
      },
      selfCheckExample: {
        prompt: "Why are demand deposits considered as money?",
        steps: [
          "They can be withdrawn whenever the account holder wants.",
          "They can be paid to others by cheque, so they work as a medium of exchange.",
        ],
        answer: "Because they can be withdrawn on demand and used for payments by cheque, so they act as a medium of exchange",
      },
      practiceSet: [
        { prompt: "Why are bank deposits called demand deposits?", answer: "Because they can be withdrawn on demand" },
        { prompt: "Name the three printed numbers on a cheque leaf.", answer: "Account number, bank branch code and cheque number" },
      ],
      pyqExampleId: "648dc6f7-98e8-4a2b-b5f1-e68dd3e483d0",
      traps: [
        {
          title: "Calling a cheque money itself",
          body: "The cheque is only an instruction to the bank. The money is the demand deposit in the account.",
        },
        {
          title: "Defining a cheque without the two people",
          body: "Say from whose account the money is paid and to whom: from the account holder to the person named on the cheque.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtxmc-fill-cheque",
      name: "Filling in a cheque correctly",
      intuition:
        "A bank pays a cheque only if every box is clear and matches its records. One blank or one mismatch, and the cheque comes back.",
      definition:
        "Fill in these, one by one:\n" +
        "- **Date** on which the cheque is written.\n" +
        "- **Pay:** the name of the person to be paid (write **\"Self\"** when the account holder takes the cash personally).\n" +
        "- **Amount in words** and **amount in figures**: the two must agree.\n" +
        "- **Signature** of the account holder, the same as in the bank's records.\n" +
        "- Do not leave gaps before or after the amount, so nothing can be added.",
      formula: {
        label: "Four boxes",
        latex: "\\text{date} + \\text{payee} + \\text{amount (words = figures)} + \\text{signature}",
      },
      authoredExample: {
        prompt: "Meena wants to pay her school fee of Rs 4,850 by cheque to Vidya Niketan School. What should she write on the cheque?",
        steps: [
          "Date: the day she writes the cheque.",
          "Pay: Vidya Niketan School.",
          "Amount in words: Rupees four thousand eight hundred fifty only; in figures: 4,850.",
          "Her signature, as given to the bank.",
        ],
        answer: "Date, the school's name as payee, Rs 4,850 in words and figures, and her signature",
      },
      selfCheckExample: {
        prompt: "A cheque reads \"Rupees six hundred only\" in words and \"660\" in figures. What is wrong?",
        steps: [
          "Six hundred is 600, but the figures say 660.",
          "The words and the figures do not match, so the bank can refuse to pay.",
        ],
        answer: "The amount in words (600) and in figures (660) do not match",
      },
      practiceSet: [
        { prompt: "What should be written as the payee's name when the account holder draws cash for herself?", answer: "Self" },
        { prompt: "Whose signature must be on a cheque?", answer: "The account holder's, as in the bank's records" },
      ],
      pyqExampleId: "dcd3f6f7-98f9-4779-b80f-1ececac8b420",
      traps: [
        {
          title: "Amount in one form only",
          body: "Write the amount both in words and in figures, and check that they agree.",
        },
        {
          title: "Someone else signs",
          body: "Only the account holder signs. A grandchild can fill in the details, but the signature must be the account holder's own.",
        },
      ],
    },
  ],
};
