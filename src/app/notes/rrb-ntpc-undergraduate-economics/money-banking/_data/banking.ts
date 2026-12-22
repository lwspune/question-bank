import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_XMB_BANKING_NOTE: SubtopicNote = {
  subtopicName: "Banking, RBI and Financial Institutions",
  title: "Banking, RBI and Financial Institutions",
  oneLineDefinition:
    "What the Reserve Bank does with money and rates, the 2016 note ban, NABARD and its rural funds, and which bodies run the stock and commodity exchanges.",
  whyItMatters:
    "Eight questions in the bank, two from the shifts of May 2026 and six from June. Half of them are about NABARD, and the only two HARD rows in the chapter ask the starting size of its rural infrastructure fund. Each question names a tool or a task and asks which body owns it, so learn every fact as a pair: the body and what it does.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rruxmbba-tools",
      name: "The RBI and its monetary tools",
      intuition:
        "Think of the money in the economy as water in a tank, and the RBI as the person at the tap. When prices rise too fast it closes the tap a little; when business is slow it opens it. Every tool below is one way of turning that tap.",
      definition:
        "The **Reserve Bank of India** is the central bank. It runs **monetary policy**: it controls how much money and credit flow through the banks.\n\n" +
        "The rate tools:\n" +
        "- **Repo rate**: the rate at which the RBI lends short-term money to banks against government securities. It is the RBI's **main tool** for liquidity.\n" +
        "- **Reverse repo rate**: the rate the RBI pays when banks park spare money with it.\n" +
        "- **Bank rate**: the rate on the RBI's longer loans to banks, given without a repurchase deal.\n\n" +
        "The reserve and market tools:\n" +
        "- **CRR** (Cash Reserve Ratio): the share of deposits a bank must keep as cash **with the RBI**.\n" +
        "- **SLR** (Statutory Liquidity Ratio): the share of deposits a bank must keep **itself** in cash, gold or approved securities.\n" +
        "- **Open Market Operations**: the RBI **buys** government securities to put money in, and **sells** them to take money out.\n\n" +
        "Since 2016 a six-member **Monetary Policy Committee** sets the repo rate, with a CPI inflation target of 4 per cent (2 points either way).\n\n" +
        "**Speed move:** taxes, subsidies, public spending and tariffs belong to the government, not the RBI. Strike those options first.",
      table: {
        columns: ["Tool", "Who uses it", "To cut money supply", "To raise money supply"],
        rows: [
          { cells: ["Repo rate", "RBI", "Raise the rate", "Cut the rate"], pyqExampleId: "f2891286-5a1c-4eba-a1c6-b1bb90baf3b1" },
          { cells: ["Open Market Operations", "RBI", "Sell government securities", "Buy government securities"], pyqExampleId: "00b8e710-ff4e-42ca-aa76-f4e7528e24d2" },
          { cells: ["CRR", "RBI", "Raise the ratio", "Lower the ratio"] },
          { cells: ["SLR", "RBI", "Raise the ratio", "Lower the ratio"] },
          { cells: ["Taxes and spending", "Government", "Raise taxes, spend less", "Cut taxes, spend more"] },
        ],
      },
      pyqExampleId: "f2891286-5a1c-4eba-a1c6-b1bb90baf3b1",
      selfCheckExample: {
        prompt: "Prices are rising fast and the RBI wants less money in the banks. Should it buy or sell government securities in the open market?",
        steps: [
          "When the RBI sells a security, a bank pays for it, so money leaves the bank and goes to the RBI.",
          "Less money with the banks means less lending, which slows prices.",
        ],
        answer: "It should sell government securities.",
      },
      practiceSet: [
        { prompt: "What is the share of deposits a bank must keep as cash with the RBI called?", answer: "The Cash Reserve Ratio (CRR)" },
        { prompt: "Which committee sets the repo rate in India?", answer: "The Monetary Policy Committee of the RBI" },
        { prompt: "When the RBI buys government securities from banks, does the money supply rise or fall?", answer: "It rises" },
        { prompt: "What is the rate the RBI pays banks for money they park with it called?", answer: "The reverse repo rate" },
      ],
      traps: [
        {
          title: "Fiscal tools are not RBI tools",
          body: "Subsidies, tax changes, public spending and tariffs are decided by the **government**. The RBI's tools are rates, reserve ratios and Open Market Operations.",
        },
        {
          title: "Selling securities takes money out",
          body: "It feels as if selling should release money, but when the RBI **sells** a security, banks pay cash to the RBI, so money **leaves** the system. Buying puts money in.",
        },
        {
          title: "CRR is kept with the RBI, SLR with the bank",
          body: "**CRR** is cash held **with the RBI**. **SLR** is cash, gold or approved securities held **by the bank itself**. A statement that swaps the two is false.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruxmbba-currency",
      name: "The RBI, currency and the 2016 note ban",
      intuition:
        "The RBI prints almost every note in your wallet, and in November 2016 the government used that power to pull two big notes out at once. The idea was simple: money hidden as cash would have to come into banks or lose its value.",
      definition:
        "The RBI at a glance:\n" +
        "- Set up on **1 April 1935** under the RBI Act, 1934, and **nationalised in 1949**.\n" +
        "- Head office in **Mumbai** (it began in Kolkata and moved in 1937).\n" +
        "- Issues **all currency notes except the ₹1 note**. The ₹1 note and all **coins** are issued by the **Government of India** (Ministry of Finance).\n\n" +
        "**Demonetisation, 2016:** on **8 November 2016** the ₹500 and ₹1000 notes stopped being legal tender. Its aims:\n" +
        "- curb **black money** and corruption,\n" +
        "- remove **counterfeit notes** and cut **terror financing**,\n" +
        "- push **digital payments** and a less-cash economy.\n\n" +
        "A new ₹2000 note was issued at the same time. India had demonetised high-value notes twice before, in **1946** and **1978**.",
      table: {
        columns: ["Fact", "Answer"],
        rows: [
          { cells: ["RBI set up", "1 April 1935"] },
          { cells: ["RBI nationalised", "1949"] },
          { cells: ["Issuer of the ₹1 note and coins", "Government of India"] },
          { cells: ["Notes withdrawn in November 2016", "₹500 and ₹1000"] },
          { cells: ["Not an aim of demonetisation", "More use of cash"], pyqExampleId: "084c34ac-ca0e-4968-afcf-288d1d16925f" },
        ],
      },
      pyqExampleId: "084c34ac-ca0e-4968-afcf-288d1d16925f",
      selfCheckExample: {
        prompt: "Who issues the ₹1 note in India, and who issues the ₹100 note?",
        steps: [
          "The RBI issues every note except one.",
          "That one exception, the ₹1 note, comes from the Government of India, along with all coins.",
        ],
        answer: "The ₹1 note: the Government of India. The ₹100 note: the RBI.",
      },
      practiceSet: [
        { prompt: "On what date was the 2016 demonetisation announced?", answer: "8 November 2016" },
        { prompt: "In which year was the Reserve Bank of India nationalised?", answer: "1949" },
        { prompt: "Where is the head office of the RBI?", answer: "Mumbai" },
        { prompt: "Name the two earlier years in which India demonetised high-value notes.", answer: "1946 and 1978" },
      ],
      traps: [
        {
          title: "The RBI does not issue the ₹1 note",
          body: "The RBI issues every note **except the ₹1 note**. The ₹1 note and all coins come from the **Government of India**.",
        },
        {
          title: "The ₹2000 note was born in 2016",
          body: "In November 2016 the ₹500 and ₹1000 notes were withdrawn. The ₹2000 note was **introduced** then, not withdrawn.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruxmbba-nabard",
      name: "NABARD and rural credit",
      intuition:
        "A farmer rarely borrows from NABARD directly. NABARD stands behind the banks and state governments that lend in villages, giving them money and rules, the way a wholesaler supplies the shops.",
      definition:
        "**NABARD** (National Bank for Agriculture and Rural Development):\n" +
        "- Set up on **12 July 1982** under the NABARD Act, 1981, on the advice of the **CRAFICARD** committee (chaired by B. Sivaraman).\n" +
        "- It took over the RBI's agricultural credit work and is the **apex bank** that provides and regulates credit for agriculture and rural development. Head office: **Mumbai**.\n" +
        "- It runs the **SHG-Bank Linkage Programme** (1992), which links self-help groups to banks.\n" +
        "- It conducts the **NABARD All India Rural Financial Inclusion Survey (NAFIS)**, with rounds for 2016-17 and 2021-22.\n\n" +
        "**RIDF** (Rural Infrastructure Development Fund): announced in the **1995-96** Union Budget and set up in NABARD with a first corpus of **₹2,000 crore**. Banks that lend less than their target to farm priority sectors put the shortfall into it, and NABARD lends it to state governments for village roads, irrigation and bridges.\n\n" +
        "Two other development banks that appear as decoys: **SIDBI** (1990, Lucknow) for small industries, and **EXIM Bank** (1982, Mumbai) for foreign trade.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Apex body for farm and rural credit", "NABARD"], pyqExampleId: "b9a6a06f-f269-430e-8b66-f921ff7b12b7" },
          { cells: ["Who conducts NAFIS", "NABARD"], pyqExampleId: "b66cd7b2-e00d-45de-be13-2e6028971b91" },
          { cells: ["First corpus of RIDF (1995-96)", "₹2,000 crore"], pyqExampleId: "c03e5eed-e904-47da-bfbe-5d210c2b2e8f" },
          { cells: ["Who fills RIDF", "Banks short of their farm-lending target"], pyqExampleId: "01ae0b42-5d55-46be-99ff-b4172205ad53" },
          { cells: ["Bank for small industries", "SIDBI"] },
        ],
      },
      pyqExampleId: "b9a6a06f-f269-430e-8b66-f921ff7b12b7",
      selfCheckExample: {
        prompt: "A state government borrows to build village roads from a fund that banks fill when they lend too little to farmers. Name the fund and the body that runs it.",
        steps: [
          "A fund for rural roads, irrigation and bridges, filled by banks' shortfall in farm lending, is the Rural Infrastructure Development Fund.",
          "It was set up inside NABARD in 1995-96, and NABARD lends from it to the states.",
        ],
        answer: "The Rural Infrastructure Development Fund (RIDF), run by NABARD.",
      },
      practiceSet: [
        { prompt: "In which year was NABARD set up?", answer: "1982" },
        { prompt: "What was the first corpus of the Rural Infrastructure Development Fund?", answer: "₹2,000 crore" },
        { prompt: "Which programme of 1992 links self-help groups with banks?", answer: "The SHG-Bank Linkage Programme of NABARD" },
        { prompt: "Which development bank serves small industries, from Lucknow?", answer: "SIDBI" },
      ],
      traps: [
        {
          title: "The RBI is not the farm-credit apex",
          body: "The RBI regulates all banks, but the apex body that provides and regulates **agricultural and rural** credit is **NABARD**, which took over that work from the RBI in 1982.",
        },
        {
          title: "RIDF began with ₹2,000 crore",
          body: "The first RIDF tranche of 1995-96 held **₹2,000 crore**. The fund grew with each later tranche, so a bigger figure in the options is a decoy for the start.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruxmbba-markets",
      name: "Stock exchanges and SEBI",
      intuition:
        "An exchange is a market place for shares or goods, and SEBI is its referee. A referee can send a player off, and in 2014 SEBI did exactly that to one old exchange.",
      definition:
        "**SEBI** (Securities and Exchange Board of India) regulates the securities markets. It was set up in **1988** and got statutory powers under the **SEBI Act, 1992**. Head office: **Mumbai**. In 2015 the Forward Markets Commission, the old commodity regulator, was merged into SEBI.\n\n" +
        "Exchanges to know:\n" +
        "- **BSE** (1875, Mumbai): the oldest stock exchange in Asia.\n" +
        "- **NSE** (1992, Mumbai): India's first screen-based national exchange.\n" +
        "- **MCX** and **NCDEX** (both 2003): **commodity** exchanges, for metals, energy and farm goods.\n" +
        "- **Delhi Stock Exchange**: SEBI **withdrew its recognition in 2014**, so it is no longer a stock exchange.\n\n" +
        "**Speed move:** in a \"no longer an exchange\" question, rule out the big national names (BSE, NSE, MCX, NCDEX) and look for the old regional one.",
      table: {
        columns: ["Exchange", "Year", "What it trades"],
        rows: [
          { cells: ["BSE", "1875", "Shares"] },
          { cells: ["NSE", "1992", "Shares"] },
          { cells: ["MCX", "2003", "Commodities"] },
          { cells: ["NCDEX", "2003", "Commodities, mainly farm goods"] },
          { cells: ["Delhi Stock Exchange", "Recognition withdrawn 2014", "No longer an exchange"], pyqExampleId: "d8e8dc25-883b-46f0-be11-c9573b6c120a" },
        ],
      },
      pyqExampleId: "d8e8dc25-883b-46f0-be11-c9573b6c120a",
      selfCheckExample: {
        prompt: "Which body grants and withdraws the recognition of a stock exchange in India: the RBI, SEBI or the Ministry of Finance?",
        steps: [
          "The RBI regulates banks and money, not share markets.",
          "The securities markets, and so the exchanges, are regulated by SEBI.",
        ],
        answer: "SEBI",
      },
      practiceSet: [
        { prompt: "Which is the oldest stock exchange in Asia?", answer: "The Bombay Stock Exchange (BSE), set up in 1875" },
        { prompt: "Under which Act did SEBI get statutory powers, and in which year?", answer: "The SEBI Act, 1992" },
        { prompt: "Is NCDEX a stock exchange or a commodity exchange?", answer: "A commodity exchange" },
      ],
      traps: [
        {
          title: "A commodity exchange is still an exchange",
          body: "MCX and NCDEX trade commodities, not shares, but both are recognised exchanges. The one that lost its recognition was the **Delhi Stock Exchange**, in **2014**.",
        },
      ],
    },
  ],
};
