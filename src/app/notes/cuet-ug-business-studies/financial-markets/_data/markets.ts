import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BS_FK_MARKETS_NOTE: SubtopicNote = {
  subtopicName: "Money Market and Capital Market",
  title: "Money Market and Capital Market",
  oneLineDefinition:
    "What a financial market does, the instruments of the money market, and how companies raise money in the primary capital market.",
  whyItMatters:
    "This page has 7 questions from 2023, 2024 and 2026, 6 EASY and 1 MODERATE. The money market instruments and the methods of floating new issues are the favourites.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetsfk-money",
      name: "The money market and its instruments",
      intuition:
        "The money market deals in short-term funds, lent and borrowed for a day to a year. Because its instruments mature quickly, they can be turned into cash easily.",
      definition:
        "- **Money market:** the market for **short-term funds**, with instruments maturing in **up to one year**. It enjoys a **higher degree of liquidity** than the capital market. Its main participants are the RBI, commercial banks, non-banking finance companies, state governments and large companies.\n" +
        "- **Treasury bill:** a short-term borrowing instrument of the **Government of India**, issued by the **RBI on behalf of the Central Government**, maturing **within one year**. It is issued at a discount and repaid at par, so it is also called a **zero coupon bond**. The minimum amount is **₹25,000** and multiples thereof.\n" +
        "- **Commercial paper:** a **short-term, unsecured promissory note**, negotiable and transferable by endorsement, issued by large and creditworthy companies.\n" +
        "- **Call money:** short-term finance repayable on demand, with a maturity of one to fifteen days.\n" +
        "- **Certificate of deposit:** an unsecured, negotiable instrument in bearer form issued by commercial banks and financial institutions to **mobilise large amounts of money for short periods**.\n" +
        "- **Commercial bill:** a bill of exchange used to finance the credit sales of firms.",
      table: {
        columns: ["", "Money market", "Capital market"],
        rows: [
          { cells: ["Funds", "Short term, up to one year", "Medium and long term"] },
          { cells: ["Liquidity", "High", "Lower"] },
          { cells: ["Safety", "Safer", "Riskier"] },
          { cells: ["Participants", "Banks, RBI, large firms", "Individuals and institutions too"] },
        ],
      },
      selfCheckExample: {
        prompt: "A company sells goods on three months' credit and draws a bill of exchange on the buyer, which it then discounts with its bank. Which money market instrument is this?",
        steps: ["A bill of exchange used to finance credit sales."],
        answer: "A commercial bill",
      },
      practiceSet: [
        { prompt: "Who issues treasury bills, and on whose behalf?", answer: "The RBI, on behalf of the Central Government" },
        { prompt: "Is a commercial paper secured or unsecured?", answer: "Unsecured" },
        { prompt: "Which market has the higher liquidity: money or capital?", answer: "The money market" },
      ],
      pyqExampleId: "72d505d3-99b6-428d-bdd8-9502aa28d5b5",
      traps: [
        {
          title: "Within one year",
          body: "Every money market instrument matures within a year; anything longer belongs to the capital market.",
        },
        {
          title: "The central government borrows through treasury bills",
          body: "Treasury bills are issued by the RBI on behalf of the Central Government, not by state governments.",
        },
        {
          title: "A commercial bill is not a commercial paper",
          body: "A commercial bill is a bill of exchange from a credit sale; a commercial paper is a promissory note issued to raise funds.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetsfk-capital",
      name: "Financial market functions and the primary market",
      intuition:
        "A financial market links savers with those who need money. In its primary part, companies sell new securities; in its secondary part, investors trade existing ones.",
      definition:
        "- **Functions of a financial market:** **mobilisation of savings** and channelling them into the most productive uses; **facilitating price discovery**; **providing liquidity** to financial assets (holders can readily sell them); and **reducing the cost of transactions**.\n" +
        "- **Capital market:** the market for **medium and long-term funds**. It has a **primary market** (new issues) and a **secondary market** (existing securities).\n" +
        "- **Methods of floatation in the primary market:** **offer through prospectus** (inviting the public to subscribe through a prospectus); **offer for sale**; **private placement** (allotment to **institutional investors** and selected individuals); **rights issue** (new shares offered first to **existing shareholders** in proportion to their holding); and **e-IPOs** (an issue offered through the **online system of the stock exchange**).\n" +
        "- **IPO** stands for **Initial Public Offer**: a company's first offer of its securities to the public.",
      table: {
        columns: ["Method", "Sold to"],
        rows: [
          { cells: ["Offer through prospectus", "The public directly"] },
          { cells: ["Private placement", "Institutional investors and selected individuals"] },
          { cells: ["Rights issue", "Existing shareholders"] },
          { cells: ["e-IPO", "The public, through the exchange's online system"] },
        ],
      },
      selfCheckExample: {
        prompt: "A company offers its existing shareholders one new share for every four they hold, before any outsider can apply. Which method is this?",
        steps: ["New shares go first to existing shareholders in proportion to their holding."],
        answer: "A rights issue",
      },
      practiceSet: [
        { prompt: "Which function of a financial market helps fix the price of securities?", answer: "Price discovery" },
        { prompt: "Which method allots securities to institutional investors?", answer: "Private placement" },
        { prompt: "Are new issues sold in the primary or the secondary market?", answer: "The primary market" },
      ],
      pyqExampleId: "221a88b6-205f-46e4-a43a-9329f0dc4765",
      traps: [
        {
          title: "Price discovery is a market function",
          body: "The price of a security is found by the interaction of buyers and sellers in the market, which is the price discovery function.",
        },
        {
          title: "Liquidity means easy selling",
          body: "Providing liquidity means an investor can readily turn a financial asset into cash; it is not about lowering costs.",
        },
        {
          title: "Primary is new, secondary is existing",
          body: "The primary market raises new money for the company; the secondary market only moves existing securities between investors.",
        },
      ],
    },
  ],
};
