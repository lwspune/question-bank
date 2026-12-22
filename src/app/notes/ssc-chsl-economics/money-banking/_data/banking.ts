import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_XMB_BANKING_NOTE: SubtopicNote = {
  subtopicName: "Banking, RBI and Financial Institutions",
  title: "Banking, RBI and Financial Institutions",
  oneLineDefinition:
    "How the RBI controls money and credit, the bodies it set up with their years, the stock exchanges and insurance laws, and the schemes that bring banking to the poor.",
  whyItMatters:
    "Fifteen questions in the bank, ten of them from the 2025 shifts. Three ask about the RBI's tools and the notes it issues, five about a body the RBI set up, its reports or its Governor, three about markets, insurance and the reforms after 1991, and four about microfinance and Jan Dhan. Six of the fifteen are marked hard, and every one of those six asks for a year, an amount or a count, so the years in the tables are worth learning exactly.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "chslxmbbk-tools",
      name: "The RBI's tools of monetary policy",
      intuition:
        "The RBI makes money cheap or dear. When prices rise too fast it makes borrowing costlier and pulls money out of the system; when growth is slow it does the opposite. Each tool is one lever, and SSC asks which lever does what.",
      definition:
        "The **Reserve Bank of India** began work on **1 April 1935** under the RBI Act, 1934, and was **nationalised in 1949**. It is India's central bank: it issues notes, banks for the government and the banks, and runs **monetary policy**.\n\n" +
        "The rate and ratio tools:\n" +
        "- **Repo rate**: the rate at which the RBI **lends** to banks for short periods against government securities.\n" +
        "- **Reverse repo rate**: the rate at which the RBI **borrows** from banks, soaking up their spare money.\n" +
        "- **Bank rate**: the RBI's standard rate for lending to banks over longer periods.\n" +
        "- **CRR** (cash reserve ratio): the share of deposits a bank must keep as **cash with the RBI**.\n" +
        "- **SLR** (statutory liquidity ratio): the share of deposits a bank must keep **itself**, in cash, gold or approved government securities.\n" +
        "- **Open market operations**: the RBI **buys or sells government securities** in the market. Buying adds money; selling absorbs it.\n\n" +
        "Some history SSC asks: repo auctions began in **December 1992**, repos at a **fixed rate** came in **November 1997**, and the **Liquidity Adjustment Facility** (daily repo and reverse repo) in **2000**. A six-member **Monetary Policy Committee** has set the repo rate since **2016**, aiming at 4 per cent consumer inflation.\n\n" +
        "**Notes and coins**: the RBI issues every note except the **₹1 note**, which the Government of India issues; the government also mints the coins. **High powered money** is the currency held by the public plus the banks' reserves (cash in their vaults and deposits with the RBI). On **8 November 2016** the old **₹500 and ₹1,000** notes were demonetised; a new ₹2,000 note came that month and a ₹200 note in August 2017.",
      table: {
        columns: ["Tool", "What it is", "To cool inflation"],
        rows: [
          { cells: ["Repo rate", "RBI lends to banks for short periods", "Raise it"] },
          { cells: ["Reverse repo rate", "RBI borrows from banks", "Raise it"] },
          { cells: ["Bank rate", "RBI lends to banks for longer periods", "Raise it"] },
          { cells: ["CRR", "Cash a bank keeps with the RBI", "Raise it"] },
          { cells: ["SLR", "Liquid assets a bank keeps itself", "Raise it"] },
          { cells: ["Open market operations", "RBI buys or sells government securities", "Sell securities"], pyqExampleId: "f7fdbe2b-8b91-406a-8917-78b417218454" },
        ],
      },
      pyqExampleId: "2c3801c0-9790-4501-81fd-cb15470ad2c0",
      selfCheckExample: {
        prompt: "Prices are rising fast and the RBI wants banks to lend less. Name two levers it can pull and say which way it moves each.",
        steps: [
          "Making borrowing from the RBI costlier slows lending, so the RBI can raise the repo rate.",
          "Locking up more of each bank's deposits leaves less to lend, so it can raise the CRR (or sell government securities to soak up money).",
        ],
        answer: "Raise the repo rate and raise the CRR (selling securities also works)",
      },
      practiceSet: [
        { prompt: "At which rate does the RBI lend to banks for short periods against government securities?", answer: "The repo rate" },
        { prompt: "Which reserve ratio does a bank hold as cash with the RBI itself?", answer: "The cash reserve ratio (CRR)" },
        { prompt: "To absorb spare money from the market, does the RBI buy or sell government securities?", answer: "It sells them" },
        { prompt: "In which year did the RBI start the Liquidity Adjustment Facility?", answer: "2000" },
        { prompt: "Which Indian note is issued by the Government of India and not by the RBI?", answer: "The ₹1 note" },
        { prompt: "In which month and year was the ₹200 note introduced?", answer: "August 2017" },
      ],
      traps: [
        {
          title: "Repo lends, reverse repo borrows",
          body: "Under the **repo** the RBI gives money to banks. Under the **reverse repo** it takes money from them. A rise in either makes money tighter.",
        },
        {
          title: "CRR sits with the RBI, SLR with the bank",
          body: "The CRR is cash a bank deposits **with the RBI**. The SLR is cash, gold or government securities a bank keeps **in its own hands**.",
        },
        {
          title: "Fixed rate repos are older than the LAF",
          body: "Repos at a fixed rate began in **1997**. The Liquidity Adjustment Facility, which runs repo and reverse repo every day, came later, in **2000**.",
        },
        {
          title: "The ₹2,000 note was not demonetised in 2016",
          body: "In November 2016 the old **₹500 and ₹1,000** notes lost legal tender. The ₹2,000 note was brought in that same month to replace them.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslxmbbk-rbibodies",
      name: "The RBI's own bodies, reports and Governors",
      intuition:
        "The RBI does not do every job itself. It set up companies and boards for printing notes, settling trades and protecting customers. SSC asks the year each one began, so learn them as a short timeline.",
      definition:
        "Bodies the RBI set up:\n" +
        "- **Bharatiya Reserve Bank Note Mudran** (BRBNMPL), a wholly owned subsidiary of the RBI, set up on **3 February 1995**. It prints bank notes at **Mysuru** (Karnataka) and **Salboni** (West Bengal).\n" +
        "- **Clearing Corporation of India** (CCIL), incorporated on **30 April 2001** and working from 2002. It clears and settles deals in government securities, foreign exchange and the money market.\n" +
        "- **Banking Codes and Standards Board of India** (BCSBI), set up on **18 February 2006**. It wrote codes of fair practice for banks towards their customers.\n" +
        "- **DICGC** (Deposit Insurance and Credit Guarantee Corporation), formed in **1978**. Since 2020 it insures a depositor's money up to **₹5 lakh** in each bank.\n\n" +
        "**RBI reports**: the **Financial Stability Report** (twice a year), the **Handbook of Statistics on the Indian Economy** (every year), the **Annual Report**, the **Report on Trend and Progress of Banking in India** and the **Monetary Policy Report**. The **Economic Survey** is not the RBI's: the Ministry of Finance brings it out just before the Budget.\n\n" +
        "**Governors**: Osborne Smith was the first (1935) and **C.D. Deshmukh** the first Indian (1943). Raghuram Rajan served from 2013 to 2016, Urjit Patel from 2016 to 2018 and **Shaktikanta Das** from 2018 to 2024. **Sanjay Malhotra** took charge as the **26th Governor on 11 December 2024**.",
      table: {
        columns: ["Body", "Set up", "What it does"],
        rows: [
          { cells: ["DICGC", "1978", "Insures bank deposits up to ₹5 lakh"] },
          { cells: ["Bharatiya Reserve Bank Note Mudran", "3 February 1995", "Prints notes at Mysuru and Salboni"] },
          { cells: ["Clearing Corporation of India", "30 April 2001", "Settles trades in securities, forex and money market"], pyqExampleId: "7a1088c4-1938-4bcc-a8f2-5a919f9bbaa2" },
          { cells: ["Banking Codes and Standards Board", "18 February 2006", "Codes of fair practice for banks"], pyqExampleId: "7b515eb3-0400-4a4b-abc5-085b51e5c497" },
        ],
      },
      pyqExampleId: "c279ccea-b846-410c-bd4c-852dee8ae376",
      selfCheckExample: {
        prompt: "Put these three RBI bodies in the order they were set up: the Banking Codes and Standards Board, the Clearing Corporation of India, Bharatiya Reserve Bank Note Mudran.",
        steps: [
          "The note printing company came first, in 1995.",
          "The Clearing Corporation followed in 2001 and the Banking Codes and Standards Board in 2006.",
        ],
        answer: "Note Mudran (1995), Clearing Corporation (2001), Banking Codes and Standards Board (2006)",
      },
      practiceSet: [
        { prompt: "At which two places does Bharatiya Reserve Bank Note Mudran print notes?", answer: "Mysuru and Salboni" },
        { prompt: "Who was the first Indian Governor of the RBI?", answer: "C.D. Deshmukh" },
        { prompt: "Which ministry brings out the Economic Survey?", answer: "The Ministry of Finance" },
        { prompt: "Up to what amount does the DICGC insure a depositor's money in one bank?", answer: "₹5 lakh" },
        { prompt: "How often does the RBI publish its Financial Stability Report?", answer: "Twice a year" },
      ],
      traps: [
        {
          title: "The Clearing Corporation was set up in 2001",
          body: "CCIL was incorporated in **2001** and began settling trades in 2002. A question about when it was established wants 2001.",
        },
        {
          title: "The Economic Survey is not an RBI report",
          body: "The Financial Stability Report and the Handbook of Statistics are the RBI's. The **Economic Survey** comes from the **Ministry of Finance**.",
        },
        {
          title: "Das came before Malhotra",
          body: "Shaktikanta Das was Governor from December 2018. The Governor who took over in **December 2024** is **Sanjay Malhotra**; Rajan and Patel served earlier still.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslxmbbk-markets",
      name: "Stock exchanges, insurance and the reforms of 1991",
      intuition:
        "Banks are only one part of the money system. Shares trade on stock exchanges, insurance has its own laws, and after 1991 the whole sector was opened up. Each item comes with a year SSC likes to ask.",
      definition:
        "Markets:\n" +
        "- The **Bombay Stock Exchange** (BSE), from **1875**, is Asia's oldest; its index is the **Sensex** of 30 shares.\n" +
        "- The **National Stock Exchange** (NSE) was incorporated in **1992** and **began trading in 1994**, screen-based from the start; its index is the **Nifty 50**.\n" +
        "- **SEBI**, the market regulator, was set up in **1988** and got legal powers under the SEBI Act, **1992**.\n\n" +
        "Insurance:\n" +
        "- Life insurance was nationalised by the **LIC Act, 1956**.\n" +
        "- General insurance was nationalised by the **General Insurance Business (Nationalisation) Act, 1972**. Its **2021 amendment** dropped the rule that the government must hold at least 51 per cent of the public sector insurers.\n" +
        "- The insurance regulator was set up under the IRDA Act, **1999**.\n\n" +
        "Reforms after 1991: the **Narasimham Committee** (1991) reviewed the financial system. In the reforms that followed, banks could raise money from the market, the limit on **foreign investment in banks** was raised to around **74 per cent**, and foreign institutional investors could invest in Indian markets.",
      table: {
        columns: ["Body or law", "Year", "Remember"],
        rows: [
          { cells: ["Bombay Stock Exchange", "1875", "Asia's oldest; the Sensex"] },
          { cells: ["LIC Act", "1956", "Nationalised life insurance"] },
          { cells: ["General Insurance Business (Nationalisation) Act", "1972", "Amended in 2021"], pyqExampleId: "d121c75c-8335-46fa-8cb1-9912d3156a83" },
          { cells: ["SEBI Act", "1992", "Legal powers for the market regulator"] },
          { cells: ["National Stock Exchange", "1994", "Began trading; the Nifty 50"], pyqExampleId: "4082cd90-37b6-4554-b4a7-a0d8ee3680cb" },
          { cells: ["IRDA Act", "1999", "Set up the insurance regulator"] },
        ],
      },
      pyqExampleId: "803e3a9a-0479-4cb6-905a-532fa6f670bf",
      selfCheckExample: {
        prompt: "Which came first: SEBI getting its legal powers, or the NSE starting to trade?",
        steps: ["SEBI got its powers under the SEBI Act of 1992.", "The NSE started trading in 1994, two years later."],
        answer: "SEBI's legal powers (1992)",
      },
      practiceSet: [
        { prompt: "What is the main index of the National Stock Exchange called?", answer: "The Nifty 50" },
        { prompt: "Which Act nationalised life insurance in India?", answer: "The LIC Act, 1956" },
        { prompt: "In which year was the Bombay Stock Exchange founded?", answer: "1875" },
        { prompt: "Which committee of 1991 reviewed India's financial system?", answer: "The Narasimham Committee" },
        { prompt: "Under which Act of 1999 was India's insurance regulator set up?", answer: "The IRDA Act" },
      ],
      traps: [
        {
          title: "The NSE was formed in 1992 but traded from 1994",
          body: "A question on when the NSE **began operations** wants **1994**. The year 1992 is only its incorporation.",
        },
        {
          title: "Two insurance laws, two years",
          body: "Life insurance was nationalised by the **LIC Act of 1956**; general insurance by the **Act of 1972**. There is no separate Life Insurance Nationalisation Act of the 1970s.",
        },
        {
          title: "The Sensex is the BSE's, the Nifty is the NSE's",
          body: "The **Sensex** tracks 30 shares on the Bombay Stock Exchange. The **Nifty 50** tracks 50 shares on the National Stock Exchange.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslxmbbk-inclusion",
      name: "Microfinance and financial inclusion",
      intuition:
        "Many poor families had no bank account and could not get a loan without something to pledge. Microfinance gives small loans without security, often to women in groups; inclusion schemes open accounts and offer small business loans.",
      definition:
        "Microfinance:\n" +
        "- **Muhammad Yunus** of Bangladesh founded the **Grameen Bank** (1983), which lent small sums without security, mostly to women. He and the bank shared the **Nobel Peace Prize in 2006**, and he is called the father of modern microfinance.\n" +
        "- **NABARD**, the apex bank for rural credit, was set up on **12 July 1982**. In **1992** it started the **SHG-Bank Linkage Programme**, which ties self-help groups to banks.\n" +
        "- In **2000-01** NABARD set up the **Micro Finance Development Fund** with **₹100 crore**, later renamed the Micro Finance Development and Equity Fund.\n\n" +
        "Inclusion schemes:\n" +
        "- **Pradhan Mantri Jan Dhan Yojana** (PMJDY), launched on **28 August 2014**, opens zero-balance accounts with a RuPay card. It is run by the Department of Financial Services of the **Ministry of Finance**, and it completed ten years in August 2024.\n" +
        "- **PM Mudra Yojana** (April 2015) gives small business loans: **Shishu** up to ₹50,000, **Kishore** up to ₹5 lakh, **Tarun** up to ₹10 lakh.\n" +
        "- **Stand-Up India** (2016) gives loans from ₹10 lakh to ₹1 crore to SC, ST and women entrepreneurs.\n\n" +
        "A report by TransUnion CIBIL, NITI Aayog's Women Entrepreneurship Platform and MicroSave Consulting found **27 million** women in India checking their own credit in December 2024, up 42 per cent in a year.",
      table: {
        columns: ["Name", "Year", "Remember"],
        rows: [
          { cells: ["NABARD", "1982", "Apex bank for rural credit"] },
          { cells: ["Grameen Bank", "1983", "Muhammad Yunus, Bangladesh"], pyqExampleId: "e833d3b6-7182-4795-a136-3329cb2ae616" },
          { cells: ["SHG-Bank Linkage Programme", "1992", "Run by NABARD"] },
          { cells: ["Micro Finance Development Fund", "2000-01", "₹100 crore in NABARD"], pyqExampleId: "37db7a5e-4a31-4256-a069-97c0df8e6018" },
          { cells: ["Jan Dhan Yojana", "2014", "Ministry of Finance"] },
          { cells: ["PM Mudra Yojana", "2015", "Shishu, Kishore, Tarun loans"] },
          { cells: ["Stand-Up India", "2016", "₹10 lakh to ₹1 crore for SC, ST and women"] },
        ],
      },
      pyqExampleId: "3da60fa4-a808-4a0c-bf0b-abca452d15a6",
      selfCheckExample: {
        prompt: "A woman wants a business loan of ₹3 lakh under PM Mudra Yojana. Which category does her loan fall in?",
        steps: [
          "Shishu covers loans up to ₹50,000, so ₹3 lakh is too large for it.",
          "Kishore covers loans above ₹50,000 and up to ₹5 lakh, and ₹3 lakh falls in that band.",
        ],
        answer: "Kishore",
      },
      practiceSet: [
        { prompt: "In which country did Muhammad Yunus found the Grameen Bank?", answer: "Bangladesh" },
        { prompt: "In which year did Muhammad Yunus and the Grameen Bank share the Nobel Peace Prize?", answer: "2006" },
        { prompt: "Which bank started the SHG-Bank Linkage Programme in 1992?", answer: "NABARD" },
        { prompt: "On which date was the Pradhan Mantri Jan Dhan Yojana launched?", answer: "28 August 2014" },
        { prompt: "Up to what amount does a Shishu loan under PM Mudra Yojana go?", answer: "₹50,000" },
      ],
      traps: [
        {
          title: "Rangarajan and Reddy ran the RBI, not microfinance",
          body: "C. Rangarajan and Y.V. Reddy were RBI Governors. The founder of modern microfinance is **Muhammad Yunus**.",
        },
        {
          title: "27 million is the count, 42 is the growth",
          body: "In December 2024 about **27 million** women were checking their credit. The figure 42 is the **percentage rise** over a year, not a number of women.",
        },
        {
          title: "Jan Dhan belongs to the Finance Ministry",
          body: "PMJDY is a banking scheme, so it is run by the **Ministry of Finance** (Department of Financial Services), not by the Rural Development or Agriculture ministry.",
        },
      ],
    },
  ],
};
