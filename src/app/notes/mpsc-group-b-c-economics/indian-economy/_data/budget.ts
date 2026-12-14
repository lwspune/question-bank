import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_IE_BUDGET_NOTE: SubtopicNote = {
  subtopicName: "Budget, Deficits and the FRBM Act",
  title: "Budget, Deficits and the FRBM Act",
  oneLineDefinition:
    "The kinds of budget (अर्थसंकल्प) and its two accounts, the four deficits and how each is worked out, deficit financing, and the FRBM Act of 2003 with its targets and review.",
  whyItMatters:
    "Twenty-three questions in the bank: nine on deficits and deficit financing, six on the FRBM Act, eight on budget types and accounts.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgiebu-deficits",
      name: "Deficits and deficit financing",
      intuition: "Each deficit subtracts something more: fiscal deficit (राजकोषीय तूट) leaves out borrowing, primary deficit (प्राथमिक तूट) also leaves out interest.",
      definition:
        "- **Revenue deficit** = revenue expenditure minus revenue receipts.\n" +
        "- **Fiscal deficit** = total expenditure minus total receipts **excluding borrowings**.\n" +
        "- **Primary deficit** = **fiscal deficit minus interest payments**. It was negative (a primary surplus) in **2006-07 and 2007-08**.\n" +
        "- **Budget deficit** = total expenditure over total income.\n" +
        "- **Deficit financing** (borrowing from the RBI, drawing down cash, creating money) raises the **price level**: inflation.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Financing a deficit with printed money leads to", "Inflation"], pyqExampleId: "b5760898-e2d9-4b67-bf7e-41a181ec1147" },
          { cells: ["Problem caused by deficit finance", "Rise in the price level"], pyqExampleId: "e6702a5d-7d4c-4031-bc31-1d32a005cc21" },
          { cells: ["Fiscal deficit is", "Total expenditure minus receipts excluding borrowings"], pyqExampleId: "94664126-6839-4398-92c2-f67bf9408e5d" },
          { cells: ["Primary deficit is", "Fiscal deficit minus interest payment"], pyqExampleId: "bcd3d2ba-b555-4b82-a01d-e22d1a9790e9" },
          { cells: ["Fiscal, budgetary, revenue, primary deficits matched", "a-III, b-I, c-II, d-IV"], pyqExampleId: "ed8ba928-589b-41d1-941e-a17ad3b1c255" },
          { cells: ["Fiscal deficit minus interest payment is called", "Primary deficit"], pyqExampleId: "91ba0ffe-0822-49b5-8266-6395cd9ce1e6" },
          { cells: ["Years the primary deficit was negative", "2006-07 and 2007-08"], pyqExampleId: "44e6a5fc-a121-4fe1-996e-7883dbe006a8" },
          { cells: ["Why India needs deficit financing", "Low surplus for plans and unproductive spending"], pyqExampleId: "b44802f8-40e1-4544-9b54-38e7bb7c5044" },
          { cells: ["What deficit financing involves in India", "RBI borrowing, running down cash, creating money"], pyqExampleId: "d2b8addc-5e4b-4331-9d7f-b72498e38566" },
        ],
      },
      pyqExampleId: "94664126-6839-4398-92c2-f67bf9408e5d",
      selfCheckExample: {
        prompt: "A government's fiscal deficit is ₹100 crore and its interest bill ₹40 crore. What is its primary deficit?",
        steps: ["Primary deficit = fiscal deficit minus interest payments.", "100 minus 40."],
        answer: "₹60 crore.",
      },
      practiceSet: [{ prompt: "What does deficit financing usually cause?", answer: "A rise in the price level (inflation)" }],
      traps: [
        {
          title: "Borrowing stays out",
          body: "Fiscal deficit counts receipts **excluding borrowings**; counting borrowing would hide the gap.",
        },
        {
          title: "Revenue deficit is revenue only",
          body: "Capital spending has no place in the **revenue deficit**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgiebu-frbm",
      name: "The FRBM Act",
      intuition: "The FRBM Act binds the government to borrowing limits and deficit targets.",
      definition:
        "- The **Fiscal Responsibility and Budget Management Act 2003** came into force on **5 July 2004**.\n" +
        "- Aims: limits on borrowing, **zero revenue deficit**, a lower fiscal deficit, long-term stability, transparency. The revenue deficit was to go by **2008-09**.\n" +
        "- States such as **Karnataka, Kerala, Tamil Nadu, Uttar Pradesh and Punjab** passed fiscal responsibility laws before the Centre.\n" +
        "- A five-member committee under **N. K. Singh** reviewed the Act in **May 2016**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Head of the May 2016 FRBM review committee", "N. K. Singh"], pyqExampleId: "10a8c590-4860-4b27-802c-bc1273b25869" },
          { cells: ["Objectives of the FRBM Act 2003", "All four"], pyqExampleId: "698035e4-9721-4c04-91b6-c3f9ee4e1dac" },
          { cells: ["Date the FRBM Act came into effect", "5 July 2004"], pyqExampleId: "59e522fe-de31-45d2-aa52-063864a99db4" },
          { cells: ["The N. K. Singh Committee of 2016 is about", "The FRBM Act"], pyqExampleId: "967a69eb-a655-4868-8d22-c241dc29a29a" },
          { cells: ["Year to eliminate the revenue deficit", "2008-09"], pyqExampleId: "c33f5a35-1a50-4617-9855-5cdf624865c1" },
          { cells: ["States with fiscal laws before the Centre", "UP, Punjab, Karnataka, Kerala, Tamil Nadu"], pyqExampleId: "c9cfef7c-fc97-449d-bec1-6a62bdc2b051" },
        ],
      },
      pyqExampleId: "59e522fe-de31-45d2-aa52-063864a99db4",
      selfCheckExample: {
        prompt: "The FRBM Act is dated 2003. When did it come into force?",
        steps: ["Its rules were notified the next year.", "That was in July."],
        answer: "5 July 2004.",
      },
      practiceSet: [{ prompt: "By which year was the revenue deficit to be eliminated under the original FRBM Act?", answer: "2008-09" }],
      traps: [
        {
          title: "Act 2003, force 2004",
          body: "The Act was passed in **2003** but took effect on **5 July 2004**.",
        },
        {
          title: "Singh, not Chelliah",
          body: "Raja **Chelliah** led tax reform in 1991; the 2016 FRBM review was **N. K. Singh's**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgiebu-types",
      name: "Kinds of budget and its accounts",
      intuition: "A budget is balanced, surplus or deficit, and is split into a revenue account and a capital account.",
      definition:
        "- Three kinds: **balanced** (revenue equals expenditure), **surplus** (useful in inflation) and **deficit** (expenditure exceeds revenue; useful against unemployment).\n" +
        "- **Revenue receipts**: **tax** and **non-tax** revenue. The **capital budget**: capital receipts and capital expenditure.\n" +
        "- The Union Budget is framed by the **Finance Ministry**, not the Agriculture Ministry.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Expenditure above total revenue", "Deficit budget"], pyqExampleId: "7d3800c4-b147-4917-9f22-cc545826cfc2" },
          { cells: ["Incorrect: surplus in inflation; deficit for jobs; Agriculture Ministry frames budget", "Only the third"], pyqExampleId: "4f7f7123-7cb6-46e4-aca6-94a660477ed0" },
          { cells: ["Two sources of revenue receipts", "Tax and non-tax revenue"], pyqExampleId: "6170af50-6474-4e14-86f9-031acc247702" },
          { cells: ["Capital budget consists of", "Capital receipts and capital expenditure"], pyqExampleId: "aec39f6b-917b-449e-8eeb-44956e3da0dd" },
          { cells: ["Number of types of government budget", "3"], pyqExampleId: "7778202c-e50f-44ba-ad2e-8219ea7074d7" },
          { cells: ["A balanced budget", "Revenue equals expenditure"], pyqExampleId: "cdb54c47-659d-4f36-8fbb-dac43315939b" },
        ],
      },
      pyqExampleId: "4f7f7123-7cb6-46e4-aca6-94a660477ed0",
      selfCheckExample: {
        prompt: "Are external loans a revenue receipt?",
        steps: ["Revenue receipts create no liability.", "A loan must be repaid."],
        answer: "No; loans are capital receipts.",
      },
      practiceSet: [{ prompt: "Which kind of budget suits a period of inflation?", answer: "A surplus budget" }],
      traps: [
        {
          title: "Small savings are capital",
          body: "Small savings and external loans are **capital** receipts; revenue receipts are tax and non-tax.",
        },
        {
          title: "Three kinds, not two",
          body: "Balanced, surplus and deficit: a budget has **three** types.",
        },
      ],
    },
  ],
};
