import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_BT_ACCOUNTS_NOTE: SubtopicNote = {
  subtopicName: "Types of Banks and Bank Accounts",
  title: "Types of Bank Accounts",
  oneLineDefinition:
    "A bank offers four main accounts: savings for people who save, current for traders who deal in money all day, recurring for a fixed sum saved every month, and fixed deposit for a lump sum kept for a fixed time.",
  whyItMatters:
    "3 questions, each of 1 mark: which account a student should open (an MCQ, 2026), and two one-line answers about the current account: the account that pays service charges (2023) and the account that allows any number of transactions in a day (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktxbt-four-accounts",
      name: "The four kinds of bank account",
      intuition:
        "Each account fits a different need. A student saving pocket money, a shopkeeper paying suppliers every hour, a parent putting aside a little each month, and a retired person locking away a large sum all want different things from a bank.",
      definition:
        "- **Savings bank account:** for people who want to save. Money can be put in and taken out when needed, and it **earns interest**. It suits students, salaried people and families.\n" +
        "- **Current account:** for **businessmen and traders**. Any number of deposits and withdrawals can be made in a day. The bank usually pays **no interest** and collects **service charges**.\n" +
        "- **Recurring deposit account:** a **fixed amount** is deposited **every month** for a fixed period. The total with interest is paid at the end.\n" +
        "- **Fixed (term) deposit account:** a **lump sum** is kept for a **fixed period** and earns a **higher interest**. It is not meant to be withdrawn before the period ends.\n" +
        "- Banks themselves are of many kinds: the **Reserve Bank of India** is the central bank of the country; **commercial banks** such as the State Bank of India and **cooperative banks** serve the public.",
      table: {
        columns: ["Account", "Who it suits", "Deposits and withdrawals", "Interest"],
        rows: [
          { cells: ["Savings bank", "Students, salaried people, families", "Any time, as needed", "Earns interest"] },
          { cells: ["Current", "Businessmen and traders", "Any number in a day", "Usually none; service charges are collected"] },
          { cells: ["Recurring deposit", "People saving a little every month", "A fixed sum each month; paid back at the end", "Higher than savings"] },
          { cells: ["Fixed (term) deposit", "People with a lump sum to keep aside", "One deposit; paid back after the fixed period", "Higher than savings"] },
        ],
        caption: "Match the account to the person's need: saving, daily business, monthly saving or a lump sum.",
      },
      selfCheckExample: {
        prompt: "Mr Gowda has Rs 50,000 from selling his crop and will not need it for two years. Which account should he open?",
        steps: [
          "He has a lump sum and does not need it for a fixed period.",
          "A fixed deposit keeps a lump sum for a fixed time at a higher interest.",
        ],
        answer: "A fixed (term) deposit account",
      },
      practiceSet: [
        { prompt: "Which account suits a person who wants to deposit a fixed amount every month?", answer: "A recurring deposit account" },
        { prompt: "In which account is one lump sum kept for a fixed period?", answer: "A fixed (term) deposit account" },
        { prompt: "Name the central bank of India.", answer: "The Reserve Bank of India" },
        { prompt: "Which account is most suitable for a salaried person who wants to save part of the salary and draw it when needed?", answer: "A savings bank account" },
      ],
      pyqExampleId: "ef96b688-1fe0-487d-82ed-0b9fdd423b06",
      traps: [
        {
          title: "Choosing a current account for a student",
          body: "A current account is for businessmen who make many transactions a day, and it pays no interest. A student who wants to save needs a savings bank account.",
        },
        {
          title: "Mixing up recurring and fixed deposits",
          body: "Recurring: a fixed sum EVERY MONTH. Fixed: ONE lump sum for a fixed period. The word \"recurring\" means happening again and again.",
        },
        {
          title: "Thinking a fixed deposit can be drawn any day",
          body: "A fixed deposit is kept for a fixed period. Money that must be drawn often belongs in a savings or current account.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktxbt-current-account",
      name: "The current account: many transactions, no interest",
      intuition:
        "A shopkeeper may receive and pay money twenty times a day. He needs an account with no limit on transactions. The bank does extra work for him, so instead of paying him interest it charges him for the service.",
      definition:
        "- A **current account** is opened mainly by **traders, businessmen and firms**.\n" +
        "- **Any number of deposits and withdrawals** can be made in a day.\n" +
        "- The bank usually pays **no interest** on it.\n" +
        "- The bank collects **service charges** (bank charges) for running it.\n" +
        "- A one-line answer names the account and, if it helps, one feature: \"In a current account, any number of transactions can be made in a day.\"",
      formula: {
        label: "Spotting the current account",
        latex: "\\text{Many transactions a day} + \\text{no interest} + \\text{service charges} \\rightarrow \\text{Current account}",
      },
      authoredExample: {
        prompt: "A wholesale vegetable trader in Hubballi receives and makes payments many times every day. Which bank account suits him, and why?",
        steps: [
          "He needs to deposit and withdraw money many times in a single day.",
          "A current account allows any number of transactions in a day.",
          "It is meant for traders and businessmen, though it pays no interest and the bank collects service charges.",
        ],
        answer: "A current account, because it allows any number of transactions in a day",
      },
      selfCheckExample: {
        prompt: "On which account does a bank usually pay no interest at all?",
        steps: [
          "Savings, recurring and fixed deposits all earn interest.",
          "The current account is the one meant for business use, without interest.",
        ],
        answer: "The current account",
      },
      practiceSet: [
        { prompt: "Who usually opens a current account?", answer: "Traders, businessmen and firms" },
        { prompt: "Why does a bank collect service charges on a current account?", answer: "Because it allows any number of transactions and the bank pays no interest, so the account holder pays for the service" },
        { prompt: "Give one difference between a savings account and a current account.", answer: "A savings account earns interest; a current account usually earns none (or: a current account allows any number of transactions in a day)" },
      ],
      pyqExampleId: "d80d719d-4b6d-43ce-9606-62c9962ce3a9",
      traps: [
        {
          title: "Saying a savings account allows unlimited transactions",
          body: "The account built for any number of transactions in a day is the current account. A savings account is meant for saving.",
        },
        {
          title: "Thinking a current account earns more interest",
          body: "It is the other way round. A current account usually earns no interest, and the customer pays service charges.",
        },
        {
          title: "Answering a one-mark question with a paragraph",
          body: "A one-line answer needs the account's name in a full sentence. One feature is enough; the rest wastes time.",
        },
      ],
    },
  ],
};
