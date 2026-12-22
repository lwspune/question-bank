import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_XMB_BUDGET_NOTE: SubtopicNote = {
  subtopicName: "Union Budget and Fiscal Policy",
  title: "Union Budget and Fiscal Policy",
  oneLineDefinition:
    "How the government uses taxes and spending, how the three budget deficits are worked out, what the FRBM Act of 2003 set out to do, and which committees shaped tax reform.",
  whyItMatters:
    "Six questions in the bank, four from the shifts of May 2026 and two from June. Four of the six are on the FRBM Act, and three of those ask nothing but the year it was enacted, with 2000, 2004 and 2005 among the decoys. Fix the Act's three dates in order and most of this page is safe marks.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rruxmbbu-policy",
      name: "Fiscal policy and the Union Budget",
      intuition:
        "A family plans its year by deciding what to earn, what to spend and how much to borrow. The government does the same thing for the country every February, and the plan it reads out is the Union Budget.",
      definition:
        "**Fiscal policy** is the government's use of **taxes, public spending and borrowing**. It is run by the **Government of India** through the Ministry of Finance, not by the RBI.\n\n" +
        "Its aims:\n" +
        "- **economic growth** and **stability** of prices,\n" +
        "- more **jobs**,\n" +
        "- a fairer **distribution of income**.\n\n" +
        "Two directions:\n" +
        "- **Expansionary**: spend more or tax less, to lift demand in a slowdown.\n" +
        "- **Contractionary**: spend less or tax more, to cool demand when prices race.\n\n" +
        "The **Union Budget** is the yearly plan of receipts and spending. The Constitution calls it the **Annual Financial Statement** (Article 112). Since 2017 it is presented on **1 February**, and the separate Railway Budget was merged into it in the same year.\n\n" +
        "Monetary policy is the other half of the pair: the **RBI** runs it with the repo rate, reserve ratios and Open Market Operations.",
      table: {
        columns: ["Point", "Fiscal policy", "Monetary policy"],
        rows: [
          { cells: ["Run by", "Government of India", "Reserve Bank of India"] },
          { cells: ["Main tools", "Taxes, spending, borrowing", "Repo rate, CRR, SLR, OMOs"] },
          { cells: ["Main aims", "Growth and stability, jobs, fair income", "Stable prices, steady credit"], pyqExampleId: "7538f419-e5db-432b-8e36-9775b7cc8011" },
          { cells: ["Announced in", "The Union Budget", "MPC meetings"] },
        ],
      },
      pyqExampleId: "7538f419-e5db-432b-8e36-9775b7cc8011",
      selfCheckExample: {
        prompt: "In a slowdown the government cuts income tax and raises spending on roads. Is this fiscal or monetary policy, and is it expansionary or contractionary?",
        steps: [
          "Taxes and public spending are the government's tools, so this is fiscal policy.",
          "Lower taxes and more spending put more money in people's hands, which lifts demand.",
        ],
        answer: "Fiscal policy, and it is expansionary.",
      },
      practiceSet: [
        { prompt: "Which article of the Constitution deals with the Annual Financial Statement?", answer: "Article 112" },
        { prompt: "Since which year has the Union Budget been presented on 1 February?", answer: "2017" },
        { prompt: "Name the three tools of fiscal policy.", answer: "Taxes, public spending and borrowing" },
        { prompt: "What kind of fiscal policy raises taxes to cool demand?", answer: "Contractionary fiscal policy" },
      ],
      traps: [
        {
          title: "A deficit is never the aim",
          body: "Fiscal policy aims at **growth, stability and jobs**. A bigger fiscal deficit or higher inflation may follow from a policy, but neither is ever its objective.",
        },
        {
          title: "The word budget is not in the Constitution",
          body: "The Constitution calls the budget the **Annual Financial Statement**, in **Article 112**. The word budget itself does not appear there.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruxmbbu-deficit",
      name: "The three budget deficits",
      intuition:
        "A deficit is the gap between what the government spends and what it earns. Which gap you measure depends on what you leave in or out: all spending, only day-to-day spending, or all spending minus the interest on old loans.",
      definition:
        "Receipts come in two kinds:\n" +
        "- **Revenue receipts**: taxes and non-tax income such as fees, dividends and interest earned.\n" +
        "- **Capital receipts**: borrowings, plus **non-debt** capital receipts such as disinvestment and recovered loans.\n\n" +
        "The three deficits:\n" +
        "- **Fiscal deficit**: total spending minus all receipts **except borrowings**. It equals what the government must borrow in the year.\n" +
        "- **Revenue deficit**: revenue spending minus revenue receipts. It shows borrowing used for day-to-day costs.\n" +
        "- **Primary deficit**: fiscal deficit minus **interest payments**. It shows the borrowing needed for this year's work alone.\n\n" +
        "Controlling the fiscal deficit was the main goal of the FRBM Act of 2003.\n\n" +
        "**Fast route:** if the fiscal deficit and the interest bill are given, the primary deficit is one subtraction. Never add borrowings to the receipts: that hides the very gap you are measuring.",
      formula: {
        label: "Budget deficits",
        latex:
          "\\text{FD} = \\text{TE} - (\\text{RR} + \\text{NDCR}),\\quad \\text{RD} = \\text{RE} - \\text{RR},\\quad \\text{PD} = \\text{FD} - \\text{IP}",
        symbols: [
          { symbol: "\\(\\text{FD}, \\text{RD}, \\text{PD}\\)", meaning: "fiscal, revenue and primary deficit" },
          { symbol: "\\(\\text{TE}\\)", meaning: "total expenditure, revenue plus capital" },
          { symbol: "\\(\\text{RE}\\)", meaning: "revenue expenditure" },
          { symbol: "\\(\\text{RR}\\)", meaning: "revenue receipts" },
          { symbol: "\\(\\text{NDCR}\\)", meaning: "non-debt capital receipts, such as disinvestment" },
          { symbol: "\\(\\text{IP}\\)", meaning: "interest payments" },
        ],
      },
      authoredExample: {
        prompt:
          "A government's revenue receipts are ₹30 lakh crore and its non-debt capital receipts ₹1 lakh crore. It spends ₹37 lakh crore on revenue account and ₹11 lakh crore on capital account, and its interest bill is ₹10 lakh crore. Find the fiscal, revenue and primary deficits.",
        steps: [
          "Total expenditure \\(= 37 + 11 = 48\\) lakh crore.",
          "Fiscal deficit \\(= 48 - (30 + 1) = 17\\) lakh crore.",
          "Revenue deficit \\(= 37 - 30 = 7\\) lakh crore.",
          "Primary deficit \\(= 17 - 10 = 7\\) lakh crore.",
        ],
        answer: "Fiscal deficit ₹17 lakh crore, revenue deficit ₹7 lakh crore, primary deficit ₹7 lakh crore.",
      },
      pyqExampleId: "b4be4e25-2d05-4065-83f1-14daeed39a5b",
      selfCheckExample: {
        prompt:
          "Total expenditure is ₹52 lakh crore, revenue receipts ₹35 lakh crore, non-debt capital receipts ₹3 lakh crore and interest payments ₹9 lakh crore. Find the fiscal deficit and the primary deficit.",
        steps: [
          "Fiscal deficit \\(= 52 - (35 + 3) = 14\\) lakh crore.",
          "Primary deficit \\(= 14 - 9 = 5\\) lakh crore.",
        ],
        answer: "Fiscal deficit ₹14 lakh crore, primary deficit ₹5 lakh crore.",
      },
      practiceSet: [
        { prompt: "The fiscal deficit is ₹15 lakh crore and interest payments are ₹11 lakh crore. Find the primary deficit.", answer: "₹4 lakh crore" },
        { prompt: "Revenue expenditure is ₹28 lakh crore and revenue receipts are ₹24 lakh crore. Find the revenue deficit.", answer: "₹4 lakh crore" },
        { prompt: "Which deficit equals the government's total borrowing need for the year?", answer: "The fiscal deficit" },
        { prompt: "Is money from disinvestment a debt or a non-debt capital receipt?", answer: "A non-debt capital receipt" },
      ],
      traps: [
        {
          title: "Borrowings stay out of the receipts",
          body: "The fiscal deficit **is** the borrowing. Count only revenue receipts and **non-debt** capital receipts against spending; adding loans would make the gap vanish.",
        },
        {
          title: "Primary deficit removes interest, not capital spending",
          body: "Primary deficit = fiscal deficit **minus interest payments**. Taking away capital spending instead gives no standard measure.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruxmbbu-frbm",
      name: "The FRBM Act, 2003",
      intuition:
        "The FRBM Act is a promise the government wrote into law: to stop borrowing for everyday costs and to keep total borrowing within a fixed share of the economy. Three dates, three steps: a Bill, an Act, then the rules.",
      definition:
        "The **Fiscal Responsibility and Budget Management Act**:\n" +
        "- Brought to Parliament as a **Bill in 2000**.\n" +
        "- **Enacted in 2003** (it received assent in August 2003).\n" +
        "- Its rules came **into force in July 2004**.\n\n" +
        "What it set out to do:\n" +
        "- bring the **fiscal deficit down to 3 per cent of GDP**,\n" +
        "- **remove the revenue deficit** altogether,\n" +
        "- make the Union government report its finances openly and plan them over several years.\n\n" +
        "In 2016 the **N. K. Singh Committee** was set up to review the Act; it proposed a combined debt target of **60 per cent of GDP** for the Centre and the states.",
      table: {
        columns: ["Step", "Year"],
        rows: [
          { cells: ["FRBM Bill introduced", "2000"] },
          { cells: ["FRBM Act enacted", "2003"], pyqExampleId: "bf140c38-14fa-493b-8780-ea4f7d6ec5e9" },
          { cells: ["FRBM rules came into force", "2004"] },
          { cells: ["N. K. Singh review committee set up", "2016"] },
        ],
      },
      pyqExampleId: "bf140c38-14fa-493b-8780-ea4f7d6ec5e9",
      selfCheckExample: {
        prompt: "Put these in order with their years: the FRBM rules came into force, the FRBM Bill was introduced, the FRBM Act was enacted.",
        steps: [
          "A law begins as a Bill: the FRBM Bill came in 2000.",
          "Parliament passed it and it became an Act in 2003.",
          "The rules under the Act took effect in 2004.",
        ],
        answer: "Bill 2000, Act 2003, rules in force 2004.",
      },
      practiceSet: [
        { prompt: "What fiscal deficit target, as a share of GDP, did the FRBM framework set?", answer: "3 per cent of GDP" },
        { prompt: "Which deficit did the FRBM Act aim to remove fully?", answer: "The revenue deficit" },
        { prompt: "Which committee was set up in 2016 to review the FRBM Act?", answer: "The N. K. Singh Committee" },
        { prompt: "In which year did the FRBM rules come into force?", answer: "2004" },
      ],
      traps: [
        {
          title: "Enacted in 2003, in force in 2004",
          body: "Asked when the Act was **enacted** or **passed**, answer **2003**. The year **2004** is when its rules took effect, and it is the most common wrong choice.",
        },
        {
          title: "FRBM is about deficits, not growth targets",
          body: "The Act's goal is **fiscal discipline**: lower fiscal and revenue deficits. It does not set a GDP growth rate, subsidy level or tax rate.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruxmbbu-committees",
      name: "Committees on tax and finance",
      intuition:
        "Each big reform since 1991 began with a committee report, and each committee had one field. Match the chair to the field and the question answers itself.",
      definition:
        "Committees to pair with their field:\n" +
        "- **Raja Chelliah** (Tax Reforms Committee, 1991): the first big plan for simpler, lower taxes.\n" +
        "- **Vijay Kelkar** (task forces of 2002 on direct and indirect taxes; the 2004 task force first proposed a nationwide **GST**).\n" +
        "- **M. Narasimham** (1991 and 1998): banking and the financial sector.\n" +
        "- **R. N. Malhotra** (1993): the insurance sector.\n" +
        "- **C. Rangarajan** (1993): the balance of payments, and disinvestment in public sector units.\n\n" +
        "**GST** came into force on **1 July 2017**, under the **101st Constitutional Amendment Act, 2016**. It is an **indirect** tax; income tax and corporation tax are **direct** taxes.\n\n" +
        "**Speed move:** in a \"which committee dealt with taxes\" question, strike the committees whose field you know is banking (Narasimham) or insurance (Malhotra) first.",
      table: {
        columns: ["Committee", "Year", "Field"],
        rows: [
          { cells: ["Raja Chelliah", "1991", "Tax reforms"] },
          { cells: ["Vijay Kelkar", "2002 and 2004", "Direct and indirect taxes, GST"], pyqExampleId: "baaa5bb4-6939-4023-919d-4740e0e66efb" },
          { cells: ["M. Narasimham", "1991 and 1998", "Banking"] },
          { cells: ["R. N. Malhotra", "1993", "Insurance"] },
          { cells: ["C. Rangarajan", "1993", "Balance of payments, disinvestment"] },
        ],
      },
      pyqExampleId: "baaa5bb4-6939-4023-919d-4740e0e66efb",
      selfCheckExample: {
        prompt: "On what date did GST come into force in India, and which constitutional amendment made way for it?",
        steps: [
          "The 101st Constitutional Amendment Act was passed in 2016.",
          "GST itself started a year later, on 1 July 2017.",
        ],
        answer: "1 July 2017, under the 101st Constitutional Amendment Act, 2016.",
      },
      practiceSet: [
        { prompt: "Which committee of 1991 is known as the Tax Reforms Committee?", answer: "The Raja Chelliah Committee" },
        { prompt: "Which committees of 1991 and 1998 dealt with banking reforms?", answer: "The Narasimham Committees" },
        { prompt: "Which committee of 1993 dealt with the insurance sector?", answer: "The R. N. Malhotra Committee" },
        { prompt: "Is GST a direct tax or an indirect tax?", answer: "An indirect tax" },
      ],
      traps: [
        {
          title: "Narasimham is banking, Malhotra is insurance",
          body: "Both reported in the 1990s reform years, so they are easy to mix. **Narasimham** looked at **banks**, **Malhotra** at **insurance**; neither is a tax committee.",
        },
      ],
    },
  ],
};
