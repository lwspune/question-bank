import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_AC_DB_KINDS_NOTE: SubtopicNote = {
  subtopicName: "Debentures and Their Kinds",
  title: "Debentures and Their Kinds",
  oneLineDefinition:
    "What a debenture is, how debentures are classified, debentures given as collateral security, and the steps from issue to redemption.",
  whyItMatters:
    "This page has 5 questions, 4 of them EASY, from 2023, 2024 and 2026. Three are on what a debenture is and its kinds, one on debentures given as collateral security and one on the order of issue, reserve and redemption.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetadb-types",
      name: "What a debenture is and its kinds",
      intuition:
        "A company that needs long-term money without new owners borrows it from the public. The paper it gives each lender is a debenture: proof of a debt, with a fixed rate of interest and terms of repayment.",
      definition:
        "- A **debenture** is a written instrument acknowledging a debt, issued under the **common seal** of the company, stating the interest and the terms of repayment.\n" +
        "- Debenture holders are **creditors**, not owners: they get interest whether or not there is a profit, and have no vote.\n" +
        "- **Security:** **secured** debentures carry a charge on assets; **unsecured** (naked) debentures carry none.\n" +
        "- **Tenure:** **redeemable** debentures are repaid on a fixed date; **irredeemable** (perpetual) debentures are repaid only on winding up.\n" +
        "- **Records:** **registered** debentures are in the company's register and pass by a transfer deed; **bearer** debentures are not registered and pass by simple **delivery**.\n" +
        "- **Conversion:** **convertible** debentures can become equity shares; **non-convertible** debentures cannot.",
      table: {
        columns: ["Basis", "Kinds"],
        rows: [
          { cells: ["Security", "Secured · Unsecured"] },
          { cells: ["Tenure", "Redeemable · Irredeemable (perpetual)"] },
          { cells: ["Records", "Registered · Bearer"] },
          { cells: ["Conversion", "Convertible · Non-convertible"] },
        ],
      },
      selfCheckExample: {
        prompt: "A company's debentures will be repaid only when the company is wound up. What are they called?",
        steps: ["Look at the tenure: there is no fixed date of repayment."],
        answer: "Irredeemable (perpetual) debentures",
      },
      practiceSet: [
        { prompt: "Are debenture holders owners or creditors of the company?", answer: "Creditors" },
        { prompt: "Debentures with no charge on any asset are called?", answer: "Unsecured (naked) debentures" },
        { prompt: "Debentures that can later become equity shares are called?", answer: "Convertible debentures" },
      ],
      pyqExampleId: "07bad188-7164-4210-87cf-072ed1b6956a",
      traps: [
        {
          title: "Interest is due even in a loss",
          body: "Interest on debentures is a charge on profit, not a share of it. It must be paid in a loss year too, unlike a dividend.",
        },
        {
          title: "Perpetual means irredeemable",
          body: "A perpetual debenture is not repaid during the company's life. It is repaid only on winding up.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetadb-collateral",
      name: "Debentures as collateral security",
      intuition:
        "A lender may want more security than the assets already pledged for a loan. The company then hands over its own debentures as an extra guarantee: if the loan is repaid they come back, and if it is not, the lender may sell them.",
      definition:
        "- Debentures issued as **collateral security** bring in no money; they only back a loan.\n" +
        "- **First method:** no entry is passed. A note under the loan in the balance sheet says it is secured by debentures.\n" +
        "- **Second method:** the issue is recorded: **Debenture Suspense A/c Dr. To Debentures A/c**. Debenture Suspense is shown as a deduction from Debentures.\n" +
        "- When the loan is repaid, the debentures come back and the second-method entry is reversed: **Debentures A/c Dr. To Debenture Suspense A/c**.\n" +
        "- No interest is paid on collateral debentures; interest is paid only on the loan.",
      table: {
        columns: ["Event", "Entry (second method)"],
        rows: [
          { cells: ["Debentures given as collateral", "Debenture Suspense A/c Dr. To Debentures A/c"] },
          { cells: ["Loan repaid, debentures returned", "Debentures A/c Dr. To Debenture Suspense A/c"] },
        ],
      },
      selfCheckExample: {
        prompt: "Under the first method, how do collateral debentures appear in the company's books?",
        steps: ["The first method passes no journal entry."],
        answer: "Only as a note under the loan in the balance sheet",
      },
      practiceSet: [
        { prompt: "Do debentures issued as collateral security bring cash into the company?", answer: "No" },
        { prompt: "Who may sell collateral debentures if the loan is not repaid?", answer: "The lender" },
        { prompt: "How is Debenture Suspense shown in the balance sheet?", answer: "As a deduction from Debentures" },
      ],
      pyqExampleId: "ab83f453-7e4c-437b-9892-38909bb0d337",
      traps: [
        {
          title: "No interest on collateral",
          body: "Debentures held only as collateral earn no interest. Interest is paid on the loan they secure.",
        },
        {
          title: "Collateral is extra security",
          body: "Collateral debentures are given in addition to assets already pledged, not in place of them.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetadb-redemption",
      name: "Interest, reserve and redemption",
      intuition:
        "Between issuing debentures and repaying them, a company pays interest each year and sets profits aside so that repayment does not drain the business. Redemption is the final repayment.",
      definition:
        "- **Interest** on debentures is debited to **Interest on Debentures A/c** and transferred to the Statement of Profit and Loss as a finance cost.\n" +
        "- **Redemption** means repaying debentures: in one lump sum at the end, in instalments, by purchase in the open market, or by conversion into shares.\n" +
        "- Before redemption, a company sets aside profits in a **Debenture Redemption Reserve (DRR)**: Surplus (Statement of Profit and Loss) Dr. To DRR.\n" +
        "- The order of events: **issue** the debentures; **create the DRR** out of profits; redemption **falls due**; **pay** the debenture holders.\n" +
        "- After all the debentures are redeemed, the DRR is transferred to **General Reserve**.",
      table: {
        columns: ["Step", "Entry"],
        rows: [
          { cells: ["Create DRR", "Surplus (P&L) Dr. To DRR"] },
          { cells: ["Redemption due", "Debentures A/c Dr. To Debenture holders A/c"] },
          { cells: ["Payment", "Debenture holders A/c Dr. To Bank A/c"] },
          { cells: ["After redemption", "DRR Dr. To General Reserve"] },
        ],
      },
      selfCheckExample: {
        prompt: "All of a company's debentures have been redeemed. What happens to its Debenture Redemption Reserve?",
        steps: ["The reserve is no longer needed for repayment, but it is still profit kept in the business."],
        answer: "DRR A/c Dr. To General Reserve A/c",
      },
      practiceSet: [
        { prompt: "Which account is debited with interest on debentures?", answer: "Interest on Debentures Account" },
        { prompt: "Out of what is the Debenture Redemption Reserve created?", answer: "Profits (the surplus in the Statement of Profit and Loss)" },
        { prompt: "Name two ways of redeeming debentures.", answer: "Any two of: lump sum, instalments, purchase in the open market, conversion into shares" },
      ],
      pyqExampleId: "bcacd330-25db-4966-864a-d02e4784cee3",
      traps: [
        {
          title: "DRR comes from profits",
          body: "The Debenture Redemption Reserve is built out of profits, never out of capital or the money raised by the debentures.",
        },
        {
          title: "DRR is not the cash",
          body: "Creating a reserve keeps profits in the business; it does not by itself set cash aside. The holders are paid from the bank.",
        },
      ],
    },
  ],
};
