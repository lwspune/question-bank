import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BS_FM_STRUCTURE_NOTE: SubtopicNote = {
  subtopicName: "Capital Structure and Its Factors",
  title: "Capital Structure and Its Factors",
  oneLineDefinition:
    "The mix of debt and equity, how debt can raise earnings per share, and the factors that decide the right mix.",
  whyItMatters:
    "This page has 7 questions from 2023, 2024 and 2026, 3 EASY and 4 MODERATE. Five of them came in 2026, most from one case about a family food business taking a loan.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetsfm-structure",
      name: "Capital structure and financial leverage",
      intuition:
        "A firm's long-term money comes from owners (equity) and lenders (debt). Debt costs less but must be repaid on time, so the right mix balances cost against risk.",
      definition:
        "- **Capital structure** is the **mix of owners' funds (equity) and borrowed funds (debt)**.\n" +
        "- **Debt** is **cheaper** than equity, partly because interest is tax-deductible, but it is **more risky** for the business, because the **payment of interest and the return of principal are obligatory**. Equity carries no such obligation.\n" +
        "- **Financial leverage** is the proportion of debt in the total capital: a higher share of debt means higher financial risk.\n" +
        "- **Trading on equity:** using fixed-cost debt to increase the **earnings per share (EPS)** of equity shareholders. It works only when the **return on investment is higher than the rate of interest** on debt; if not, EPS falls.",
      table: {
        columns: ["", "Debt", "Equity"],
        rows: [
          { cells: ["Cost", "Lower", "Higher"] },
          { cells: ["Risk to the firm", "Higher", "Lower"] },
          { cells: ["Payment", "Interest and repayment obligatory", "Dividend not obligatory"] },
          { cells: ["Control", "Not diluted", "Diluted by new shares"] },
        ],
      },
      selfCheckExample: {
        prompt: "A firm earns a return of 9% on its investment and can borrow at 12%. Should it raise more debt to increase its EPS?",
        steps: ["Trading on equity works only when ROI is higher than the interest rate.", "Here ROI (9%) is below the interest rate (12%)."],
        answer: "No: more debt would lower its EPS",
      },
      practiceSet: [
        { prompt: "What is the mix of debt and equity in a firm called?", answer: "Its capital structure" },
        { prompt: "When does trading on equity raise EPS?", answer: "When the return on investment is higher than the rate of interest" },
        { prompt: "Why is debt riskier for a business than equity?", answer: "Interest and the return of principal must be paid" },
      ],
      pyqExampleId: "b9753e90-c49f-4a57-8dba-d9d27d11fbd1",
      traps: [
        {
          title: "Leverage cuts both ways",
          body: "Debt raises EPS when returns are high, but lowers it when returns fall below the interest rate.",
        },
        {
          title: "More debt, more financial risk",
          body: "As the share of debt rises, so does the risk that the firm cannot meet its fixed payments.",
        },
        {
          title: "Lenders do not vote",
          body: "Borrowing does not give lenders a say in management, so debt does not dilute the owners' control.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetsfm-factors",
      name: "Factors affecting the choice of capital structure",
      intuition:
        "Whether to borrow or to issue shares depends on whether the firm can carry fixed payments, what each source costs, and what the owners and the market will accept.",
      definition:
        "- **Cash flow position:** debt needs fixed cash payments of interest and principal; a firm with a **weak cash flow** may fail to meet them, and should prefer equity.\n" +
        "- **Interest coverage ratio** and **debt service coverage ratio:** the more times earnings cover the fixed charges, the more debt the firm can take.\n" +
        "- **Return on investment:** a high ROI favours debt through trading on equity.\n" +
        "- **Cost of debt** and **cost of equity**; **tax rate**: interest is tax-deductible, so a **higher tax rate makes debt cheaper**.\n" +
        "- **Floatation costs:** the cost of **raising** funds, such as the expenses of a public issue; a loan from a financial institution usually costs less to raise.\n" +
        "- **Risk consideration:** total risk is business risk plus financial risk; a firm with high **fixed operating costs** already has high business risk and should borrow less.\n" +
        "- **Flexibility**, **control** (debt does not dilute control; new equity may), **regulatory framework**, **stock market conditions** (a bullish market makes equity easier to issue) and **capital structure of other companies**.",
      table: {
        columns: ["Factor", "Favours"],
        rows: [
          { cells: ["Strong cash flow", "Debt"] },
          { cells: ["High tax rate", "Debt"] },
          { cells: ["Wish to keep control", "Debt"] },
          { cells: ["High business risk", "Equity"] },
          { cells: ["Bullish stock market", "Equity"] },
        ],
      },
      selfCheckExample: {
        prompt: "A company's earnings before interest and tax are many times its interest charges. Can it safely take more debt?",
        steps: ["A high interest coverage ratio means earnings easily cover interest."],
        answer: "Yes: its interest coverage ratio is high",
      },
      practiceSet: [
        { prompt: "What is the cost of raising funds called?", answer: "Floatation cost" },
        { prompt: "Does a rise in the tax rate make debt cheaper or costlier?", answer: "Cheaper" },
        { prompt: "Name two coverage ratios used in choosing capital structure.", answer: "Interest coverage ratio and debt service coverage ratio" },
      ],
      pyqExampleId: "e0903262-850c-45fe-ac22-a553ae6ad69b",
      traps: [
        {
          title: "Floatation cost is the cost of raising",
          body: "Floatation cost is what it costs to raise the funds, such as issue expenses; it is not the interest or dividend paid on them.",
        },
        {
          title: "High returns favour debt",
          body: "A firm whose return on investment is well above the interest rate can use more debt to raise its EPS.",
        },
        {
          title: "Control favours debt",
          body: "Owners who fear losing control prefer debt, because a new issue of shares may bring in new voting shareholders.",
        },
        {
          title: "Look at what others do",
          body: "Firms also compare their debt-equity mix with that of other companies in the same industry.",
        },
      ],
    },
  ],
};
