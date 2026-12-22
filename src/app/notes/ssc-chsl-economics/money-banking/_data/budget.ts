import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_XMB_BUDGET_NOTE: SubtopicNote = {
  subtopicName: "Union Budget and Fiscal Policy",
  title: "Union Budget and Fiscal Policy",
  oneLineDefinition:
    "Sorting budget items into revenue and capital, fiscal policy and the FRBM Act, the budget year and its bills, and the committees and taxes behind GST.",
  whyItMatters:
    "Fifteen questions in the bank, thirteen of them from the 2025 shifts. Four ask about revenue and capital items and committed spending, three about fiscal policy and the FRBM Act, four about the budget year, its bills and the 2025-26 Budget speech, and four about tax committees and the taxes GST replaced. Five are pairs of statements and the rest ask for one name, year or figure, so one clear rule per idea settles them.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslxmbbu-heads",
      name: "Revenue or capital: sorting a budget item",
      intuition:
        "Every rupee in the Budget either comes in or goes out, and each one is either revenue or capital. Two questions sort it: does it leave the government owing more or owning less, and does it build an asset or pay off a debt?",
      definition:
        "Receipts (money coming in):\n" +
        "- A **capital receipt** either **creates a liability** (borrowing, small savings, provident fund money) or **reduces an asset** (getting back a loan the government gave, selling its shares in a public sector company, called **disinvestment**).\n" +
        "- A **revenue receipt** does neither: **taxes**, plus non-tax money such as interest and dividends earned, fees and fines.\n\n" +
        "Expenditure (money going out):\n" +
        "- A **capital expenditure** either **creates an asset** (roads, buildings, machinery, shares bought, loans given to states) or **reduces a liability** (repaying the principal of a loan).\n" +
        "- A **revenue expenditure** does neither: **salaries, pensions, interest payments, subsidies** and grants to states.\n\n" +
        "**Interest payments** are the largest single item of the Union government's revenue expenditure. Spending on interest, pensions, salaries and **defence** is called **committed expenditure**, because there is little room to cut it sharply. **Subsidies** are a policy tool meant to raise welfare.\n\n" +
        "**Speed move**: ask the asset or liability question first. If the answer is no on both counts, the item is revenue, whatever its size.",
      authoredExample: {
        prompt:
          "Sort each item of a Union Budget as a revenue receipt, capital receipt, revenue expenditure or capital expenditure: (1) money from selling part of the government's shares in a public sector bank, (2) dividends received from public sector companies, (3) building a new national highway, (4) a subsidy on fertiliser.",
        steps: [
          "Item 1 is money coming in. Selling shares reduces an asset the government owned, so it is a capital receipt (disinvestment).",
          "Item 2 is money coming in. A dividend neither creates a liability nor reduces an asset, so it is a revenue receipt (non-tax).",
          "Item 3 is money going out. A highway is a new physical asset, so it is capital expenditure.",
          "Item 4 is money going out. A subsidy creates no asset and pays off no debt, so it is revenue expenditure.",
        ],
        answer: "(1) capital receipt, (2) revenue receipt, (3) capital expenditure, (4) revenue expenditure",
      },
      pyqExampleId: "9926b80e-0b35-4dc1-af51-a54b2ecfb1b6",
      selfCheckExample: {
        prompt: "The government repays ₹4,000 crore of the principal of an old loan. Is this revenue expenditure or capital expenditure?",
        steps: [
          "It is money going out, so it is expenditure.",
          "Repaying principal reduces a liability, which is the test for capital expenditure.",
        ],
        answer: "Capital expenditure",
      },
      practiceSet: [
        { prompt: "Is money the government borrows from the public a revenue receipt or a capital receipt?", answer: "A capital receipt (it creates a liability)" },
        { prompt: "Is income tax collected by the Centre a revenue receipt or a capital receipt?", answer: "A revenue receipt" },
        { prompt: "Is a loan given by the Centre to a state government revenue or capital expenditure?", answer: "Capital expenditure (it creates a financial asset)" },
        { prompt: "Is a food subsidy revenue or capital expenditure?", answer: "Revenue expenditure" },
        { prompt: "Which item is the largest part of the Union government's revenue expenditure?", answer: "Interest payments" },
      ],
      traps: [
        {
          title: "Selling shares brings in capital money",
          body: "Disinvestment creates no debt, but it **reduces an asset** the government owned. That makes it a **capital receipt**, not a revenue receipt.",
        },
        {
          title: "Interest is revenue, repaying the loan is capital",
          body: "Paying **interest** on a debt is revenue expenditure. Paying back the **principal** reduces a liability, so it is capital expenditure.",
        },
        {
          title: "Capital expenditure builds an asset",
          body: "Capital expenditure **creates** a physical or financial asset or cuts a liability. Spending that creates no asset is revenue expenditure.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslxmbbu-frbm",
      name: "Fiscal policy, deficits and the FRBM Act",
      intuition:
        "Fiscal policy is the government steering the economy with its own taxing and spending. When it spends more than it earns it runs a deficit, and the FRBM Act was passed to keep that gap in check.",
      definition:
        "**Fiscal policy** is the government's use of **taxes and spending**; **monetary policy** is the RBI's use of interest rates and money supply. Fiscal policy aims at **growth**, **price stability** (keeping inflation down), employment and a fairer spread of income. Spending more or taxing less lifts demand; spending less or taxing more cools it.\n\n" +
        "The three deficits:\n" +
        "- **Revenue deficit** = revenue expenditure minus revenue receipts.\n" +
        "- **Fiscal deficit** = total expenditure minus (revenue receipts plus non-debt capital receipts). It is what the government must borrow.\n" +
        "- **Primary deficit** = fiscal deficit minus interest payments.\n\n" +
        "The **Fiscal Responsibility and Budget Management (FRBM) Act** was passed in **2003** and came into force in July 2004. Its rules asked the government to:\n" +
        "- cut the **revenue deficit** by at least **0.5 per cent of GDP every year**, to nil by March 2009;\n" +
        "- cut the **fiscal deficit** by at least **0.3 per cent of GDP every year**, to **3 per cent of GDP** by March 2009;\n" +
        "- lay **three statements** with the Budget: the **Medium-term Fiscal Policy Statement**, the **Fiscal Policy Strategy Statement** and the **Macro-economic Framework Statement**.\n\n" +
        "A committee under **N.K. Singh** reviewed the Act in 2016 and 2017.",
      table: {
        columns: ["FRBM point", "Fact"],
        rows: [
          { cells: ["Passed", "2003, in force from July 2004"] },
          { cells: ["Yearly cut in revenue deficit", "At least 0.5 per cent of GDP"], pyqExampleId: "7051014c-4525-46f6-9a7d-f9f696580750" },
          { cells: ["Yearly cut in fiscal deficit", "At least 0.3 per cent of GDP"] },
          { cells: ["Fiscal deficit target", "3 per cent of GDP"] },
          { cells: ["Statements laid with the Budget", "Medium-term Fiscal Policy, Fiscal Policy Strategy, Macro-economic Framework"] },
          { cells: ["Review committee", "N.K. Singh, 2016 to 2017"] },
        ],
      },
      pyqExampleId: "0a92667a-4dc1-4ed3-93a9-639f8a3d47b6",
      selfCheckExample: {
        prompt:
          "In a year the government's revenue expenditure is ₹30 lakh crore and its revenue receipts ₹26 lakh crore. Its total expenditure is ₹48 lakh crore, its non-debt capital receipts ₹1 lakh crore and its interest payments ₹11 lakh crore. Find the revenue, fiscal and primary deficits.",
        steps: [
          "Revenue deficit: \\(30-26=4\\) lakh crore.",
          "Fiscal deficit: \\(48-(26+1)=21\\) lakh crore.",
          "Primary deficit: \\(21-11=10\\) lakh crore.",
        ],
        answer: "Revenue deficit ₹4 lakh crore, fiscal deficit ₹21 lakh crore, primary deficit ₹10 lakh crore",
      },
      practiceSet: [
        { prompt: "Which deficit is the fiscal deficit minus interest payments?", answer: "The primary deficit" },
        { prompt: "Under the FRBM rules, by how much of GDP was the fiscal deficit to fall every year?", answer: "At least 0.3 per cent" },
        { prompt: "What fiscal deficit, as a share of GDP, did the FRBM Act aim for?", answer: "3 per cent" },
        { prompt: "Who issues India's monetary policy statement?", answer: "The Reserve Bank of India" },
        { prompt: "Who headed the committee that reviewed the FRBM Act in 2016?", answer: "N.K. Singh" },
      ],
      traps: [
        {
          title: "0.5 is the revenue deficit, 0.3 the fiscal deficit",
          body: "The FRBM rules asked for a yearly cut of **0.5 per cent of GDP** in the **revenue** deficit and **0.3 per cent** in the **fiscal** deficit. Swapping them is the usual decoy.",
        },
        {
          title: "The monetary policy statement is not an FRBM statement",
          body: "The three statements laid with the Budget are all **fiscal**. A monetary policy statement comes from the **RBI**, not the Finance Ministry.",
        },
        {
          title: "Fiscal is the government, monetary is the RBI",
          body: "Taxes and government spending are **fiscal** policy. The repo rate, CRR and open market operations are **monetary** policy.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslxmbbu-calendar",
      name: "The budget year, its bills and the 2025-26 Budget",
      intuition:
        "The Budget is a plan for one financial year. Parliament passes it in parts: it votes the spending, allows the money to be drawn, and passes the tax changes. Each part has its own Article and its own bill.",
      definition:
        "- India's **financial year** runs from **1 April to 31 March** of the next year.\n" +
        "- The Budget is called the **Annual Financial Statement** in the Constitution (**Article 112**). Since **2017** it has been presented on **1 February**, and the Railway Budget was merged into it that year.\n" +
        "- The **Lok Sabha** votes the **demands for grants** (Article 113).\n" +
        "- The **Appropriation Bill** (Article 114) lets the government draw money from the **Consolidated Fund of India** for that spending.\n" +
        "- The **Finance Bill** carries the **tax proposals**. It is a money bill, so the estimates of revenue receipts allow for its effects.\n" +
        "- A **vote on account** (Article 116) lets the government spend for part of the year before the full Budget is passed.\n\n" +
        "The **Union Budget 2025-26**, presented on **1 February 2025**, said:\n" +
        "- no income tax on income up to **₹12 lakh** under the new tax regime;\n" +
        "- a new scheme of **term loans up to ₹2 crore** for **5 lakh** first-time entrepreneurs who are women, SC or ST;\n" +
        "- students in the **23 IITs** had grown from **65,000 to 1.35 lakh** in the past **10 years**.",
      table: {
        columns: ["Item", "Article", "What it does"],
        rows: [
          { cells: ["Annual Financial Statement", "112", "The Budget: receipts and spending for the year"] },
          { cells: ["Demands for grants", "113", "Spending voted by the Lok Sabha"] },
          { cells: ["Appropriation Bill", "114", "Draws money from the Consolidated Fund"] },
          { cells: ["Finance Bill", "110 (money bill)", "Carries the tax proposals"] },
          { cells: ["Vote on account", "116", "Spending for part of the year"] },
        ],
      },
      pyqExampleId: "702923b7-fd82-490a-adc5-ed5fbf3bdb90",
      selfCheckExample: {
        prompt: "In the budget process, which comes first: the vote on the demands for grants, or the Appropriation Bill?",
        steps: [
          "The Lok Sabha first votes how much each ministry may spend (Article 113).",
          "Only then does the Appropriation Bill allow that money to be drawn from the Consolidated Fund (Article 114).",
        ],
        answer: "The vote on the demands for grants",
      },
      practiceSet: [
        { prompt: "Under which Article is the Annual Financial Statement laid before Parliament?", answer: "Article 112" },
        { prompt: "Which bill lets the government draw money from the Consolidated Fund of India?", answer: "The Appropriation Bill" },
        { prompt: "Since which year has the Union Budget been presented on 1 February?", answer: "2017" },
        { prompt: "Under the Union Budget 2025-26, up to what income was no income tax due in the new regime?", answer: "₹12 lakh" },
        { prompt: "Which House of Parliament votes on the demands for grants?", answer: "The Lok Sabha" },
      ],
      traps: [
        {
          title: "Taxes go in the Finance Bill, spending in the Appropriation Bill",
          body: "New tax rates are carried by the **Finance Bill**. The **Appropriation Bill** only allows money to be drawn for spending; it changes no tax.",
        },
        {
          title: "The financial year ends on 31 March",
          body: "India's financial year is **1 April to 31 March**, not the calendar year. A blank after 1 April wants **31 March**.",
        },
        {
          title: "₹2 crore is the loan, 5 lakh is the number of people",
          body: "The 2025-26 term loan scheme offers loans of up to **₹2 crore** each, to **5 lakh** first-time women, SC and ST entrepreneurs.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslxmbbu-tax",
      name: "Tax reform committees and the taxes GST replaced",
      intuition:
        "India's tax system was rebuilt in steps: a committee in 1991, a task force in 2002, and finally GST in 2017. SSC asks who chaired which panel, and whether a tax that GST swallowed was the Centre's or a state's.",
      definition:
        "Committees:\n" +
        "- **Tax Reforms Committee** (1991): chaired by **Raja J. Chelliah**. It asked for fewer and lower tax rates, a wider tax base and simpler rules. Manmohan Singh, then Finance Minister, set it up.\n" +
        "- **Task Force on direct and indirect taxes** (set up in **2002**, the year **2002-03**): chaired by **Vijay Kelkar**. Kelkar also chaired the **Thirteenth Finance Commission**.\n" +
        "- The **Fifteenth Finance Commission** was chaired by **N.K. Singh** and the **Sixteenth** by **Arvind Panagariya**.\n\n" +
        "**GST** came through the **101st Constitutional Amendment Act (2016)** and began on **1 July 2017**. The **GST Council** (Article 279A) is chaired by the **Union Finance Minister**.\n" +
        "- **Central** taxes it replaced: central excise duty, service tax, the additional customs duties (CVD and SAD) and central sales tax.\n" +
        "- **State** taxes it replaced: VAT, **entertainment tax** (except where local bodies levy it), **entry tax**, luxury tax, purchase tax and octroi.\n" +
        "- Still **outside GST**: alcohol for drinking, petrol, diesel, aviation fuel, crude oil and natural gas, stamp duty and electricity duty.",
      table: {
        columns: ["Committee or law", "Year", "Fact"],
        rows: [
          { cells: ["Tax Reforms Committee", "1991", "Chaired by Raja J. Chelliah"], pyqExampleId: "22499e28-1eae-49db-9e0e-ef3f8f24cae5" },
          { cells: ["Task Force on direct and indirect taxes", "2002 (2002-03)", "Chaired by Vijay Kelkar"], pyqExampleId: "547b3db6-2f13-4f8d-a65e-dcf68af4b4f3" },
          { cells: ["101st Constitutional Amendment Act", "2016", "Made GST possible"] },
          { cells: ["GST begins", "1 July 2017", "GST Council chaired by the Union Finance Minister"] },
        ],
      },
      pyqExampleId: "612cf87c-287c-4847-bf15-4ac9425cc0bd",
      selfCheckExample: {
        prompt: "Sort these taxes that GST replaced into central and state taxes: service tax, VAT, luxury tax, central excise duty.",
        steps: [
          "Service tax and central excise duty were levied by the Centre.",
          "VAT and luxury tax were levied by the states.",
        ],
        answer: "Central: service tax, central excise duty. State: VAT, luxury tax",
      },
      practiceSet: [
        { prompt: "Who chaired the Fifteenth Finance Commission?", answer: "N.K. Singh" },
        { prompt: "Which constitutional amendment act made GST possible?", answer: "The 101st Amendment Act, 2016" },
        { prompt: "Who chairs the GST Council?", answer: "The Union Finance Minister" },
        { prompt: "Was service tax a central tax or a state tax before GST?", answer: "A central tax" },
        { prompt: "Which Finance Commission did Vijay Kelkar chair?", answer: "The Thirteenth" },
      ],
      traps: [
        {
          title: "Chelliah in 1991, Kelkar in 2002",
          body: "The **1991** Tax Reforms Committee was chaired by **Raja J. Chelliah**. The **2002** task force on direct and indirect taxes was chaired by **Vijay Kelkar**.",
        },
        {
          title: "Entertainment tax and entry tax were state taxes",
          body: "Both were levied by the **states** and went into GST as state taxes. Neither was a central tax.",
        },
        {
          title: "The minister who appoints is not the chair",
          body: "Manmohan Singh, as Finance Minister, set up the 1991 committee. Its **chair** was Raja J. Chelliah, an economist.",
        },
      ],
    },
  ],
};
