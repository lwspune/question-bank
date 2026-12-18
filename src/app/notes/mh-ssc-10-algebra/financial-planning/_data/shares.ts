import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_AL_FP_SHARES_NOTE: SubtopicNote = {
  subtopicName: "Shares — Face Value, Market Value, Brokerage",
  title: "Shares, Brokerage and Mutual Funds",
  oneLineDefinition:
    "A share is a small equal part of a company's capital: it is bought at its market value, earns dividend on its face value, and each trade pays brokerage on the market value with 18% GST on the brokerage.",
  whyItMatters:
    "58 questions, seventeen of them from board papers. The board asked the market value from a premium (2024, 2025), the premium, par or discount table (2023, 2026), the number of shares bought (Smita in 2019 and 2024, Pushpmala in 2025), the rate of return (2020, 2024 and twice in 2025), brokerage when buying or selling (twice in 2024, twice in 2025), the rate of GST on brokerage (2026 MCQ) and a 4-mark question on brokerage with GST (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ssafp-fv-mv",
      name: "Face value, market value, premium and discount",
      intuition:
        "A company's capital is cut into small equal parts called shares. The value printed on the share never changes, but the price people pay for it in the share market goes up when the company does well and falls when it does not.",
      definition:
        "- A **share** is the smallest unit of a company's capital (₹ 1, ₹ 2, ₹ 5, ₹ 10 or ₹ 100). A **shareholder** owns part of the company in proportion to the shares held.\n" +
        "- A **stock exchange** (share market) is where shares are bought and sold. India's two main ones are BSE and NSE; SENSEX (30 stocks, BSE) and NIFTY (50 companies, NSE) are their share indices.\n" +
        "- **Face value (FV)**: the value printed on the share certificate (also nominal, printed or par value). **Market value (MV)**: the price in the share market, which changes often.\n" +
        "- If MV \\(>\\) FV the share is at a **premium**: MV \\(=\\) FV \\(+\\) premium.\n" +
        "- If MV \\(=\\) FV the share is **at par**.\n" +
        "- If MV \\(<\\) FV the share is at a **discount**: MV \\(=\\) FV \\(-\\) discount.\n" +
        "- **Sum invested** \\(=\\) number of shares \\(\\times\\) MV, so number of shares \\(=\\) sum invested \\(\\div\\) MV.",
      formula: {
        label: "Market value and sum invested",
        latex: "\\text{MV} = \\text{FV} + \\text{premium} \\;\\text{ or }\\; \\text{FV} - \\text{discount}, \\qquad \\text{Sum invested} = n \\times \\text{MV}",
        symbols: [{ symbol: "\\(n\\)", meaning: "number of shares" }],
      },
      authoredExample: {
        prompt: "Ketan buys 240 shares of FV ₹ 20 at a premium of ₹ 15. Find the market value of one share and the sum invested.",
        steps: [
          "MV \\(=\\) FV \\(+\\) premium \\(= 20 + 15 = 35\\).",
          "Sum invested \\(=\\) number of shares \\(\\times\\) MV \\(= 240 \\times 35 = 8400\\).",
        ],
        answer: "MV ₹ 35, sum invested ₹ 8400",
      },
      selfCheckExample: {
        prompt: "A share of FV ₹ 50 has an MV of ₹ 42. Is it at a premium, at par or at a discount, and by how much?",
        steps: [
          "MV \\(<\\) FV, so the share is at a discount.",
          "Discount \\(=\\) FV \\(-\\) MV \\(= 50 - 42 = 8\\).",
        ],
        answer: "At a discount of ₹ 8",
      },
      practiceSet: [
        { prompt: "FV of a share is ₹ 10 and the premium is ₹ 35. Find its MV.", answer: "₹ 45" },
        { prompt: "A share of FV ₹ 20 is at a discount of ₹ 4. Find its MV.", answer: "₹ 16" },
        { prompt: "FV and MV of a share are both ₹ 100. How is the share described?", answer: "At par" },
        { prompt: "Find the total investment in 120 shares of MV ₹ 75 and 40 shares of MV ₹ 300.", answer: "₹ 9000 + ₹ 12,000 = ₹ 21,000" },
      ],
      pyqExampleId: "d4362261-149d-4443-80f6-0fd8ac8fc9c7",
      traps: [
        {
          title: "Dividing by the face value",
          body: "Shares are bought at the MV. ₹ 60,000 in shares of FV ₹ 100 and MV ₹ 120 buys 500 shares, not 600 (Problem Set 4B).",
        },
        {
          title: "Adding the premium to the MV",
          body: "The premium is added to the FV to give the MV, so FV = MV minus premium: MV ₹ 575 at a premium of ₹ 500 means FV ₹ 75 (board 2023 and 2026 tables).",
        },
        {
          title: "Naming the MV as the discount",
          body: "FV ₹ 100 and MV ₹ 75 is a discount of ₹ 25, not ₹ 75 (Problem Set 4B MCQ).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssafp-dividend",
      name: "Dividend and rate of return",
      intuition:
        "The company shares its profit by a percent of the face value, but you paid the market value. So the dividend rate is not what your money earns; the rate of return compares the dividend with what you actually invested.",
      definition:
        "- **Dividend**: the part of a company's annual profit distributed per share among shareholders. Dividend income is tax free for the shareholders.\n" +
        "- Whatever the market value, the dividend is always reckoned on the **face value**: dividend per share \\(=\\) rate of dividend \\(\\times\\) FV \\(\\div 100\\).\n" +
        "- Total dividend \\(=\\) dividend per share \\(\\times\\) number of shares.\n" +
        "- **Rate of return** \\(=\\) dividend income \\(\\div\\) sum invested \\(\\times 100\\), where the sum invested is at the MV.\n" +
        "- To decide which of two investments is more profitable, compare their rates of return, not their dividend rates.",
      formula: {
        label: "Rate of return",
        latex: "\\text{Rate of return} = \\dfrac{\\text{Dividend income}}{\\text{Sum invested}} \\times 100",
      },
      authoredExample: {
        prompt: "Asha buys 80 shares of FV ₹ 20 at an MV of ₹ 40. The company declares 15% dividend. Find the sum invested, the dividend received and the rate of return.",
        steps: [
          "Sum invested \\(= 80 \\times 40 = 3200\\), that is ₹ 3200.",
          "Dividend per share \\(= \\dfrac{15}{100} \\times 20 = 3\\).",
          "Dividend received \\(= 80 \\times 3 = 240\\), that is ₹ 240.",
          "Rate of return \\(= \\dfrac{240}{3200} \\times 100 = 7.5\\%\\).",
        ],
        answer: "Sum invested ₹ 3200, dividend ₹ 240, rate of return 7.5%",
      },
      selfCheckExample: {
        prompt: "Company P: FV ₹ 5, MV ₹ 20, dividend 60%. Company Q: FV ₹ 5, MV ₹ 8, dividend 20%. Which investment is more profitable?",
        steps: [
          "P: dividend per share \\(= 3\\); rate of return \\(= \\dfrac{3}{20} \\times 100 = 15\\%\\).",
          "Q: dividend per share \\(= 1\\); rate of return \\(= \\dfrac{1}{8} \\times 100 = 12.5\\%\\).",
          "\\(15\\% > 12.5\\%\\), even though Q's share is cheaper.",
        ],
        answer: "Company P",
      },
      practiceSet: [
        { prompt: "The FV of a share is ₹ 100 and the dividend is 8%. Find the dividend per share.", answer: "₹ 8" },
        { prompt: "200 shares of FV ₹ 2 earn 40% dividend. Find the total dividend.", answer: "₹ 160" },
        { prompt: "A share of FV ₹ 50 bought at an MV of ₹ 125 earns 20% dividend. Find the rate of return.", answer: "Dividend ₹ 10 per share, rate of return 8%" },
      ],
      pyqExampleId: "407d97ba-d97e-4523-b32a-344b68b41462",
      traps: [
        {
          title: "Dividend on the market value",
          body: "Dividend is always on the FV: 8% dividend on a share of FV ₹ 100 bought at ₹ 160 is ₹ 8 per share, not ₹ 12.80 (Problem Set 4B MCQ tests this).",
        },
        {
          title: "The dividend rate taken as the rate of return",
          body: "Prashant's 40% dividend on shares of FV ₹ 100 bought at ₹ 180 is a return of only about 22.2%, because the ₹ 40 dividend is earned on ₹ 180 invested (Problem Set 4B).",
        },
        {
          title: "A recurring decimal left unmarked",
          body: "₹ 1050 on ₹ 18,000 is 5.83% approximately; write 'approx.' or the exact 35/6% (board 2020 and 2025).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssafp-brokerage",
      name: "Brokerage, GST on brokerage and the contract note",
      intuition:
        "You cannot walk into the stock market yourself; a registered broker buys and sells for you and charges for the service. That charge, and the GST on it, always works against you: it adds to what you pay and cuts what you receive.",
      definition:
        "- Shares are bought and sold only through registered members called **share brokers**. Their charge is **brokerage**, always calculated on the **market value**.\n" +
        "- **Buying**: cost of one share \\(=\\) MV \\(+\\) brokerage \\(+\\) GST on brokerage.\n" +
        "- **Selling**: amount received per share \\(=\\) MV \\(-\\) brokerage \\(-\\) GST on brokerage.\n" +
        "- **GST on brokerage is 18%** (CGST 9% and SGST 9%), charged on the brokerage only, never on the share price.\n" +
        "- The **contract note** shows the price of the shares with the brokerage and taxes. Each buying or selling trade pays its own brokerage.\n" +
        "- Number of shares bought for a sum \\(=\\) sum \\(\\div\\) cost of one share. Profit or loss on a whole deal \\(=\\) (amount from sales \\(+\\) dividend) \\(-\\) amount paid.\n" +
        "- Brokers are registered with SEBI. Shares are held in electronic form in a **Demat account**, and a **trading account** is needed to buy and sell.",
      formula: {
        label: "Buying and selling with brokerage",
        latex: "\\text{Cost} = \\text{MV} + \\text{brokerage} + \\text{GST}, \\qquad \\text{Amount received} = \\text{MV} - \\text{brokerage} - \\text{GST}",
      },
      authoredExample: {
        prompt: "Varun buys 200 shares at an MV of ₹ 250. Brokerage is 0.4% and GST on brokerage is 18%. Find the brokerage, the GST and the total amount paid.",
        steps: [
          "Value of the shares \\(= 200 \\times 250 = 50000\\).",
          "Brokerage \\(= \\dfrac{0.4}{100} \\times 50000 = 200\\).",
          "GST \\(= \\dfrac{18}{100} \\times 200 = 36\\).",
          "Total paid \\(= 50000 + 200 + 36 = 50236\\).",
        ],
        answer: "Brokerage ₹ 200, GST ₹ 36, total ₹ 50,236",
      },
      selfCheckExample: {
        prompt: "Leena sells 150 shares at an MV of ₹ 120. Brokerage is 0.2% and GST on brokerage is 18%. Find the amount she receives.",
        steps: [
          "Value of the shares \\(= 150 \\times 120 = 18000\\).",
          "Brokerage \\(= \\dfrac{0.2}{100} \\times 18000 = 36\\); GST \\(= \\dfrac{18}{100} \\times 36 = 6.48\\).",
          "On a sale both are subtracted: \\(18000 - 36 - 6.48 = 17957.52\\).",
        ],
        answer: "₹ 17,957.52",
      },
      practiceSet: [
        { prompt: "The MV of a share is ₹ 500 and brokerage is 0.2%. Find the purchase price of one share.", answer: "₹ 501" },
        { prompt: "A share of MV ₹ 800 is sold with 0.25% brokerage. Find the amount received for it.", answer: "₹ 798" },
        { prompt: "Brokerage of ₹ 150 is charged on a deal. Find the CGST and SGST on it.", answer: "₹ 13.50 each" },
        { prompt: "Shares of MV ₹ 60 are bought with 0.5% brokerage and 18% GST on brokerage. How many shares does ₹ 60,354 buy?", answer: "Cost of one share ₹ 60.354, so 1000 shares" },
      ],
      pyqExampleId: "abc8bd64-627b-45e3-b343-ac61b25e264b",
      traps: [
        {
          title: "Brokerage on the face value",
          body: "Brokerage is always on the MV: at an MV of ₹ 150 and 2% brokerage one share pays ₹ 3, whatever its face value (board 2024).",
        },
        {
          title: "Adding brokerage on a sale",
          body: "On selling, brokerage is subtracted: a share sold at ₹ 1000 with 0.1% brokerage gives ₹ 999 (board 2024).",
        },
        {
          title: "GST on the whole price",
          body: "The GST is charged on the brokerage only, never on the price of the shares.",
        },
        {
          title: "One brokerage for a two-way deal",
          body: "Mr. D'souza paid brokerage on the purchase and on each of his two sales (Practice Set 4.4). Count every trade.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ssafp-mutual-fund",
      name: "Mutual funds, NAV and SIP",
      intuition:
        "Buying shares of one company puts all your money on one horse. A mutual fund pools money from many investors and spreads it over many investments, so one bad investment hurts less.",
      definition:
        "- In a **mutual fund** many investors with common objectives give their money to professional experts, usually an **AMC** (Asset Management Company), who invest it in different schemes: equity fund (shares), debt fund (debentures, bonds) or balanced fund.\n" +
        "- The investment is diversified, which reduces risk. But investments in mutual funds are subject to market risks: a loss is borne by the investors.\n" +
        "- For an investment you get **units**. The market value of one unit is its **NAV** (Net Asset Value), which changes like a share's MV. Units can be redeemed when needed.\n" +
        "- NAV \\(\\times\\) number of units \\(=\\) total fund value; number of units \\(=\\) sum invested \\(\\div\\) NAV.\n" +
        "- **SIP** (Systematic Investment Plan): small amounts at regular intervals, monthly or quarterly (for example ₹ 500 a month). It builds a discipline of saving; invest for at least 3 to 5 years, best 10 to 15 years.\n" +
        "- Benefits: professional fund managers, diversification, transparency, liquidity, limited risk; investments in funds like ELSS are allowed for deduction under section 80C of income tax.",
      formula: {
        label: "Fund value",
        latex: "\\text{NAV} \\times \\text{Number of units} = \\text{Total fund value}",
      },
      authoredExample: {
        prompt: "The total value of a mutual fund scheme is ₹ 360 crore and 15 crore units are issued. Find the NAV of one unit.",
        steps: [
          "NAV \\(= \\dfrac{\\text{total fund value}}{\\text{number of units}} = \\dfrac{360}{15} = 24\\).",
        ],
        answer: "₹ 24 per unit",
      },
      selfCheckExample: {
        prompt: "The NAV of a unit is ₹ 32.50. How many units are allotted for an investment of ₹ 13,000?",
        steps: [
          "Number of units \\(= \\dfrac{13000}{32.50} = 400\\).",
        ],
        answer: "400 units",
      },
      practiceSet: [
        { prompt: "Find the value of 250 units at an NAV of ₹ 48.20.", answer: "₹ 12,050" },
        { prompt: "Sneha invests ₹ 1,000 a month through SIP for 2 years. How much has she invested in all?", answer: "₹ 24,000" },
        { prompt: "What is the full form of NAV?", answer: "Net Asset Value" },
      ],
      pyqExampleId: "0e79bd8c-732e-4599-9465-508a6b1b600a",
      traps: [
        {
          title: "Thinking a mutual fund cannot lose",
          body: "The book warns that mutual funds are subject to market risks; instead of profit there can be a loss, which investors bear.",
        },
        {
          title: "Shares and units",
          body: "Shares come from the share market at their MV; a mutual fund gives units at the NAV of the day.",
        },
      ],
    },
  ],
};
