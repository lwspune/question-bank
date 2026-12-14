import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_IE_BANKS_NOTE: SubtopicNote = {
  subtopicName: "Commercial Banks and Banking Reforms",
  title: "Commercial Banks and Banking Reforms",
  oneLineDefinition:
    "Bank nationalisation (राष्ट्रीयीकरण) in 1969, scheduled banks and the kinds of bank, the Narasimham reforms, payments banks, deposit insurance and priority-sector lending.",
  whyItMatters:
    "Twenty-one questions in the bank: eleven on commercial banks and their history, ten on banking reforms and newer rules.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgieba-banks",
      name: "Commercial banks and their history",
      intuition: "Learn three dates: SBI July 1955, 14 banks nationalised 19 July 1969, RRBs under the 1976 Act.",
      definition:
        "- **19 July 1969**: **14** banks with deposits of **₹50 crore or more** were nationalised, for a social purpose. The **Imperial Bank** became the **SBI** in **July 1955**; **RRBs** came under the **1976 Act**.\n" +
        "- **Scheduled banks** are those in the **Second Schedule** of the **RBI Act 1934**.\n" +
        "- **Maharashtra** leads all states in bank deposits.\n" +
        "- The State Bank of Indore merged with SBI on 26 August 2010. In 2014 there were 26 public, 21 private, 43 foreign banks and 64 RRBs; twelve public sector banks remain (March 2025).",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Banks nationalised on 19 July 1969", "14"], pyqExampleId: "50e0e4da-a065-4d09-9ca9-0ac52fb421ff" },
          { cells: ["BR Act, nationalisation, public banks 2025, branch expansion", "(a)-(iii), (b)-(i), (c)-(ii), (d)-(iv)"], pyqExampleId: "7c7a3440-f540-42ac-9263-a011e5cf25fb" },
          { cells: ["State with the largest share of bank deposits", "Maharashtra"], pyqExampleId: "1ca5a008-2e26-460f-a766-ee203ec52701" },
          { cells: ["Nationalisation, RRBs, SBI, Narasimham II matched", "July 1969, 1976 Act, July 1955, 1998"], pyqExampleId: "5c33834b-e44d-4363-944d-5e9cdada1d17" },
          { cells: ["State that leads in deposit mobilisation", "Maharashtra"], pyqExampleId: "d70915ae-d2b9-428d-9477-4881cb03c774" },
          { cells: ["Schedule of the RBI Act that lists scheduled banks", "Second"], pyqExampleId: "e135bb3f-0231-4ef3-9f35-406fa184814a" },
          { cells: ["Deposit threshold of the 1969 nationalisation", "₹50 crore"], pyqExampleId: "38f2f911-579f-4f39-a1c3-c98528f81b79" },
          { cells: ["Public, private, foreign banks and RRBs, 2014", "26, 21, 43, 64"], pyqExampleId: "4962f309-cfa6-4073-a5d2-acb78d82fb9b" },
          { cells: ["Act that classifies scheduled banks", "RBI Act 1934"], pyqExampleId: "8e8b9b48-8329-4d09-826a-1e13a870fda8" },
          { cells: ["Bank merged with SBI on 26 August 2010", "State Bank of Indore"], pyqExampleId: "46487658-77b0-48c9-b96e-3f1189348f8a" },
          { cells: ["Andhra, Woori, Nainital, Yes Bank by type", "Nationalised, foreign, old private, new private"], pyqExampleId: "12950149-c922-42ec-af86-d35e0df8dba0" },
        ],
      },
      pyqExampleId: "5c33834b-e44d-4363-944d-5e9cdada1d17",
      selfCheckExample: {
        prompt: "Which banks were nationalised in July 1969?",
        steps: ["The test was size.", "The cut-off was deposits of ₹50 crore."],
        answer: "The 14 commercial banks with deposits of ₹50 crore or more.",
      },
      practiceSet: [{ prompt: "Under which Act are banks classed as scheduled?", answer: "The RBI Act 1934 (Second Schedule)" }],
      traps: [
        {
          title: "Not the BR Act",
          body: "The scheduled list is in the **RBI Act 1934**, not the Banking Regulation Act 1949.",
        },
        {
          title: "Fourteen, then six",
          body: "**14** banks went in 1969; six more followed in 1980.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgieba-reforms",
      name: "Banking reforms and new rules",
      intuition: "The Narasimham committees opened banking up; later rules protect customers and depositors.",
      definition:
        "- **Narasimham Committee** (1991, financial sector reforms): cut **SLR from 38.5 to 25 per cent**, free entry for **foreign banks**. Its **1998** report did **not** ask for recapitalisation from the budget.\n" +
        "- **Payments banks**: deposits up to **₹1 lakh**, ATM cards allowed, **no lending**.\n" +
        "- **Banking Ombudsman Scheme**: **1995**. **DICGC (Amendment) Act**: **2021**; the premium is paid by banks, not depositors, and is compulsory.\n" +
        "- **Priority sector** target: **40 per cent** of bank credit. **Retail banking** drives growth and profit.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Not a 1998 Narasimham recommendation", "Recapitalisation from the budget"], pyqExampleId: "bb871556-6c16-4196-a507-8bd9f9e52f14" },
          { cells: ["SLR to be cut from 38.5% to", "25%"], pyqExampleId: "e2dd00c4-e26b-40e9-a344-879a400d9bc3" },
          { cells: ["Committee that suggested free entry for foreign banks", "Narasimham"], pyqExampleId: "e90cfde7-67f2-4e7c-acfc-d57d1a4f6ec2" },
          { cells: ["The 1991 Narasimham Committee is about", "Financial sector reforms"], pyqExampleId: "83170002-5734-426c-ae0a-51d3a9575875" },
          { cells: ["LC primary; current = savings deposit; central bank creates credit money", "All incorrect"], pyqExampleId: "14365341-0b8a-4d70-a878-0ad476b44c9f" },
          { cells: ["Features of payments banks", "Deposits to ₹1 lakh, ATM, no lending"], pyqExampleId: "07a67994-670e-4fd4-a4df-771b32adb529" },
          { cells: ["Growth- and profit-oriented segment", "Retail banking"], pyqExampleId: "7dddcf4f-e7b5-4709-a9ec-3ebeebc1c3cf" },
          { cells: ["Introduced in 1995 to settle customer disputes", "Banking Ombudsman Scheme"], pyqExampleId: "b74173ee-7187-46f3-b4a8-400596d5bc5f" },
          { cells: ["DICGC Act 2021; premium from depositors; premium compulsory", "First and third"], pyqExampleId: "6d55090a-8011-445e-9c60-eb552c87c42f" },
          { cells: ["Share of credit for the priority sector", "40%"], pyqExampleId: "32299fbf-6d24-45df-bd2c-98a0423b1be1" },
        ],
      },
      pyqExampleId: "e2dd00c4-e26b-40e9-a344-879a400d9bc3",
      selfCheckExample: {
        prompt: "Can a payments bank give loans?",
        steps: ["It takes small deposits and handles payments.", "Its licence bars credit risk."],
        answer: "No; it cannot lend in any form.",
      },
      practiceSet: [{ prompt: "What share of bank credit must go to the priority sector?", answer: "40 per cent" }],
      traps: [
        {
          title: "Banks pay the premium",
          body: "Deposit insurance premium is paid by the **bank**; the line that depositors pay it is false.",
        },
        {
          title: "Commercial banks create credit",
          body: "**Credit money** is created by commercial banks, not by the central bank.",
        },
      ],
    },
  ],
};
