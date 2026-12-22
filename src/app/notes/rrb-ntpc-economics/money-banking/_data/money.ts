import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_XMB_MONEY_NOTE: SubtopicNote = {
  subtopicName: "Money, the RBI and Banking",
  title: "Money, the RBI and Banking",
  oneLineDefinition:
    "What monetary policy aims at and the tools the RBI uses, how the RBI changed after 1991, the laws and institutions behind Indian banking, and the schemes that bring banking to the poor.",
  whyItMatters:
    "Eleven questions in the bank: three on the aim, the inflation target and the tools of monetary policy, two on how the RBI changed after 1991, four on banks, banking laws and development institutions, and two on self-help groups and Jan Dhan accounts.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbxmbmo-policy",
      name: "Monetary policy: its aim, its target and its tools",
      intuition:
        "Monetary policy is the RBI deciding how costly and how plentiful money should be. When prices rise too fast it makes borrowing dearer and pulls money out of the banks. When the economy is slow it does the reverse.",
      definition:
        "- **Aim**: **price stability**, while keeping growth in mind. This is written into the RBI Act, as amended in 2016.\n" +
        "- **Flexible inflation targeting**: the Government of India, in consultation with the RBI, fixes a **CPI** inflation target every five years. The target has been **4%**, with a band from **2% to 6%**, for 5 August 2016 to 31 March 2021 and again for 1 April 2021 to 31 March 2026.\n" +
        "- **Monetary Policy Committee (MPC)**: **six** members, three from the RBI and three named by the Central Government. The **RBI Governor** chairs it and has a casting vote. It sets the **repo rate**.\n" +
        "- **Quantitative tools** change the amount of money: repo rate, reverse repo rate, CRR, SLR and open market operations.\n" +
        "- **Qualitative tools** steer where credit goes: margin requirements, selective credit control and moral suasion (the RBI persuading banks).\n" +
        "- **Operation Twist** (December 2019): the RBI **bought long-term** government securities and **sold short-term** ones at the same time, in equal amounts, to bring long-term interest rates down.",
      table: {
        columns: ["Tool", "What it is", "Against inflation the RBI"],
        rows: [
          { cells: ["Repo rate", "Rate at which the RBI lends to banks for a short time against government securities", "Raises it"] },
          { cells: ["Reverse repo rate", "Rate the RBI pays banks that park spare money with it", "Raises it"] },
          { cells: ["CRR (Cash Reserve Ratio)", "Share of a bank's deposits kept as cash with the RBI, earning nothing", "Raises it"] },
          { cells: ["SLR (Statutory Liquidity Ratio)", "Share of deposits a bank keeps itself in cash, gold or government securities", "Raises it"] },
          { cells: ["Open market operations", "The RBI buying or selling government securities in the market", "Sells securities"] },
        ],
      },
      tricks: [
        {
          title: "Every tool moves the same way",
          body: "To fight inflation the RBI **raises** each rate or ratio and **sells** securities. To help a slow economy it does the opposite to all of them. Learn one direction and the other follows.",
        },
      ],
      pyqExampleId: "cbc4e2a4-e846-481e-8dbb-7dd47d28769d",
      selfCheckExample: {
        prompt: "Prices in India are rising much faster than usual. Should the RBI raise or cut the repo rate, and should it buy or sell government securities?",
        steps: [
          "Rising prices call for less money and dearer loans.",
          "A higher repo rate makes bank loans dearer.",
          "Selling securities takes money out of the banks, because buyers pay the RBI.",
        ],
        answer: "Raise the repo rate and sell government securities",
      },
      practiceSet: [
        { prompt: "What is the main aim of India's monetary policy?", answer: "Price stability, keeping growth in mind" },
        { prompt: "How many members sit on India's Monetary Policy Committee?", answer: "Six" },
        { prompt: "Who chairs India's Monetary Policy Committee?", answer: "The RBI Governor" },
        { prompt: "What is the share of a bank's deposits that must be kept as cash with the RBI called?", answer: "The Cash Reserve Ratio (CRR)" },
        { prompt: "In Operation Twist, which government securities did the RBI buy: long-term or short-term?", answer: "Long-term" },
      ],
      traps: [
        {
          title: "Price stability, not employment",
          body: "The RBI's main aim is **price stability** with growth in mind. Maximum employment is part of the US Federal Reserve's mandate, not the RBI's, and an option about employment is the usual distractor.",
        },
        {
          title: "CRR goes to the RBI, SLR stays with the bank",
          body: "Under **CRR** the cash sits with the **RBI**. Under **SLR** the bank holds the cash, gold or government securities **itself**. Swapping the two is a common slip.",
        },
        {
          title: "The government fixes the target",
          body: "The **Government of India**, after consulting the RBI, fixes the inflation target. The **MPC** then sets the repo rate to meet it. The MPC does not choose its own target.",
        },
        {
          title: "Operation Twist changes the mix, not the total",
          body: "In Operation Twist the RBI bought and sold **equal** amounts, so the total money in the market hardly changed. What changed was the gap between short-term and long-term interest rates.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbxmbmo-reform",
      name: "The RBI before and after 1991",
      intuition:
        "Before 1991 the RBI fixed interest rates by order and paid for the government's deficit almost automatically. After 1991 it stepped back: rates were left to the market, and the RBI worked through repo rates and market operations instead of direct orders.",
      definition:
        "- The RBI was set up on **1 April 1935** under the **RBI Act, 1934**, and was **nationalised on 1 January 1949**. Its head office is in **Mumbai**.\n" +
        "- **Before 1991**: interest rates were fixed by the RBI, CRR and SLR were very high, and **ad hoc Treasury Bills** let the Centre's deficit be paid for by new money automatically.\n" +
        "- **After 1991**, on the advice of the **Narasimham Committee (1991)**: interest rates were **deregulated** step by step, CRR and SLR were cut, and the RBI relied more on **indirect** tools such as open market operations.\n" +
        "- Under an agreement of **26 March 1997**, ad hoc Treasury Bills ended from **1 April 1997**. **Ways and Means Advances** took their place, as short loans for temporary gaps that must be repaid.\n" +
        "- The **Liquidity Adjustment Facility** (repo and reverse repo windows) began in **2000**.\n" +
        "- The **FRBM Act, 2003** stopped the RBI from buying the Centre's new securities directly when they are first issued, from **April 2006**, except in special cases.",
      table: {
        columns: ["Year", "Change"],
        rows: [
          { cells: ["1935", "The RBI starts work (Act passed in 1934)"] },
          { cells: ["1949", "The RBI is nationalised"] },
          { cells: ["1991", "Narasimham Committee on the financial system"] },
          { cells: ["1997", "Ad hoc Treasury Bills end, Ways and Means Advances begin"] },
          { cells: ["2000", "Liquidity Adjustment Facility begins"] },
          { cells: ["2016", "Monetary Policy Committee and inflation targeting"] },
        ],
      },
      pyqExampleId: "172174dc-1c38-46f3-bcf5-294ff57453d6",
      selfCheckExample: {
        prompt: "Before 1997 the Centre could cover a shortfall by issuing a special bill that the RBI took up at once with new money. What was this bill called, and what took its place from 1 April 1997?",
        steps: [
          "The bills that the RBI took up automatically were ad hoc Treasury Bills.",
          "The 1997 agreement ended them and allowed only short loans that must be repaid.",
        ],
        answer: "Ad hoc Treasury Bills, replaced by Ways and Means Advances",
      },
      practiceSet: [
        { prompt: "In which year did the Reserve Bank of India begin work?", answer: "1935" },
        { prompt: "In which year was the Reserve Bank of India nationalised?", answer: "1949" },
        { prompt: "Which committee of 1991 advised the reform of India's banks and financial system?", answer: "The Narasimham Committee" },
        { prompt: "Which RBI facility, begun in 2000, runs the repo and reverse repo windows?", answer: "The Liquidity Adjustment Facility" },
        { prompt: "Where is the head office of the Reserve Bank of India?", answer: "Mumbai" },
      ],
      traps: [
        {
          title: "The Act is 1934, the bank is 1935",
          body: "The **RBI Act** was passed in **1934**, but the RBI began work on **1 April 1935**. A question on when the RBI was set up wants 1935.",
        },
        {
          title: "Rates were freed, not fixed",
          body: "After 1991 interest rates were **deregulated** and left more to the market. Fixed lending rates for chosen sectors and printing money for the deficit belong to the years **before** the reforms.",
        },
        {
          title: "Ways and Means Advances are short loans",
          body: "**Ways and Means Advances** cover a temporary gap between the government's spending and its receipts and must be repaid. They are not a new way of paying for a deficit with new money.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbxmbmo-banks",
      name: "Banks, banking laws and development banks",
      intuition:
        "Banks are the pipes money flows through: they take deposits, lend them out and move payments. A small set of laws governs them, and a separate group of development banks was built to lend for industry, farming and exports.",
      definition:
        "- **Banks are monetary infrastructure**: they accept deposits, create credit and run payments, with the RBI at the top. Roads, railways and power plants are physical infrastructure.\n" +
        "- **The main laws**: the **RBI Act, 1934**, the **Banking Regulation Act, 1949** and the **SBI Act, 1955** (the Imperial Bank became the State Bank of India on 1 July 1955).\n" +
        "- **Nationalisation**: **14 banks on 19 July 1969** and **six more on 15 April 1980**.\n" +
        "- **Banking Laws (Amendment) Act, 2025**: it amended the RBI Act, the Banking Regulation Act, the SBI Act and the bank acquisition Acts. It raised the limit for a **substantial interest** in a bank from **₹5 lakh** (fixed in 1968) to **₹2 crore**, made banks report to the RBI on the **15th and the last day** of each month, and let a deposit account have **up to four nominees**.\n" +
        "- **Development finance institutions** lend for long periods to build industry and farming. SIDBI began as a subsidiary of IDBI.",
      table: {
        columns: ["Institution", "Set up", "Lends for"],
        rows: [
          { cells: ["IFCI", "1948", "Industry (India's first development finance institution)"] },
          { cells: ["ICICI", "1955", "Industry (now a private bank)"] },
          { cells: ["IDBI", "1964", "Industry, as the apex lender (now a bank)"] },
          { cells: ["EXIM Bank", "1982", "Exports and imports"] },
          { cells: ["NABARD", "1982", "Agriculture and rural development"] },
          { cells: ["SIDBI", "1990", "Small industries (MSMEs)"], pyqExampleId: "6b8855d6-516a-4d1e-b944-e07031b39bb3" },
        ],
      },
      pyqExampleId: "97268b6f-57d9-4bf0-b251-21d96028e1f0",
      selfCheckExample: {
        prompt: "Put these three in the order they were set up, oldest first: NABARD, IFCI, IDBI.",
        steps: [
          "IFCI came first, in 1948.",
          "IDBI followed in 1964.",
          "NABARD came last, in 1982.",
        ],
        answer: "IFCI, then IDBI, then NABARD",
      },
      practiceSet: [
        { prompt: "Which Act of 1949 governs India's commercial banks?", answer: "The Banking Regulation Act" },
        { prompt: "How many banks were nationalised on 19 July 1969?", answer: "Fourteen" },
        { prompt: "Which institution set up in 1982 lends for agriculture and rural development?", answer: "NABARD" },
        { prompt: "Which is India's first development finance institution?", answer: "IFCI (1948)" },
        { prompt: "Under the Banking Laws (Amendment) Act, 2025, up to how many nominees can a bank deposit account have?", answer: "Four" },
      ],
      traps: [
        {
          title: "SIDBI is 1990, IDBI is 1964",
          body: "**SIDBI** (small industries) was set up in **1990** as an offshoot of **IDBI**, which dates from **1964**. The two names look alike, so check the S.",
        },
        {
          title: "The old Acts were amended, not replaced",
          body: "The **2025** amendment changed the RBI Act of 1934, the Banking Regulation Act of 1949 and the SBI Act of 1955. When a question asks which law brought a 2025 change, the answer is the **Banking Laws (Amendment) Act, 2025**, not one of the old Acts.",
        },
        {
          title: "Banks, not roads, are monetary infrastructure",
          body: "Roads, railways and power stations carry goods and energy: that is **physical** infrastructure. The **monetary** system runs on **banks** and the RBI.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbxmbmo-inclusion",
      name: "Self-help groups, microfinance and Jan Dhan",
      intuition:
        "Financial inclusion means bringing a bank account, small loans and insurance to people the banks had left out. Self-help groups and microfinance do it from the village up; Jan Dhan and MUDRA do it from the government down.",
      definition:
        "- **Self-help group (SHG)**: usually **10 to 20** members, mostly **rural women**, who save small sums regularly and lend from the pool to members. It builds thrift and gives **micro-credit**.\n" +
        "- **SHG-Bank Linkage Programme**: begun by **NABARD in 1992**, so that banks lend to SHGs as groups.\n" +
        "- **Microfinance**: small loans to poor people without security. Bangladesh's **Grameen Bank** was founded by **Muhammad Yunus**, who shared the Nobel Peace Prize of 2006 with it.\n" +
        "- **Pradhan Mantri Jan-Dhan Yojana (PMJDY)**: launched on **28 August 2014**. A zero-balance account with a **RuPay** debit card and accident cover (₹2 lakh for accounts opened after 28 August 2018). The **overdraft** limit was raised from **₹5,000 to ₹10,000 in 2018**.\n" +
        "- **MUDRA loans** (2015) for small businesses outside farming: **Shishu** up to ₹50,000, **Kishore** up to ₹5 lakh, **Tarun** up to ₹10 lakh. A **Tarun Plus** slab up to ₹20 lakh was added in **2024**.\n" +
        "- **Regional Rural Banks** were set up in **1975** to lend in villages.",
      table: {
        columns: ["Scheme", "Began", "What it gives"],
        rows: [
          { cells: ["SHG-Bank Linkage Programme", "1992 (NABARD)", "Bank loans to self-help groups"] },
          { cells: ["Regional Rural Banks", "1975", "Bank branches and credit in villages"] },
          { cells: ["PMJDY", "28 August 2014", "Zero-balance account, RuPay card, overdraft up to ₹10,000"], pyqExampleId: "e86719ce-2851-4b74-97eb-031a5875e7c7" },
          { cells: ["MUDRA", "2015", "Shishu, Kishore and Tarun loans for small firms"] },
        ],
      },
      pyqExampleId: "16faef4b-85c8-49d8-83ea-351756880ede",
      selfCheckExample: {
        prompt: "A tailor wants a MUDRA loan of ₹3 lakh to buy two new machines. Under which MUDRA category does the loan fall?",
        steps: [
          "Shishu goes only up to ₹50,000, so ₹3 lakh is too large for it.",
          "Kishore covers loans above ₹50,000 and up to ₹5 lakh, and ₹3 lakh lies in that range.",
        ],
        answer: "Kishore",
      },
      practiceSet: [
        { prompt: "On which date was the Pradhan Mantri Jan-Dhan Yojana launched?", answer: "28 August 2014" },
        { prompt: "Which body began the SHG-Bank Linkage Programme in 1992?", answer: "NABARD" },
        { prompt: "Up to what amount does a MUDRA Shishu loan go?", answer: "₹50,000" },
        { prompt: "Who founded the Grameen Bank of Bangladesh?", answer: "Muhammad Yunus" },
        { prompt: "In which year were Regional Rural Banks set up in India?", answer: "1975" },
      ],
      traps: [
        {
          title: "An SHG is a group, not a bank",
          body: "A self-help group is a small group of members who save and lend among themselves, linked to a bank for loans. It is not a cooperative bank, an RBI office or a lender for big industry.",
        },
        {
          title: "Jan Dhan overdraft is ₹10,000",
          body: "The PMJDY overdraft began at ₹5,000 and was raised to **₹10,000 in 2018**. An option of ₹5,000 gives the old limit.",
        },
        {
          title: "Shishu, Kishore, Tarun: smallest first",
          body: "The MUDRA names grow with the child: **Shishu** (infant) is the smallest loan, **Kishore** (youth) the middle, **Tarun** (young adult) the largest.",
        },
      ],
    },
  ],
};
