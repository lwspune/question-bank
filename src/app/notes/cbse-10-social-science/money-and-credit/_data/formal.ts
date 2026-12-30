import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_MC_FORMAL_NOTE: SubtopicNote = {
  subtopicName: "Formal Sector Credit in India",
  title: "Formal Sector Credit in India: Banks, Cooperatives and the RBI",
  oneLineDefinition:
    "Formal lenders are banks and cooperatives watched by the Reserve Bank of India; informal lenders answer to nobody and usually charge far more.",
  whyItMatters:
    "62 questions, fifty-two of them from board papers, more than any other page, with several in every year from 2022 to 2026. Expect differences between formal and informal credit, the role of the Reserve Bank of India, why the formal sector must grow, the value of cheap credit, and MCQs and assertion and reason items on who borrows from whom.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctxmc-formal-informal",
      name: "Formal against informal credit",
      intuition:
        "Ask two things of a lender: is anyone watching how it lends, and how much does it charge?",
      definition:
        "- **Formal sources:** **banks and cooperatives** (government schemes are counted here too in board MCQs).\n" +
        "- **Informal sources:** **moneylenders, traders, employers, landlords, relatives and friends**.\n" +
        "- A \"differentiate\" answer must show **both sides of each point**.",
      table: {
        columns: ["Point", "Formal", "Informal"],
        rows: [
          {
            cells: ["Who lends", "Banks, cooperatives", "Moneylenders, traders, employers, relatives, friends"],
            noteAmber: "Differences were asked in 2022, 2023, 2025 and 2026. Write points in pairs.",
            pyqExampleId: "5082ebb3-7daa-445d-b4f0-75191defb80d",
          },
          { cells: ["Supervision", "Reserve Bank of India supervises", "No organisation supervises"] },
          { cells: ["Interest", "Comparatively low", "Usually much higher"] },
          { cells: ["Security asked", "Collateral and documents", "Often lent on personal knowledge, without collateral"] },
          { cells: ["Recovery", "Must follow rules", "May use unfair means"] },
        ],
      },
      practiceSet: [
        { prompt: "Is a cooperative society formal or informal?", answer: "Formal" },
        { prompt: "Is a landlord who lends to his workers a formal source?", answer: "No, he is an informal lender" },
        { prompt: "Which of these is not formal: bank, cooperative, employer?", answer: "Employer" },
      ],
      selfCheckExample: {
        "prompt": "Rahim has three loans: one from his employer, one from a weavers cooperative and one from his cousin. Sort them into formal and informal.",
        "steps": [
          "A cooperative is a formal source.",
          "An employer is an informal source.",
          "A relative is an informal source."
        ],
        "answer": "Formal: the cooperative loan. Informal: the loans from the employer and the cousin"
      },
      pyqExampleId: "5082ebb3-7daa-445d-b4f0-75191defb80d",
      traps: [
        {
          title: "One-sided differences",
          body: "\"Formal loans are cheap\" scores only if you also say what informal loans are. Keep each point as a pair.",
        },
        {
          title: "Choosing Reserve Bank of India as a lender to a farmer",
          body: "The Reserve Bank of India **supervises** banks. A farmer borrows from a bank or cooperative, not from the RBI.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxmc-rbi",
      name: "The role of the Reserve Bank of India",
      intuition:
        "The RBI is the bank that watches the banks, and it is the only one that issues currency notes.",
      definition:
        "- Issues **currency notes** on behalf of the central government.\n" +
        "- **Supervises** the formal sources of credit.\n" +
        "- Checks that banks keep the **minimum cash balance** out of deposits.\n" +
        "- Sees that loans reach not only profit-making businesses and traders but also **small cultivators, small scale industries and small borrowers**.\n" +
        "- Banks must **report** to it how much they lend, to whom and at what interest rate.",
      authoredExample: {
        prompt: "Why is it necessary for someone to supervise how banks lend? Give a three-mark answer.",
        steps: [
          "Depositors must be able to get their money back, so banks must keep a minimum cash balance.",
          "Without a check, banks might lend mainly to rich businesses; supervision pushes credit to small borrowers too.",
          "Regular reports on amounts, borrowers and rates let the RBI see whether banks follow these aims.",
        ],
        answer: "To protect depositors and to see that credit reaches small borrowers on fair terms",
      },
      selfCheckExample: {
        prompt: "How is the RBI different from an ordinary bank where your family has an account?",
        steps: [
          "The RBI issues currency notes; an ordinary bank cannot.",
          "The RBI supervises the lending of other banks.",
          "An ordinary bank takes deposits from the public and gives loans to it.",
        ],
        answer: "The RBI is the central supervising bank and note issuer; a commercial bank serves the public directly",
      },
      practiceSet: [
        { prompt: "Who must banks report their lending to?", answer: "The Reserve Bank of India" },
        { prompt: "Name two groups of small borrowers the RBI wants banks to lend to.", answer: "Small cultivators and small scale industries" },
        { prompt: "Which balance does the RBI check banks maintain?", answer: "The minimum cash balance out of deposits" },
      ],
      pyqExampleId: "d07b42bc-23cc-4eaf-b522-367bef3667e1",
      traps: [
        {
          title: "Saying the RBI lends to the public",
          body: "Its role in this chapter is issuing notes and supervising lenders, not giving personal loans.",
        },
        {
          title: "Leaving out \"on behalf of the central government\"",
          body: "For currency, those words are the point markers look for.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxmc-who-gets",
      name: "Who gets which credit",
      intuition:
        "The richer the household, the larger the share of its borrowing that comes cheaply from banks and cooperatives.",
      definition:
        "- In towns, **84 per cent** of the loans of **poor** households come from **informal** sources.\n" +
        "- For **rich** urban households, only **17 per cent** are informal and **83 per cent** are formal. A similar pattern is seen in villages.\n" +
        "- In rural India in 2019, **commercial banks** gave **51 per cent** of credit, **moneylenders 23**, cooperative banks and societies **10**, relatives and friends **7**, other formal agencies **5**, other informal agencies **3** and landlords **1**.\n" +
        "- Why formal loans are hard to get: **no collateral**, **long process and documents**, and **lack of awareness**. Banks are also not everywhere.",
      table: {
        columns: ["Group", "Where they mostly borrow", "Reason"],
        rows: [
          { cells: ["Poor urban households", "Informal lenders", "Little collateral and few documents"] },
          { cells: ["Households with few assets", "Largely informal lenders", "Not much to pledge"] },
          { cells: ["Rich households", "Formal lenders", "Assets and papers to show"] },
          {
            cells: ["Rural borrower refused by a bank", "Moneylender or trader", "No collateral, hard process, little awareness"],
            noteAmber: "Board 2024 to 2025 set MCQs and assertion and reason on why the poor use informal credit. Note that a high cost of bank loans is NOT a reason.",
            pyqExampleId: "92c29333-45de-4b8d-a417-ee9519e8a4de",
          },
        ],
      },
      practiceSet: [
        { prompt: "What share of loans of rich urban households is from informal sources?", answer: "17 per cent" },
        { prompt: "Which is the largest informal source of rural credit in 2019?", answer: "Moneylenders, at 23 per cent" },
        { prompt: "Fill in: most credit needs of which households are met from informal sources?", answer: "Poor households" },
      ],
      selfCheckExample: {
        prompt: "Rank these by share of rural credit in 2019: relatives and friends, moneylenders, cooperative banks and societies.",
        steps: ["Moneylenders: 23 per cent.", "Cooperative banks and societies: 10 per cent.", "Relatives and friends: 7 per cent."],
        answer: "Moneylenders, then cooperatives, then relatives and friends",
      },
      pyqExampleId: "92c29333-45de-4b8d-a417-ee9519e8a4de",
      traps: [
        {
          title: "Counting cheaper bank loans as the reason farmers avoid banks",
          body: "Bank loans are **cheaper**. What keeps people away is collateral, paperwork and lack of awareness.",
        },
        {
          title: "Mixing poor and rich figures",
          body: "84 per cent informal is for **poor** households; 17 per cent informal is for **rich** households.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxmc-expand-formal",
      name: "Why formal credit must grow and be shared fairly",
      intuition:
        "Costly loans eat up earnings. So the cheap lenders need to lend more, and more of it must reach the poor.",
      definition:
        "- Informal loans cost **more**, so a larger part of earnings goes into repayment and less is left.\n" +
        "- The amount to repay can grow **bigger than the income**, leading to a **debt trap**.\n" +
        "- People may not **start an enterprise** because borrowing is too costly.\n" +
        "- So **banks and cooperatives must lend more**, especially in rural areas.\n" +
        "- Formal credit must also be **shared more equally**, so that the poor get a larger part.\n" +
        "- The book also notes that the formal sector still meets only about **half** of rural credit needs.",
      authoredExample: {
        prompt: "Suggest how formal credit can be made to reach more of the rural poor. Answer in three points.",
        steps: [
          "Open more bank branches and cooperative societies in villages.",
          "Make paperwork simple and lend through Self-Help Groups to those without collateral.",
          "Keep the RBI's check that banks lend to small cultivators and small borrowers, not only to large businesses.",
        ],
        answer: "More rural branches and cooperatives, easier terms through groups, and supervision that favours small borrowers",
      },
      selfCheckExample: {
        prompt: "Should the loans of moneylenders be supervised? Why would this be hard?",
        steps: [
          "Supervision would help to stop very high interest and harsh recovery.",
          "But moneylenders are many, scattered over villages, and keep no proper records.",
        ],
        answer: "Yes in principle, but it is hard because the lenders are scattered and keep no records",
      },
      practiceSet: [
        { prompt: "What happens to the income of a borrower who pays high interest?", answer: "Less of it is left for him or her" },
        { prompt: "What should banks and cooperatives do in rural areas?", answer: "Lend more, so that dependence on informal sources falls" },
      ],
      pyqExampleId: "33beb466-e107-40bc-bed5-dbccb4bbb87c",
      traps: [
        {
          title: "Only asking for more loans",
          body: "The book asks for two things: **more** formal credit **and** a fairer share for the poor. Write both.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxmc-cheap-credit",
      name: "Cheap credit and the country's development",
      intuition:
        "When borrowing costs little, more people invest, produce and hire, and the whole economy moves.",
      definition:
        "- Cheap credit leaves borrowers with **more income** after repayment.\n" +
        "- Many more people can borrow to **grow crops**, **do business**, set up **small scale industries** or **trade in goods**.\n" +
        "- This raises production, jobs and incomes.\n" +
        "- The book's line: **cheap and affordable credit is crucial for the country's development**.",
      authoredExample: {
        "prompt": "A farmer needs 50,000 rupees for a year and expects 70,000 rupees from the crop. Compare a bank loan at 10 per cent a year with a moneylender's loan at 4 per cent a month (simple interest).",
        "steps": [
          "Bank: interest is 5,000 rupees, so he repays 55,000 rupees and keeps 15,000 rupees.",
          "Moneylender: interest is 2,000 rupees a month, or 24,000 rupees in a year, so he owes 74,000 rupees.",
          "The crop brings 70,000 rupees, so he is still 4,000 rupees short.",
          "With the cheap loan he has money to invest again; with the costly one he has a debt."
        ],
        "answer": "Cheap credit leaves 15,000 rupees to spend and invest; costly credit leaves a debt of 4,000 rupees"
      },
      selfCheckExample: {
        prompt: "Name one risk of credit that is costly, to set against the gains of cheap credit.",
        steps: [
          "High interest takes a big share of earnings.",
          "If earnings fall short, the debt grows.",
        ],
        answer: "A debt trap",
      },
      practiceSet: [
        { prompt: "Name two things people can do with cheap credit.", answer: "Any two: grow crops, run a business, set up a small industry, trade in goods" },
        { prompt: "Complete the book's line: cheap and affordable credit is crucial for ___.", answer: "The country's development" },
      ],
      pyqExampleId: "c9427817-fd47-4cc5-a991-c2376c74349e",
      traps: [
        {
          title: "Calling all credit good for development",
          body: "It is **cheap and affordable** credit that helps. Costly credit can hold a borrower back. Say both when asked to analyse.",
        },
      ],
    },
  ],
};
