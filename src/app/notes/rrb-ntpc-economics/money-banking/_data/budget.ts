import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_XMB_BUDGET_NOTE: SubtopicNote = {
  subtopicName: "Budget, Fiscal Policy and Taxation",
  title: "Budget, Fiscal Policy and Taxation",
  oneLineDefinition:
    "How the government's deficits are measured and capped, which fiscal policy suits a slump or a boom, what the Union Budget 2025-26 announced, and how India's taxes are grouped and were reformed.",
  whyItMatters:
    "Eight questions in the bank: two on deficits and the FRBM limits, two on which fiscal policy to use and what holds it back, three on the Union Budget 2025-26, and one on tax reform after 1991.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbxmbbu-deficit",
      name: "Deficits and the FRBM limits",
      intuition:
        "A deficit is a gap between what the government spends and what it takes in. Different deficits compare different totals. The fiscal deficit is the one that matters most, because it is exactly the amount the government has to borrow in the year.",
      definition:
        "The three deficits:\n" +
        "- **Revenue deficit** = revenue expenditure minus revenue receipts. It shows borrowing to pay for day-to-day spending such as salaries and interest.\n" +
        "- **Fiscal deficit** = total expenditure minus all receipts **except borrowing** (revenue receipts plus non-debt capital receipts such as loan repayments and disinvestment). It equals the year's **borrowing**.\n" +
        "- **Primary deficit** = fiscal deficit minus **interest payments**. It shows how much of the borrowing is for this year's needs, not for old debt.\n\n" +
        "Keeping deficits in check:\n" +
        "- After the **1991** crisis the reforms aimed at **fiscal consolidation**: cutting the fiscal deficit, and with it inflation, through tax reform and control of spending.\n" +
        "- The **FRBM Act, 2003** (Fiscal Responsibility and Budget Management) set limits on the Centre's deficits and debt, with a fiscal deficit goal of **3% of GDP**. The states follow their own fiscal responsibility laws.\n" +
        "- The **N. K. Singh Committee** (2017) suggested a general government debt limit of **60% of GDP**: 40% for the Centre and 20% for the states.\n" +
        "- A deficit is usually quoted as a **share of GDP**: deficit divided by GDP, times 100.",
      formula: {
        latex: "\\text{Fiscal deficit} = \\text{Total expenditure}-(\\text{Revenue receipts} + \\text{Non-debt capital receipts})",
        label: "Fiscal deficit",
        symbols: [
          { symbol: "Total expenditure", meaning: "Revenue spending plus capital spending" },
          { symbol: "Non-debt capital receipts", meaning: "Capital receipts that are not borrowing, such as loan recoveries and disinvestment" },
        ],
      },
      authoredExample: {
        prompt: "In a year a government spends ₹520 thousand crore in all, of which ₹430 thousand crore is revenue expenditure. Its revenue receipts are ₹360 thousand crore and its non-debt capital receipts ₹20 thousand crore. It pays ₹90 thousand crore in interest. Find the revenue, fiscal and primary deficits.",
        steps: [
          "Revenue deficit = 430 minus 360 = ₹70 thousand crore.",
          "Receipts other than borrowing = 360 + 20 = ₹380 thousand crore.",
          "Fiscal deficit = 520 minus 380 = ₹140 thousand crore. This is what the government borrows.",
          "Primary deficit = 140 minus 90 = ₹50 thousand crore.",
        ],
        answer: "Revenue deficit ₹70 thousand crore, fiscal deficit ₹140 thousand crore, primary deficit ₹50 thousand crore",
      },
      pyqExampleId: "c790d183-1803-4236-8075-86288fac3239",
      selfCheckExample: {
        prompt: "A state's fiscal deficit is ₹75,000 crore and it pays ₹48,000 crore as interest on past loans. What is its primary deficit?",
        steps: [
          "Primary deficit = fiscal deficit minus interest payments.",
          "75,000 minus 48,000 = 27,000.",
        ],
        answer: "₹27,000 crore",
      },
      practiceSet: [
        { prompt: "A government's revenue expenditure is ₹640 crore and its revenue receipts are ₹590 crore. What is its revenue deficit?", answer: "₹50 crore" },
        { prompt: "A government's total expenditure is ₹1,250 crore and its receipts other than borrowing are ₹1,000 crore. What is its fiscal deficit?", answer: "₹250 crore" },
        { prompt: "What is the fiscal deficit minus interest payments called?", answer: "The primary deficit" },
        { prompt: "Which Act of 2003 sets limits on the Centre's deficits and debt?", answer: "The FRBM Act (Fiscal Responsibility and Budget Management Act)" },
        { prompt: "What fiscal deficit, as a share of GDP, did the FRBM Act set as the Centre's goal?", answer: "3% of GDP" },
      ],
      traps: [
        {
          title: "The fiscal deficit is the borrowing",
          body: "The **fiscal deficit** equals the money the government must **borrow** in the year. The gap between revenue spending and revenue income is the **revenue deficit**, a smaller and different number.",
        },
        {
          title: "Primary deficit takes away interest only",
          body: "To get the primary deficit, subtract only this year's **interest payments** from the fiscal deficit. Do not subtract the whole old debt or the loan repayments.",
        },
        {
          title: "FRBM is a fiscal law",
          body: "Debt and borrowing limits for the Centre and the states come from the **FRBM** framework. GST is a tax, monetary policy belongs to the RBI, and NITI Aayog is a policy think tank.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbxmbbu-stance",
      name: "Expansionary and contractionary fiscal policy",
      intuition:
        "Fiscal policy is the government using its own taxes and spending to steer the economy. In a slump it spends more or taxes less to lift demand. When prices are racing it does the reverse to cool demand.",
      definition:
        "- **Fiscal policy**: the government's use of **taxes, spending and borrowing**. In India it is made by the **Ministry of Finance**, mainly through the budget. **Monetary policy** is made by the **RBI**.\n" +
        "- **Expansionary**: **raise** spending and **cut** taxes, used in a **recession**.\n" +
        "- **Contractionary**: **cut** spending and **raise** taxes, used against **inflation**.\n" +
        "- **Neutral**: spending roughly matches revenue, so the budget neither lifts nor cools demand.\n" +
        "- **Limits of extra spending**: if output cannot rise as fast as demand, the result is **inflation**. Heavy borrowing can push up interest rates and squeeze private investment (**crowding out**), and it adds to the debt and its interest.\n" +
        "- **Stagflation** is rising prices together with stagnant output, as after the oil shocks of the 1970s.\n" +
        "- **John Maynard Keynes** argued in his General Theory (1936) that government spending can pull an economy out of a slump.",
      table: {
        columns: ["Situation", "Policy", "What the government does"],
        rows: [
          { cells: ["Recession, low demand", "Expansionary", "Spends more, cuts taxes"] },
          { cells: ["High inflation, demand too strong", "Contractionary", "Spends less, raises taxes"] },
          { cells: ["Steady growth", "Neutral", "Keeps spending close to revenue"] },
          { cells: ["Spending outruns supply", "Limit reached", "Extra spending only raises prices"], pyqExampleId: "47b54f94-53ba-40eb-ae1e-4bce83e1c7e6" },
        ],
      },
      pyqExampleId: "a503b515-19a7-4d90-abc9-3e4d09e527b6",
      selfCheckExample: {
        prompt: "Prices are rising at 9% a year and buyers want more goods than firms can make. Should the government raise or cut its spending, and what is that policy called?",
        steps: [
          "Demand is already running ahead of supply, so it must be cooled.",
          "Cutting spending, or raising taxes, takes demand out of the economy.",
        ],
        answer: "Cut spending: contractionary fiscal policy",
      },
      practiceSet: [
        { prompt: "Which body makes fiscal policy in India: the RBI or the Ministry of Finance?", answer: "The Ministry of Finance" },
        { prompt: "What are rising prices together with stagnant output called?", answer: "Stagflation" },
        { prompt: "What is it called when heavy government borrowing raises interest rates and reduces private investment?", answer: "Crowding out" },
        { prompt: "Which economist argued in 1936 that government spending can lift an economy out of a slump?", answer: "John Maynard Keynes" },
        { prompt: "Under contractionary fiscal policy, do taxes go up or down?", answer: "Up" },
      ],
      traps: [
        {
          title: "A recession needs expansion",
          body: "In a **recession** the government spends more and taxes less: **expansionary** policy. Contractionary policy would deepen the slump; it is meant for inflation.",
        },
        {
          title: "Repo is monetary, taxes are fiscal",
          body: "Changing the **repo rate** or CRR is **monetary** policy, done by the RBI. Changing **taxes or government spending** is **fiscal** policy, done by the government.",
        },
        {
          title: "The usual limit is inflation",
          body: "The main limit on spending more is that prices rise when supply cannot keep up. Stagflation means prices rising while output stalls, and it is not the normal result of extra government spending.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbxmbbu-union",
      name: "The Union Budget 2025-26",
      intuition:
        "The Union Budget is the Centre's yearly plan of income and spending. Three questions in the bank ask the headline figures of the budget presented in February 2025, so learn each figure with its year.",
      definition:
        "- The Constitution does not use the word budget: **Article 112** calls it the **Annual Financial Statement**.\n" +
        "- Since **2017** the budget has been presented on **1 February**, and the separate **Railway Budget** was merged into it that year.\n" +
        "- **Capital expenditure (capex)** is spending that creates assets, such as roads, railway lines and ports. Salaries, pensions and interest are revenue expenditure.\n" +
        "- The **Union Budget 2025-26** was presented on **1 February 2025** by Finance Minister **Nirmala Sitharaman**.\n" +
        "- **FDI in insurance**: first allowed at **26%** (2000), raised to **49%** (2015), to **74%** (2021), and in the 2025-26 budget proposed at **100%** for companies that invest their entire premium in India.",
      table: {
        columns: ["Item in the Union Budget 2025-26", "Figure"],
        rows: [
          { cells: ["Date presented", "1 February 2025"] },
          { cells: ["Capital expenditure", "₹11.21 lakh crore, about 3.1% of GDP"], pyqExampleId: "93d10d8f-266f-4bba-80e8-da86aa8a58c3" },
          { cells: ["Fiscal deficit target", "4.4% of GDP"] },
          { cells: ["FDI limit in insurance", "Raised from 74% to 100%"], pyqExampleId: "bb67f3bd-a271-420e-b223-33d846e1941c" },
          { cells: ["Income tax, new regime", "No tax on income up to ₹12 lakh"] },
        ],
      },
      pyqExampleId: "a18c1122-8e0b-42d9-a967-0143077a6889",
      selfCheckExample: {
        prompt: "In one year a government pays its clerks' salaries and also builds a new railway line. Which of the two is capital expenditure?",
        steps: [
          "Capital expenditure creates an asset that lasts.",
          "A railway line is such an asset; salaries are used up within the year.",
        ],
        answer: "Building the railway line",
      },
      practiceSet: [
        { prompt: "Which article of the Constitution names the Annual Financial Statement?", answer: "Article 112" },
        { prompt: "Since which year has the Union Budget been presented on 1 February?", answer: "2017" },
        { prompt: "Which separate budget was merged into the Union Budget in 2017?", answer: "The Railway Budget" },
        { prompt: "What fiscal deficit target, as a share of GDP, did the Union Budget 2025-26 set?", answer: "4.4% of GDP" },
        { prompt: "Under the new income tax regime announced in the Union Budget 2025-26, up to what income is no tax payable?", answer: "₹12 lakh" },
      ],
      traps: [
        {
          title: "Capex was about ₹11 lakh crore",
          body: "The 2025-26 budget put capital expenditure at **₹11.21 lakh crore**, a little above the ₹11.11 lakh crore budgeted for 2024-25. ₹10 lakh crore was the figure of the 2023-24 budget.",
        },
        {
          title: "Insurance FDI went from 74% to 100%",
          body: "The 2025-26 budget took the cap from **74%** to **100%**. The 26% to 49% step was in 2015 and the 49% to 74% step in 2021.",
        },
        {
          title: "Budget is not the Constitution's word",
          body: "The word budget does not appear in the Constitution. **Article 112** calls the yearly statement of the Centre's income and spending the **Annual Financial Statement**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbxmbbu-taxes",
      name: "Direct and indirect taxes and their reform",
      intuition:
        "A direct tax is paid by the person it falls on, such as income tax. An indirect tax is collected from a seller who passes it on to the buyer in the price, such as GST. Since 1991 India has cut rates, widened the base and dropped several small direct taxes.",
      definition:
        "- **Direct tax**: the burden stays with the payer. Income tax and corporation tax.\n" +
        "- **Indirect tax**: the burden is passed on to the buyer. GST and customs duty.\n" +
        "- A **progressive** tax takes a larger share as income rises; a **regressive** one takes a larger share from the poor.\n" +
        "- **Tax Reforms Committee (1991)**, chaired by **Raja J. Chelliah**: lower rates, a wider base, and **wealth tax abolished on productive assets** such as shares and deposits, kept only on unproductive ones such as jewellery and luxury cars.\n" +
        "- **Wealth tax** was abolished altogether in the **2015-16** budget. **Estate duty** went in **1985** and **gift tax** in **1998**.\n" +
        "- **GST** began on **1 July 2017**, after the **101st Amendment** (2016). The **GST Council** is under **Article 279A** and is chaired by the Union Finance Minister.\n" +
        "- The **Finance Commission** (Article 280) is set up every five years to share taxes between the Centre and the states.",
      table: {
        columns: ["Tax", "Kind", "Fact to know"],
        rows: [
          { cells: ["Income tax", "Direct", "Paid by the person who earns"] },
          { cells: ["Corporation tax", "Direct", "On company profits"] },
          { cells: ["Wealth tax", "Direct", "Abolished in the 2015-16 budget"] },
          { cells: ["Estate duty", "Direct", "Abolished in 1985"] },
          { cells: ["Gift tax", "Direct", "Abolished in 1998"] },
          { cells: ["GST", "Indirect", "From 1 July 2017"] },
          { cells: ["Customs duty", "Indirect", "On goods brought into India"] },
        ],
      },
      pyqExampleId: "e02f2c7f-a63c-4470-b53b-e4f18101429d",
      selfCheckExample: {
        prompt: "A shopkeeper adds GST to a bill and the customer pays it with the price. Is GST a direct or an indirect tax, and why?",
        steps: [
          "The shopkeeper pays the tax to the government.",
          "But the burden has moved to the customer through the price.",
        ],
        answer: "Indirect, because its burden is passed on to the buyer",
      },
      practiceSet: [
        { prompt: "Who chaired India's Tax Reforms Committee of 1991?", answer: "Raja J. Chelliah" },
        { prompt: "On which date did GST begin in India?", answer: "1 July 2017" },
        { prompt: "Which article of the Constitution provides for the GST Council?", answer: "Article 279A" },
        { prompt: "In which year was estate duty abolished in India?", answer: "1985" },
        { prompt: "Is corporation tax a direct or an indirect tax?", answer: "Direct" },
        { prompt: "Which article of the Constitution provides for the Finance Commission?", answer: "Article 280" },
      ],
      traps: [
        {
          title: "Wealth tax went in two steps",
          body: "The **1991** Chelliah Committee asked for wealth tax to go on **productive** assets and stay on unproductive ones. It was abolished **altogether** only in the **2015-16** budget.",
        },
        {
          title: "Customs is indirect",
          body: "The importer pays **customs duty**, but adds it to the selling price, so the buyer bears it. That makes it an **indirect** tax, like GST.",
        },
      ],
    },
  ],
};
