import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_IE_FISCAL_NOTE: SubtopicNote = {
  subtopicName: "Fiscal Policy, Public Debt and Finance Commissions",
  title: "Fiscal Policy, Public Debt and Finance Commissions",
  oneLineDefinition:
    "What fiscal policy (राजकोषीय धोरण) is and its tools, kinds of public expenditure, the Centre's debt and its sustainability, and what the Finance Commissions (वित्त आयोग) recommended.",
  whyItMatters:
    "Nineteen questions in the bank: eleven on fiscal policy and public expenditure, eight on public debt and the Finance Commissions.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgiefi-policy",
      name: "Fiscal policy and public expenditure",
      intuition: "Fiscal policy is the government's taxing, spending and borrowing; the bank rate and CRR belong to monetary policy.",
      definition:
        "- **Fiscal policy** uses **taxation** (its main tool), **public expenditure**, **public debt** and the **budget**. It gained weight after the **Great Depression** of 1929-33.\n" +
        "- In developing countries it aims at more **investment**, less **unemployment** and control of **inflation**. 'Forced consumption' is not one of its tools.\n" +
        "- **Public finance** covers expenditure, revenue and debt. Public expenditure tends to **increase** over time.\n" +
        "- Law and order is **unproductive** expenditure. **Non-development** spending: pensions, interest and administration (education is development spending).",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Spending and revenue plan called monetary policy; fiscal policy after 1929-33", "Only the second"], pyqExampleId: "eb802005-6eaf-4f2e-8e99-501affe08047" },
          { cells: ["Fiscal aims in developing countries; forced consumption; taxation main tool", "First and third"], pyqExampleId: "dc6f5d8f-236f-490f-b1b5-a88213a2ff35" },
          { cells: ["Related to fiscal policy", "Tax and non-tax revenue"], pyqExampleId: "d8391a59-cb57-4029-a6fb-f296e7743d13" },
          { cells: ["Departments of public finance", "Expenditure, revenue, debt"], pyqExampleId: "ed644290-9591-4605-8ffe-abeb6ca4ed5b" },
          { cells: ["Instruments of fiscal policy", "Spending and debt; taxation and budget"], pyqExampleId: "8c2bfd29-d7a5-4daf-82c3-b63f55a2ddf6" },
          { cells: ["Not an instrument of fiscal policy", "Open market operations"], pyqExampleId: "850922e5-b5ba-4d12-97e8-cd24e7d354a6" },
          { cells: ["Fiscal tools among four", "Taxes and public expenditure"], pyqExampleId: "403daec2-9711-431f-bf65-284f827a5109" },
          { cells: ["Trend of public expenditure", "Increasing"], pyqExampleId: "b68386f6-f293-4b63-a053-4d26155f63e3" },
          { cells: ["Spending on law and order", "Unproductive expenditure"], pyqExampleId: "97dde3bc-d81d-4e41-8cb2-019ee587df52" },
          { cells: ["Non-development expenditure", "Pension, interest, administration"], pyqExampleId: "d1fe66dd-a0ca-4e41-a442-ae92dfc857fd" },
        ],
      },
      pyqExampleId: "8c2bfd29-d7a5-4daf-82c3-b63f55a2ddf6",
      selfCheckExample: {
        prompt: "Is the cash reserve ratio a fiscal tool?",
        steps: ["Fiscal tools are the government's own budget items.", "CRR is set by the RBI for banks."],
        answer: "No; it is a monetary tool.",
      },
      practiceSet: [{ prompt: "What is the main instrument of fiscal policy?", answer: "Taxation" }],
      traps: [
        {
          title: "Education builds",
          body: "**Education** is development spending; pensions, interest and administration are non-development.",
        },
        {
          title: "Named the wrong policy",
          body: "A plan of government spending and revenue is **fiscal** policy; a stem that calls it monetary is false.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgiefi-debt",
      name: "Public debt and the Finance Commissions",
      intuition: "Public debt (सार्वजनिक कर्ज) is mostly internal; the Finance Commission shares revenue between Centre and states.",
      definition:
        "- The Centre's liabilities are mostly **internal**; **foreign aid** is not an outstanding liability (external debt is).\n" +
        "- Debt sustainability criteria: debt nil in a set period, a lower future debt-GDP ratio, or today's ratio held.\n" +
        "- The **Finance Commission** distributes financial resources. **Seventh**: excise shared with **25 per cent** weight to **population** and **25 per cent** to income equalisation. **Twelfth**: Calamity Relief Fund **75:25** (Centre:States). **Fourteenth** (Y. V. Reddy): replace FRBM with **debt ceiling and fiscal responsibility** legislation.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Not an outstanding liability of the Centre", "Foreign aid"], pyqExampleId: "7c757dfd-ee84-4b78-9cc8-dd8298790ebc" },
          { cells: ["Largest liabilities of the Centre, 1983-84 to 2011-12", "Internal liabilities"], pyqExampleId: "089b9f54-1161-4e41-b9f0-ddbb4fd663aa" },
          { cells: ["Accepted criteria for debt sustainability", "All three"], pyqExampleId: "71da323e-ec1c-429a-afa6-f5ba0f1bf94f" },
          { cells: ["Body that distributes financial resources", "Finance Commission"], pyqExampleId: "f03fe88b-bc12-40ad-995d-15270998304f" },
          { cells: ["Fourteenth FC's substitute for FRBM", "Debt ceiling and fiscal responsibility legislation"], pyqExampleId: "7afa1f30-e6ff-40f8-b4bb-ac49bbd64ed6" },
          { cells: ["Seventh FC excise weights", "25% population, 25% income equalisation"], pyqExampleId: "212c26a3-2833-4e4c-b2ae-7bd020d2db04" },
          { cells: ["Twelfth FC Calamity Relief Fund ratio", "75:25"], pyqExampleId: "f90093c4-dd43-451a-926e-37ef5ccb12e5" },
        ],
      },
      pyqExampleId: "f90093c4-dd43-451a-926e-37ef5ccb12e5",
      selfCheckExample: {
        prompt: "In what ratio did the Centre and States fund the National Calamity Relief Fund under the Twelfth Finance Commission?",
        steps: ["The Centre bore the larger share.", "It was three parts to one."],
        answer: "75:25.",
      },
      practiceSet: [{ prompt: "Which Finance Commission suggested replacing the FRBM Act?", answer: "The Fourteenth" }],
      traps: [
        {
          title: "Planning Commission did plans",
          body: "Sharing tax revenue is the **Finance Commission's** job, not the Planning Commission's.",
        },
        {
          title: "Centre takes 75",
          body: "In **75:25** the Centre's share comes first; the reverse is the trap.",
        },
      ],
    },
  ],
};
