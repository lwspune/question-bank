import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_IE_MONEY_NOTE: SubtopicNote = {
  subtopicName: "Money, Money Supply and the RBI",
  title: "Money, Money Supply and the RBI",
  oneLineDefinition:
    "The functions of money and Keynes's motives for holding it, the measures of money supply from M1 to M4, and the Reserve Bank of India: its history, roles and recent tools.",
  whyItMatters:
    "Sixteen questions in the bank: seven on money and money supply, nine on the Reserve Bank of India.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgiemo-supply",
      name: "Money and money supply",
      intuition: "Money supply (पैशाचा पुरवठा) is measured in layers: M1 is the most liquid, M4 the least.",
      definition:
        "- Money is a **medium of exchange**, a **measure of value**, a **store of value** and a **standard of deferred payment**.\n" +
        "- Keynes: money is demanded for **transaction, precautionary and speculative** motives.\n" +
        "- **M1 (narrow money)** = currency with the public + **demand deposits**. **M3 (broad money)** adds **time deposits**; it is the RBI's headline measure. Liquidity falls from M1 to M4.\n" +
        "- Currency notes are issued by the **RBI**; only the one-rupee note and coins come from the Government.\n" +
        "- The money market is short of funds because **savings are inadequate**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Functions of money", "All four"], pyqExampleId: "b3e58a8f-6e5c-4609-ae44-c614894fbd23" },
          { cells: ["Keynes's motives for demand for money", "Transaction, precautionary, speculative"], pyqExampleId: "5a15c690-6dc0-493e-b938-6819668c213b" },
          { cells: ["RBI estimates in M1 terms; M1 most liquid", "Only the second"], pyqExampleId: "49944a1b-9635-4d57-8d6e-f8975423e530" },
          { cells: ["Narrow money", "Currency with the public + demand deposits"], pyqExampleId: "bb807929-2377-408d-963b-7da8dc78d99f" },
          { cells: ["What M3 included in 2021-22", "Time and demand deposits with banks"], pyqExampleId: "46240cae-76f2-44fb-8f4f-9887e39915c4" },
          { cells: ["Incorrect: notes issued by the Government; M1 has currency", "Only the first"], pyqExampleId: "4682651b-6da2-4b8d-999c-e400ed6ac1b5" },
          { cells: ["Why the money market lacks funds", "Inadequate saving"], pyqExampleId: "86263880-5960-4107-8b66-8f75cf68524d" },
        ],
      },
      pyqExampleId: "49944a1b-9635-4d57-8d6e-f8975423e530",
      selfCheckExample: {
        prompt: "What makes up narrow money (M1)?",
        steps: ["Narrow means the most liquid forms.", "That is cash and deposits payable on demand."],
        answer: "Currency with the public plus demand deposits with banks (and other deposits with the RBI).",
      },
      practiceSet: [{ prompt: "Which measure of money supply is the most liquid?", answer: "M1" }],
      traps: [
        {
          title: "M3, not M1",
          body: "The RBI's headline money supply figure is **M3**, so a line naming M1 is wrong.",
        },
        {
          title: "Post office is M2 and M4",
          body: "**Post office** deposits enter M2 and M4, not M3.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgiemo-rbi",
      name: "The Reserve Bank of India",
      intuition: "The Reserve Bank (रिझर्व्ह बँक) is called that because it holds the cash reserves of the scheduled banks.",
      definition:
        "- Set up on **1 April 1935**, **nationalised in 1949**, head office in **Mumbai**. The **SBI** came in **July 1955**; **14 banks** were nationalised in **July 1969**.\n" +
        "- It **implements monetary policy** and regulates banks; it does **not** regulate the share market (that is SEBI).\n" +
        "- Forex may be traded only through a recognised **stock exchange**, an **RBI-authorised platform** or an **authorised bank**.\n" +
        "- **Antardrishti**, its financial inclusion dashboard: **June 2023**. The **Positive Pay System** for cheques was built by the **NPCI**. **PFRDA**: **2003**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Incorrect: RBI 1935; nationalised 1950; one-rupee note by Finance Ministry", "Only the second"], pyqExampleId: "190664f6-fd7a-41d9-bd5e-1294db2d26d7" },
          { cells: ["RBI 1935; 14 banks July 1959; SBI July 1955; head office Mumbai", "First, third and fourth"], pyqExampleId: "110b3e03-408a-4592-b1c1-e57386237b66" },
          { cells: ["Why it is called the 'Reserve Bank'", "It keeps the cash reserves of scheduled banks"], pyqExampleId: "803fd4be-c47f-46b5-b29d-be4c30fff262" },
          { cells: ["Who implements monetary policy", "Reserve Bank of India"], pyqExampleId: "a0ec3de2-fc51-433f-9523-a16f81a2fece" },
          { cells: ["Not an authorised forex platform", "Any online forex trading site"], pyqExampleId: "199bedfe-dfcc-48d9-806b-9a6fef43c33f" },
          { cells: ["Year PFRDA was set up", "2003"], pyqExampleId: "6837ba3e-6925-41b2-8fc4-016d7099df4a" },
          { cells: ["Launch of the 'Antardrishti' dashboard", "June 2023"], pyqExampleId: "f7e57d9d-aea2-43e5-a9c4-0886db9a9fbb" },
          { cells: ["Developer of the Positive Pay System for cheques", "NPCI"], pyqExampleId: "79a34ab6-5db4-415e-9a66-62e95c775eec" },
        ],
      },
      pyqExampleId: "190664f6-fd7a-41d9-bd5e-1294db2d26d7",
      selfCheckExample: {
        prompt: "In which year was the RBI nationalised?",
        steps: ["It was founded as a shareholders' bank in 1935.", "The state took it over soon after Independence."],
        answer: "1949 (with effect from 1 January).",
      },
      practiceSet: [{ prompt: "Who regulates the share market, if not the RBI?", answer: "SEBI" }],
      traps: [
        {
          title: "1969, not 1959",
          body: "The **14 banks** were nationalised in **July 1969**; 1959 is the decoy.",
        },
        {
          title: "1949, not 1950",
          body: "The RBI was nationalised in **1949**, a year before the Constitution came into force.",
        },
      ],
    },
  ],
};
