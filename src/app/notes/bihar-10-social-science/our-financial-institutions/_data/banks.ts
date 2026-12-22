import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_OF_BANKS_NOTE: SubtopicNote = {
  subtopicName: "Banks in India",
  title: "Banks in India",
  oneLineDefinition:
    "Banks take deposits and give loans; they also act as agents for their customers, issue cheques and drafts, and with the money and capital markets supply the funds an economy runs on.",
  whyItMatters:
    "7 questions, six of them from 2024. The paper asked which bank was set up first (2024 and again 2026), the main functions of commercial banks, the difference between a cheque and a bank draft, an agency function, the odd one out among credit papers, and the parts of the capital market.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxof-early-banks",
      name: "Early banks and the Reserve Bank of India",
      intuition:
        "Indian banking grew one bank at a time, each set up by people who wanted Indian-owned banks. Line up the four names in the order they were born and the MCQ answers itself.",
      definition:
        "- **Punjab National Bank** was founded in **1894** at Lahore, the earliest of the banks the paper asks about.\n" +
        "- Bank of India followed in 1906, Indian Bank in 1907 and Central Bank of India in 1911.\n" +
        "- The **Reserve Bank of India** is the central bank. It began work in 1935 and was nationalised in 1949.\n" +
        "- The RBI issues currency notes, is the banker to the government and the bankers' bank, and controls credit in the country.\n" +
        "- Commercial banks in India are in the public sector, the private sector, or are foreign banks.",
      table: {
        columns: ["Bank", "Year founded"],
        rows: [
          {
            cells: ["Punjab National Bank (Lahore)", "1894"],
            noteAmber: "Board 2024 and 2026 asked which bank was established first: Punjab National Bank.",
          },
          { cells: ["Bank of India", "1906"] },
          { cells: ["Indian Bank", "1907"] },
          { cells: ["Central Bank of India", "1911"] },
          { cells: ["Reserve Bank of India (began work)", "1935"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why is the Reserve Bank of India called the bankers' bank?",
        steps: [
          "Commercial banks keep part of their funds with the RBI.",
          "When they need money, they borrow from the RBI, just as people borrow from a bank.",
        ],
        answer: "Because commercial banks keep funds with it and borrow from it, as customers do with an ordinary bank.",
      },
      practiceSet: [
        { prompt: "What is the central bank of India?", answer: "The Reserve Bank of India" },
        { prompt: "In which city was Punjab National Bank founded?", answer: "Lahore" },
        { prompt: "Name the three kinds of commercial banks in India by ownership.", answer: "Public sector, private sector and foreign banks" },
      ],
      pyqExampleId: "ab90eaf5-d611-481d-9c54-eca69c73196f",
      traps: [
        {
          title: "Central Bank of India as the central bank",
          body: "Central Bank of India is a commercial bank founded in 1911. The central bank of the country is the Reserve Bank of India.",
        },
        {
          title: "The oldest bank as the biggest name",
          body: "Of Punjab National Bank, Bank of India, Indian Bank and Central Bank of India, the oldest is Punjab National Bank. Go by the year, not by how grand the name sounds.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxof-bank-functions",
      name: "Functions of commercial banks",
      intuition:
        "A bank is a meeting point. People with spare money leave it there, and people who need money borrow it. Around this main job, the bank also runs errands for its customers and offers handy services.",
      definition:
        "**Main functions:**\n" +
        "- **Accepting deposits:** savings, current and fixed deposits.\n" +
        "- **Giving loans and advances:** cash credit, overdraft, discounting of bills and term loans.\n" +
        "**Subsidiary functions:**\n" +
        "- **Agency functions:** the bank acts for its customer: collects cheques and bills, pays bills, insurance premiums and taxes, and buys and sells securities.\n" +
        "- **General utility functions:** lockers, bank drafts, travellers' cheques, debit and credit cards, foreign exchange.\n" +
        "- By collecting savings and lending them for production, banks help the economy grow.",
      table: {
        columns: ["Function", "Kind", "Examples"],
        rows: [
          { cells: ["Accepting deposits", "Main", "Savings, current, fixed deposits"] },
          { cells: ["Giving loans", "Main", "Cash credit, overdraft, term loans"] },
          {
            cells: ["Agency", "Subsidiary", "Collecting cheques, paying taxes, buying and selling securities"],
            noteAmber: "Board 2024 asked which is an agency function: buying and selling securities.",
          },
          { cells: ["General utility", "Subsidiary", "Lockers, drafts, travellers' cheques, cards"] },
        ],
      },
      selfCheckExample: {
        prompt: "Is giving a locker to a customer an agency function or a general utility function?",
        steps: [
          "In an agency function the bank acts on the customer's behalf, for example paying a bill.",
          "A locker is a service the bank offers to anyone who wants it.",
        ],
        answer: "A general utility function.",
      },
      practiceSet: [
        { prompt: "Name the two main functions of a commercial bank.", answer: "Accepting deposits and giving loans" },
        { prompt: "Is paying a customer's insurance premium an agency or a utility function?", answer: "An agency function" },
      ],
      pyqExampleId: "7c0e0e17-8dac-4b6c-83be-7d0e84769dc5",
      traps: [
        {
          title: "Loans and deposits as agency work",
          body: "Taking deposits and giving loans are the main functions. Agency functions are the errands done for a customer, such as collecting cheques or buying securities.",
        },
        {
          title: "A functions answer with headings only",
          body: "Under each function, give its kinds (savings, current, fixed deposits) or examples. Headings alone earn little.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxof-cheque-draft",
      name: "Cheque, bank draft, promissory note and overdraft",
      intuition:
        "A cheque is your own order to your bank to pay someone, so it fails if your account is empty. A draft is the bank's own order, already paid for, so it never fails.",
      definition:
        "- **Cheque:** a written order by an account holder to his bank to pay a stated sum to a person. It bounces if the account lacks the money.\n" +
        "- **Bank draft:** issued by the bank itself on its own branch, after the buyer pays the sum in advance. It cannot bounce, and a person without an account can buy one.\n" +
        "- **Promissory note:** a written promise by one person to pay a stated sum to another.\n" +
        "- Cheques, drafts and promissory notes are **credit instruments**: papers that order or promise a payment.\n" +
        "- **Overdraft:** a facility that lets a current account holder draw more than his balance, up to a limit. It is a kind of loan, not a paper instrument.",
      table: {
        columns: ["Point", "Cheque", "Bank draft"],
        rows: [
          {
            cells: ["Who issues it", "The account holder, on his bank", "The bank, on its own branch"],
            noteAmber: "Board 2024 asked the difference between a cheque and a bank draft.",
          },
          { cells: ["Can it bounce?", "Yes, if the balance is short", "No, it is paid for in advance"] },
          { cells: ["Account needed?", "Yes", "No, anyone can buy one"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why is an overdraft not a credit instrument like a cheque?",
        steps: [
          "A credit instrument is a paper that orders or promises a payment.",
          "An overdraft is a facility to draw more than one's balance, which is a loan from the bank.",
        ],
        answer: "Because it is a loan facility, not a paper that orders or promises payment.",
      },
      practiceSet: [
        { prompt: "What is a written promise to pay a stated sum to someone called?", answer: "A promissory note" },
        { prompt: "Can a person without a bank account send money by bank draft?", answer: "Yes, by paying the bank in advance for the draft" },
      ],
      pyqExampleId: "156cdd20-e1ca-4873-928c-aac4c2099829",
      traps: [
        {
          title: "Overdraft and bank draft mixed up",
          body: "A bank draft is a prepaid paper the bank issues. An overdraft is permission to draw more money than the account holds.",
        },
        {
          title: "\"Letter of credit\" read too literally",
          body: "In the MCQ, \"letter of credit\" means a credit paper. The odd one out is the overdraft, because it is a facility, not a paper.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxof-markets",
      name: "Money market and capital market",
      intuition:
        "Some people need money for a few weeks, others for many years. The money market handles the short loans; the capital market handles the long ones that build factories.",
      definition:
        "- The **money market** deals in short-term funds, such as call money, treasury bills and commercial bills.\n" +
        "- The **capital market** supplies long-term funds for industry and trade.\n" +
        "- Parts of the capital market: the securities market (shares and debentures), the industrial securities market and development financial institutions.\n" +
        "- Development financial institutions give long-term loans to industry; IFCI (1948) and IDBI (1964) are examples.",
      table: {
        columns: ["Market", "Period of funds", "Parts"],
        rows: [
          { cells: ["Money market", "Short term", "Call money, treasury bills, commercial bills"] },
          {
            cells: ["Capital market", "Long term", "Securities market, industrial securities market, development financial institutions"],
            noteAmber: "Board 2024 asked which is a part of the capital market: all three are.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A company needs funds for fifteen years to build a factory. Which market should it turn to?",
        steps: ["Funds for many years are long-term funds.", "Long-term funds come from the capital market."],
        answer: "The capital market.",
      },
      practiceSet: [
        { prompt: "Which market deals in treasury bills?", answer: "The money market" },
        { prompt: "Name one development financial institution of India.", answer: "IDBI (or IFCI)" },
      ],
      pyqExampleId: "f4a448d1-c275-4bed-8d26-cd8a35ccd78e",
      traps: [
        {
          title: "Capital market for short loans",
          body: "Short-term funds belong to the money market. The capital market is for long-term funds.",
        },
      ],
    },
  ],
};
