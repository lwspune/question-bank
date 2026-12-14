import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_CS_FINANCE_NOTE: SubtopicNote = {
  subtopicName: "Finance and the Reform Commissions",
  title: "Finance and the Reform Commissions",
  oneLineDefinition:
    "Taxes and grants between the Centre and the states, the Finance Commission and NITI Aayog, President's Rule, and what the Sarkaria and Punchhi Commissions recommended.",
  whyItMatters:
    "Ten questions in the bank: six on money and President's Rule, four on the Sarkaria and Punchhi Commissions, asked as 'which recommendation is wrongly listed'.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgcsfi-money",
      name: "Money and President's Rule",
      intuition: "The Centre collects most taxes and hands a share down; the Finance Commission (वित्त आयोग) decides the share.",
      definition:
        "- **Article 268**: **stamp duties** on bills of exchange and cheques are **levied by the Union** but **collected and kept by the states**.\n" +
        "- **Article 275**: **grants-in-aid** to states. **Article 280**: the **Finance Commission**; the 14th was chaired by **Y. V. Reddy**. Under the 13th, **Uttar Pradesh** got the largest share.\n" +
        "- **NITI Aayog** replaced the Planning Commission on **1 January 2015**, to involve the states in policy making.\n" +
        "- **Article 356**, President's Rule (राष्ट्रपती राजवट): on the Governor's report or otherwise; the President's satisfaction means the **Union Cabinet's**. The NCRWC did **not** ask for 356 to be deleted.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Stamp duties: levied and collected by the state; appropriated by the Union", "Neither"], pyqExampleId: "ee5be935-0fd8-4dc0-b1ce-03ad64d319c3" },
          { cells: ["Article for grants-in-aid to states", "Article 275"], pyqExampleId: "a01c4aea-5954-472a-a134-4b2a6c207acb" },
          { cells: ["Finance Commission under Article 280; Y. V. Reddy chaired the 14th", "Both correct"], pyqExampleId: "0711655e-f085-4584-b845-ee5a91db2ded" },
          { cells: ["Highest share under the 13th Finance Commission", "Uttar Pradesh"], pyqExampleId: "58da76cb-ac12-46e1-91b1-4fbb0c21442e" },
          { cells: ["NITI Aayog from 1 January 2015; involves the states", "Both correct"], pyqExampleId: "35fa8da1-9788-4d86-b566-60521aafb1c8" },
          { cells: ["President's Rule statements; NCRWC asked to delete Article 356", "First three only"], pyqExampleId: "066ca2c0-258f-436b-a62a-931f2159f8f9" },
        ],
      },
      pyqExampleId: "a01c4aea-5954-472a-a134-4b2a6c207acb",
      selfCheckExample: {
        prompt: "Every how many years is a Finance Commission appointed?",
        steps: ["Article 280 fixes the interval.", "It matches the usual planning cycle."],
        answer: "Five years.",
      },
      practiceSet: [{ prompt: "What did NITI Aayog replace?", answer: "The Planning Commission" }],
      traps: [
        {
          title: "Stamp duties run the other way",
          body: "Under Article 268 the **Union levies**, the **states collect and keep**. Both halves of 'levied by the state, kept by the Union' are wrong.",
        },
        {
          title: "275 grants, 280 commission",
          body: "Article **275** is grants-in-aid; **280** sets up the Finance Commission that recommends them.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgcsfi-commissions",
      name: "Sarkaria and Punchhi",
      intuition: "Both commissions kept the Governor's office but wanted it used fairly; MPSC asks which line they did not say.",
      definition:
        "- **Sarkaria Commission** (set up 1983, report 1988): **Justice R. S. Sarkaria** with **B. Sivaraman** and **S. R. Sen**.\n" +
        "- It **rejected** abolishing the Governor's office, wanted **Article 356 used sparingly**, a permanent **Inter-State Council**, and the **three-language formula**. It wanted **no change** in the Rajya Sabha's role or in the Centre's power to reorganise states, and did not favour abolishing the All India Services.\n" +
        "- **Punchhi Commission** (report 2010): a Governor removable by a resolution of the **State Legislature**, able to sanction prosecution of a minister against the Cabinet's advice, and Article 163 amended so discretion is not used arbitrarily.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Wrongly listed as a Sarkaria recommendation", "Change in the Rajya Sabha's role and in reorganising states"], pyqExampleId: "05cea825-3b3f-4bb0-8857-cfffac87ffd1" },
          { cells: ["Wrongly listed as a Punchhi recommendation on the Governor", "Removal by Rajya Sabha and Lok Sabha"], pyqExampleId: "0b413ba0-b618-42a3-a437-7d5dc5295dfb" },
          { cells: ["The Sarkaria Commission favoured abolition of", "None of these"], pyqExampleId: "cf411b47-7405-4feb-b0b5-ebdb469da6da" },
          { cells: ["Not a member of the Sarkaria Commission", "Rama Subramaniam"], pyqExampleId: "627abe3e-d7df-4107-8d94-1ef213989bb4" },
        ],
      },
      pyqExampleId: "05cea825-3b3f-4bb0-8857-cfffac87ffd1",
      selfCheckExample: {
        prompt: "Under which article did the Sarkaria Commission want a permanent Inter-State Council?",
        steps: ["The article lets the President set up a council for inter-state matters.", "It sits just before the Finance chapter's articles."],
        answer: "Article 263.",
      },
      practiceSet: [{ prompt: "Who chaired the Sarkaria Commission?", answer: "Justice R. S. Sarkaria" }],
      traps: [
        {
          title: "State Legislature, not Parliament",
          body: "Punchhi wanted the Governor removable by the **State Legislature**. Removal by the two Houses of Parliament is the wrong line.",
        },
        {
          title: "Sarkaria abolished nothing",
          body: "Governor, All India Services, Inter-State Council: Sarkaria kept or strengthened all three.",
        },
      ],
    },
  ],
};
