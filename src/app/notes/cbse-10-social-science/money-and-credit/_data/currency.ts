import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_MC_CURRENCY_NOTE: SubtopicNote = {
  subtopicName: "Modern Forms of Money",
  title: "Modern Forms of Money: Currency, Bank Deposits and Cheques",
  oneLineDefinition:
    "Today money is of two kinds, currency in your hand and demand deposits in a bank that you can spend by cheque.",
  whyItMatters:
    "14 questions, nine of them from board papers, with at least one in every year from 2022 to 2026. The board asked who issues currency notes, why the rupee is accepted (as MCQs and as assertion and reason), why demand deposits matter, and in 2024 it showed a cheque and asked for its number.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctxmc-currency",
      name: "Currency and why everyone accepts it",
      intuition:
        "A hundred rupee note is only a slip of paper. You take it because the law and the government stand behind it.",
      definition:
        "- Early Indians used **grains and cattle** as money, then came coins of **gold, silver and copper**.\n" +
        "- **Modern currency** is paper notes and coins. It is not made of precious metal and has no use of its own.\n" +
        "- It is accepted because the **government of the country authorises it**.\n" +
        "- The **Reserve Bank of India** issues currency notes **on behalf of the central government**. No other person or body may issue currency.\n" +
        "- By law, **no one in India can refuse** a payment made in rupees.",
      table: {
        columns: ["Question asked", "Correct answer", "Wrong options to watch"],
        rows: [
          {
            cells: ["Who issues currency notes?", "Reserve Bank of India", "Finance Ministry, NITI Aayog, State Bank of India"],
            noteAmber: "Assertion and reason in 2024 and 2025 gave a true statement about the rupee with a false reason (State Governments; World Bank). Choose: A true, R false.",
            pyqExampleId: "2dc6c7ff-ff33-4ce6-a413-f19bec50f70f",
          },
          { cells: ["On whose behalf?", "The central government", "State governments, World Bank"] },
          { cells: ["Why is the rupee accepted?", "It is authorised by the government", "It is made of a costly material"] },
        ],
      },
      practiceSet: [
        { prompt: "Name two things used as money in very early India.", answer: "Grains and cattle" },
        { prompt: "What does a 10 rupee note carry across its top?", answer: "The name Reserve Bank of India" },
        { prompt: "Is modern currency valuable as a material?", answer: "No. It has no use of its own; it is accepted because the government authorises it" },
      ],
      selfCheckExample: {
        prompt: "A shopkeeper says he will not take a rupee note from a customer and wants a gold ring instead. What does the law say, and why is paper acceptable?",
        steps: [
          "The law makes the rupee a means of payment that cannot be refused in India.",
          "The note is issued by the Reserve Bank of India on behalf of the central government.",
          "Its acceptance comes from this authority, not from the value of the paper.",
        ],
        answer: "He cannot refuse the rupee; its value as money rests on government authority",
      },
      pyqExampleId: "2dc6c7ff-ff33-4ce6-a413-f19bec50f70f",
      traps: [
        {
          title: "Writing that the government prints the notes itself",
          body: "The book's words are that the **Reserve Bank of India issues** them **on behalf of the central government**. Write both names.",
        },
        {
          title: "Reading the reason too fast",
          body: "In assertion and reason items, one wrong word in R (State Governments, World Bank) makes it false. Check every name before picking \"both true\".",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxmc-deposits",
      name: "Demand deposits: money in the bank",
      intuition:
        "Money left in a bank account is still yours to use. You can take it out when you like or pay someone straight from the account.",
      definition:
        "- People keep only some cash for daily needs and put the rest in a **bank account**.\n" +
        "- The bank keeps it safe and pays **interest** on it.\n" +
        "- It can be withdrawn **on demand**, so it is called a **demand deposit**.\n" +
        "- Payments can be made from it by **cheque**, without cash.\n" +
        "- Being widely accepted as a means of payment, demand deposits **count as money** along with currency.",
      table: {
        columns: ["Feature", "Gain to the depositor", "Why it matters"],
        rows: [
          { cells: ["Kept with a bank", "Safety", "No fear of loss or theft at home"] },
          { cells: ["Interest paid", "Savings earn an income", "It encourages saving"] },
          {
            cells: ["Withdrawn on demand", "Money is there when needed", "This gives the deposit its name"],
            noteAmber: "Board 2022 asked how a demand deposit is an essential feature of money. Link it to payment by cheque.",
            pyqExampleId: "a5fc2052-1cd5-45fa-9b0d-e951486aabe7",
          },
          { cells: ["Payment by cheque", "No need to carry cash", "Lets the deposit act as a medium of exchange"] },
        ],
      },
      practiceSet: [
        { prompt: "Why are bank deposits of this kind called demand deposits?", answer: "Because they can be withdrawn on demand" },
        { prompt: "What two things make up money in the modern economy?", answer: "Currency and demand deposits" },
        { prompt: "What does a bank pay a depositor for keeping money with it?", answer: "Interest" },
      ],
      selfCheckExample: {
        "prompt": "Aman has 2,000 rupees in a tin box at home and 9,000 rupees in a bank account that he can draw at any time. Which is currency and which is a demand deposit?",
        "steps": [
          "Notes and coins held by the public are currency.",
          "Money in a bank that can be withdrawn on demand is a demand deposit.",
          "Both can be used to pay, so both count as money."
        ],
        "answer": "The 2,000 rupees is currency; the 9,000 rupees is a demand deposit"
      },
      pyqExampleId: "a5fc2052-1cd5-45fa-9b0d-e951486aabe7",
      traps: [
        {
          title: "Calling the deposit money only because it earns interest",
          body: "Interest is a benefit. What makes it **money** is that it can be used to make payments, by cheque, without cash.",
        },
        {
          title: "Forgetting the role of the bank",
          body: "Without banks there would be no demand deposits and no cheques. Say so when asked about modern forms of money.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxmc-cheque",
      name: "Reading and using a cheque",
      intuition:
        "A cheque is a written order: it tells your bank to take a stated sum from your account and pay it to a named person.",
      definition:
        "- A **cheque** is a paper instructing the bank to pay a specific amount from a person's account to the person named on it.\n" +
        "- The person writing it is the **payer**. The person named after \"Pay\" is the one who gets the money.\n" +
        "- When the receiver deposits it in his own account, money moves **from one account to another** in a couple of days, with no cash.\n" +
        "- To draw cash for yourself, write **Self** after \"Pay\", give the amount in words and figures, sign and hand it in at your branch.",
      table: {
        columns: ["What is printed or written", "Meaning"],
        rows: [
          {
            cells: ["First group of figures in the bottom line", "Cheque number"],
            noteAmber: "Board 2024 showed a cheque and asked for the cheque number. Do not confuse it with the bank branch code or the account number.",
            pyqExampleId: "b9281a86-22c0-4820-84d1-c022b6b03062",
          },
          { cells: ["Next group in the bottom line", "Code of the bank and branch"] },
          { cells: ["Number in the printed box", "Account number of the payer"] },
          { cells: ["Signature at the bottom", "The payer's approval of the payment"] },
        ],
      },
      practiceSet: [
        { prompt: "In a cheque from Joseph to Fatima, whose bank balance falls?", answer: "Joseph's, because he is the payer" },
        { prompt: "What do you write after Pay when you want your own cash?", answer: "Self" },
        { prompt: "Can a cheque payment be completed without cash?", answer: "Yes, the money moves from one bank account to another" },
      ],
      selfCheckExample: {
        prompt: "Deepa gives a cheque of 7,500 rupees to a furniture maker. Trace what happens to the two bank accounts.",
        steps: [
          "The furniture maker deposits the cheque in his own account.",
          "7,500 rupees is taken out of Deepa's account.",
          "The same sum is added to the furniture maker's account, in a couple of days.",
        ],
        answer: "Deepa's balance falls by 7,500 rupees and the furniture maker's rises by 7,500 rupees, with no cash used",
      },
      pyqExampleId: "b9281a86-22c0-4820-84d1-c022b6b03062",
      traps: [
        {
          title: "Saying both balances rise",
          body: "A cheque only moves money. The payer's balance **falls** and the receiver's balance **rises** by the same sum.",
        },
        {
          title: "Picking the longest number as the cheque number",
          body: "The long number in the box is the **account number**. The cheque number is the first short group in the line at the foot.",
        },
      ],
    },
  ],
};
