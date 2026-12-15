import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_AC_CA_SYSTEM_NOTE: SubtopicNote = {
  subtopicName: "How a Computerised Accounting System Works",
  title: "How a Computerised Accounting System Works",
  oneLineDefinition:
    "The components and subsystems of a computerised accounting system, its security features and advantages, the codes it uses for accounts, and how its data sits in a database.",
  whyItMatters:
    "This page has 9 questions, 7 of them EASY, from every year 2023 to 2026. Three are on the components and subsystems, two on security and advantages, two on codes, and two on databases.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetaca-components",
      name: "Components and subsystems",
      intuition:
        "A computerised accounting system does the same work as a set of books kept by hand: it records transactions and produces the trial balance and final statements. It needs people, rules, data and machines to do it.",
      definition:
        "- A **computerised accounting system (CAS)** records transactions and turns them into reports using a computer.\n" +
        "- Its **five components** are **procedure**, **data**, **people**, **hardware** and **software**.\n" +
        "- It works through the same stages as manual accounting: transactions are **analysed** and **recorded**, a **trial balance** is prepared, and then the **Profit and Loss Account** and **Balance Sheet**.\n" +
        "- The system is divided into **subsystems**, each handling one area: cash and bank; inventory; sales and accounts receivable; purchase and accounts payable; payroll; fixed assets.\n" +
        "- The **purchase and accounts payable** subsystem records purchases and payments to creditors; the **payroll** subsystem records salaries and wages.",
      table: {
        columns: ["Component", "Role"],
        rows: [
          { cells: ["Procedure", "The method of handling and processing data"] },
          { cells: ["Data", "The facts entered: transactions and accounts"] },
          { cells: ["People", "The users who operate the system"] },
          { cells: ["Hardware", "The computer and its devices"] },
          { cells: ["Software", "The accounting program"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which subsystem records the purchase of goods on credit and the payment to creditors?",
        steps: ["Look for the subsystem that keeps track of what the firm owes suppliers."],
        answer: "The purchase and accounts payable subsystem",
      },
      practiceSet: [
        { prompt: "Name the five components of a computerised accounting system.", answer: "Procedure, data, people, hardware, software" },
        { prompt: "Which subsystem records salaries and wages?", answer: "The payroll subsystem" },
        { prompt: "After transactions are recorded, what is prepared before the final statements?", answer: "The trial balance" },
      ],
      pyqExampleId: "75cac23b-feed-4b14-95f8-25d0d49758fc",
      traps: [
        {
          title: "People are a component",
          body: "A computerised system is not only hardware and software; the people who operate it are one of its five components.",
        },
        {
          title: "Reports are output",
          body: "Reports and ledgers are what the system produces. They are not among its components.",
        },
        {
          title: "Same stages, faster",
          body: "A computer does not change the accounting process; it carries out the same stages, from recording to final statements, more quickly.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetaca-features",
      name: "Security and advantages",
      intuition:
        "Accounting data is valuable and easy to change on a computer, so a CAS guards who may see it and keeps it safe. In return it gives speed, accuracy and reports on demand.",
      definition:
        "- **Security features:** **password security** lets only authorised users into the system, and a **data vault** keeps data encrypted against hacking.\n" +
        "- **Advantages:** speed; accuracy; **timely reports** in the format wanted; efficient record keeping; **economy** in processing data; easy updating; **effective control** over the system; scalability.\n" +
        "- **Limitations:** the cost of installation and training; staff who resist the change; disruption if the system fails; data that can be lost to crashes or viruses.",
      table: {
        columns: ["Feature", "What it does"],
        rows: [
          { cells: ["Password security", "Only authorised users can enter"] },
          { cells: ["Data vault", "Keeps data encrypted against theft"] },
        ],
      },
      selfCheckExample: {
        prompt: "A firm wants only its accounts staff to be able to open the accounting software. Which security feature does this?",
        steps: ["It controls who may enter the system."],
        answer: "Password security",
      },
      practiceSet: [
        { prompt: "Name two advantages of a computerised accounting system.", answer: "Any two of: speed, accuracy, timely reports, economy in processing, efficient record keeping" },
        { prompt: "Name one limitation of a computerised accounting system.", answer: "Any one of: cost of installation and training, staff resistance, system failure, loss of data" },
        { prompt: "Does a CAS make processing cheaper or dearer over time?", answer: "Cheaper: it brings economy in processing" },
      ],
      pyqExampleId: "c131179d-2cbd-4ac2-928c-6169c7ce741e",
      traps: [
        {
          title: "Back up the data",
          body: "Computer records can be lost to a crash or a virus, so regular backups are part of using a CAS safely.",
        },
        {
          title: "Wrong input, wrong output",
          body: "A computer processes what it is given. An error made at data entry runs through every report built on it.",
        },
        {
          title: "Setting up costs money",
          body: "The advantages come after a cost: hardware, software and training staff all have to be paid for first.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetaca-codes",
      name: "Codes for accounts",
      intuition:
        "A computer handles short codes far better than long account names. Codes give each account a unique identity and let accounts of one group be kept together.",
      definition:
        "- **Codification** gives each account a code: a number, letters, or both.\n" +
        "- Codes identify each account uniquely and make data easy to process and records easy to keep in order.\n" +
        "- **Sequential codes** are given one after another in a running series, in the order the accounts are opened.\n" +
        "- **Block codes** reserve a range of numbers for a group, for example one range for all the dealers of one product.\n" +
        "- **Mnemonic codes** are letters that remind the user of the name, such as the first letters of each word.",
      table: {
        columns: ["Kind of code", "How it is formed"],
        rows: [
          { cells: ["Sequential", "Numbers in a running series"] },
          { cells: ["Block", "A range of numbers kept for one group"] },
          { cells: ["Mnemonic", "Letters that recall the name"] },
        ],
      },
      selfCheckExample: {
        prompt: "A firm uses the code \"PJ\" for its Purchases Journal. What kind of code is this?",
        steps: ["The letters are the initials of the name."],
        answer: "A mnemonic code",
      },
      practiceSet: [
        { prompt: "A firm sets aside numbers 300 to 399 for all its suppliers of steel. Kind of code?", answer: "Block code" },
        { prompt: "Must two accounts ever share a code?", answer: "No: each code must be unique" },
        { prompt: "Which kind of code is easiest for a person to remember?", answer: "Mnemonic code" },
      ],
      pyqExampleId: "c54e462e-8d51-4e7e-b805-5ff236b3f454",
      traps: [
        {
          title: "A range is a block code",
          body: "When a whole range of numbers is kept for one group of accounts, the code is a block code, not a sequential one.",
        },
        {
          title: "Letters can be a code",
          body: "Codes need not be numbers. Letters that recall the account's name form a mnemonic code.",
        },
        {
          title: "Codes must be unique",
          body: "A code that two accounts share defeats its purpose; every account needs its own.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetaca-database",
      name: "Accounting data in a database",
      intuition:
        "Behind the screens of accounting software, the data is kept in tables: one for customers, one for invoices, and so on. The tables are linked so that each fact is stored once and used everywhere.",
      definition:
        "- A **database** stores data in **tables**; each **row** is a record and each **column** a field.\n" +
        "- Tables are linked to one another through a **common field** that appears in both, so a customer's details are stored once and used in every invoice.\n" +
        "- **MS Access** is a database program; from Access 2007 a database file is saved with the extension **.accdb**.\n" +
        "- Accounting software may be **ready-to-use**, **customised** or **tailor-made**, depending on how far it is fitted to the firm.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["Table", "A set of records on one subject"] },
          { cells: ["Record", "One row: all the facts about one item"] },
          { cells: ["Field", "One column: one fact about every item"] },
        ],
      },
      selfCheckExample: {
        prompt: "In a table of customers, what is the single row holding one customer's name, address and phone number called?",
        steps: ["A row holds all the facts about one item."],
        answer: "A record",
      },
      practiceSet: [
        { prompt: "What extension does an Access 2007 database file have?", answer: ".accdb" },
        { prompt: "Is a column in a database table a record or a field?", answer: "A field" },
        { prompt: "Name the three kinds of accounting software by how they are fitted to a firm.", answer: "Ready-to-use, customised, tailor-made" },
      ],
      pyqExampleId: "ef3c45c2-d222-4abc-81c1-b6abe664f152",
      traps: [
        {
          title: "Rows are records, columns are fields",
          body: "A record runs across a table; a field runs down it. Mixing them up is the commonest slip in database questions.",
        },
        {
          title: "Store each fact once",
          body: "Linking tables lets a fact such as a customer's address be stored once. Copying it into every table invites mismatches.",
        },
        {
          title: "Not every program is a database",
          body: "A word processor or spreadsheet file is not an Access database; each program saves with its own extension.",
        },
      ],
    },
  ],
};
