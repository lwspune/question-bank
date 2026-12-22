import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_BT_FUNCTIONS_NOTE: SubtopicNote = {
  subtopicName: "Banks and Their Functions",
  title: "Banks, Post Offices and Their Services",
  oneLineDefinition:
    "A bank takes deposits, keeps money safe, lends it, pays interest and moves money from place to place; a post office also takes small savings and runs saving schemes, mainly for people in villages.",
  whyItMatters:
    "5 questions, all written answers of 2 or 3 marks. Three ask the same thing in new words: the services or functions of a bank (2023, 2024 and 2025). Two ask how post offices help people save or what money work they do (2024 and 2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktxbt-bank-services",
      name: "What a bank does for its customers",
      intuition:
        "Think of a bank as a safe house for money that also works. Your money sits there safely, earns a little interest, and is lent to someone who needs it. Around that core, the bank does many small jobs for you: sending money, keeping valuables, paying bills.",
      definition:
        "- A **bank** is an institution that **accepts deposits** from the public and **gives loans**. These two are its **main functions**.\n" +
        "- **Accepting deposits:** people open savings, current, recurring and fixed deposit accounts. The bank keeps their money **safe** and pays **interest** on most deposits.\n" +
        "- **Giving loans:** the bank lends for farming, business, education, a house or a vehicle, and charges interest on the loan.\n" +
        "- **Transfer of money:** by **cheque**, **demand draft** and **electronic transfer**, so cash need not be carried.\n" +
        "- **Other services:** ATM and debit cards, **safe deposit lockers**, collecting cheques and bills, and paying on the customer's behalf.\n" +
        "- By collecting small savings and lending them, banks **mobilise savings** for the growth of the economy.",
      table: {
        columns: ["Service", "What the bank does", "Who it helps"],
        rows: [
          { cells: ["Accepting deposits", "Opens savings, current, recurring and fixed deposit accounts and keeps the money safe", "Anyone who wants to save"] },
          { cells: ["Paying interest", "Adds interest to savings, recurring and fixed deposits", "Depositors, whose money grows"] },
          { cells: ["Giving loans", "Lends for crops, shops, studies, houses and vehicles", "Farmers, traders, students, families"] },
          { cells: ["Transfer of money", "Sends money by cheque, demand draft or electronic transfer", "People paying someone in another place"] },
          { cells: ["Lockers and cards", "Gives safe deposit lockers, ATM cards and debit cards", "Customers keeping valuables or drawing cash at any hour"] },
          { cells: ["Agency work", "Collects cheques and bills and makes payments for the customer", "Busy customers and businesses"] },
        ],
        caption: "Write each service as its own point, with one line on what it means.",
      },
      selfCheckExample: {
        prompt: "Leela runs a tailoring shop in Mysuru and must pay a cloth supplier in Surat. Name two ways her bank can send the money.",
        steps: [
          "She can give the supplier a cheque, which the supplier's bank collects.",
          "She can buy a demand draft, or send the money by electronic transfer.",
        ],
        answer: "By cheque, demand draft or electronic transfer: any two",
      },
      practiceSet: [
        { prompt: "Name the two main functions of a bank.", answer: "Accepting deposits and giving loans" },
        { prompt: "Name three ways in which a bank transfers money from one place to another.", answer: "Cheque, demand draft and electronic transfer" },
        { prompt: "Which bank service helps a family keep its gold ornaments safe?", answer: "A safe deposit locker" },
        { prompt: "How do banks help the economy grow?", answer: "They collect small savings from many people and lend them for farming, trade and industry" },
      ],
      pyqExampleId: "048feb17-8f88-400d-b54d-06413047d2df",
      traps: [
        {
          title: "Listing only deposits and loans",
          body: "Deposits and loans are the main functions, but a longer answer needs more points: transfer of money, lockers, cards and collecting bills. Give as many separate points as the marks ask for.",
        },
        {
          title: "Writing one long sentence",
          body: "Examiners look for separate points. Number them (i), (ii), (iii) and give each its own line, with a short explanation.",
        },
        {
          title: "Saying a bank keeps all deposits locked away",
          body: "A bank keeps the money safe, but it does not just store it. It lends most of it out and pays the depositor interest.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktxbt-post-office",
      name: "How post offices help people save",
      intuition:
        "In many villages the post office is nearer than any bank. So it does bank-like money work too: it takes small savings, pays interest, runs government saving schemes and sends money to families far away.",
      definition:
        "- Post offices accept **savings bank accounts**, **recurring deposits** and **time deposits**, and pay interest on them.\n" +
        "- They sell government saving schemes: **National Savings Certificates (NSC)**, **Kisan Vikas Patra (KVP)** and the **Public Provident Fund (PPF)**.\n" +
        "- They send money by **money order** and by electronic transfer.\n" +
        "- They offer **postal life insurance**, and pay pensions and other government payments, mainly in rural areas.\n" +
        "- Because post offices reach every village, they help **rural people save safely** instead of keeping cash at home.",
      table: {
        columns: ["Post office service", "What it does"],
        rows: [
          { cells: ["Savings bank account", "Takes small savings and pays interest on them"] },
          { cells: ["Recurring and time deposits", "Takes a fixed sum every month, or a lump sum for a fixed time, at a higher interest"] },
          { cells: ["NSC, KVP and PPF", "Government saving schemes that encourage people to save for the long term"] },
          { cells: ["Money order", "Sends money to a person in another place"] },
          { cells: ["Postal life insurance", "Insures the life of the account holder"] },
        ],
      },
      selfCheckExample: {
        prompt: "A farmer in a small village has no bank nearby. How can the village post office help him save?",
        steps: [
          "He can open a savings bank account or a recurring deposit at the post office and earn interest.",
          "He can buy a saving scheme such as a National Savings Certificate or Kisan Vikas Patra.",
        ],
        answer: "Through a post office savings account, a recurring deposit, or schemes such as NSC and KVP",
      },
      practiceSet: [
        { prompt: "Name two saving schemes sold by post offices.", answer: "National Savings Certificate and Kisan Vikas Patra (also the Public Provident Fund)" },
        { prompt: "How does a post office send money to a person in another town?", answer: "By money order, or by electronic transfer" },
        { prompt: "Why are post offices important for saving in villages?", answer: "They reach almost every village, so rural people can save safely and earn interest without travelling to a bank" },
      ],
      pyqExampleId: "ecfa2e3a-b23a-45ba-9d6e-780bd0ef481f",
      traps: [
        {
          title: "Thinking a post office only handles letters",
          body: "A post office also runs savings accounts, deposits, saving schemes, money orders and life insurance. A question on its money work wants these.",
        },
        {
          title: "Naming the schemes without saying what they do",
          body: "Writing \"NSC, KVP, PPF\" alone is thin. Add that they are saving schemes that pay interest and help people save safely.",
        },
        {
          title: "Mixing up the two questions",
          body: "\"How do post offices help to save\" wants the savings side: accounts, deposits and schemes. \"Financial transactions of post offices\" also wants money orders, insurance and pension payments.",
        },
      ],
    },
  ],
};
