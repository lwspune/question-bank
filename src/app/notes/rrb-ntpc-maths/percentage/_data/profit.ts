import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_PP_PROFIT_NOTE: SubtopicNote = {
  subtopicName: "Profit and Loss",
  title: "Profit and Loss",
  oneLineDefinition:
    "Profit or loss is the selling price minus the cost price, and its percentage is always taken on the cost price.",
  whyItMatters:
    "Twenty-seven questions in the bank, the largest page of the chapter, twenty-one of them EASY: thirteen give buying and selling rates for different quantities, nine follow the money through a chain of sales, and five ask the overall profit on a stock sold in parts. Most need one multiplication and one division, so this is where marks come fastest.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbpppl-unit",
      name: "Cost price, selling price and profit per article",
      intuition:
        "Profit percent compares the profit with what the article cost, never with what it sold for. When the buying and selling rates are quoted for different numbers of articles, bring both to the same number first, and the rest is one division.",
      definition:
        "- **Profit** \\(= SP - CP\\); **profit %** \\(= \\frac{SP - CP}{CP} \\times 100\\). A loss % is the same with \\(CP - SP\\) on top.\n" +
        "- \\(SP = CP \\times \\left(1 + \\frac{p}{100}\\right)\\) for a profit, \\(CP \\times \\left(1 - \\frac{p}{100}\\right)\\) for a loss; going back, \\(CP = SP \\div\\) that factor.\n" +
        "- **Rates on different counts** (bought at 40 for some rupees, sold by the dozen): compare the price of ONE article, or of the LCM of the two counts.\n" +
        "- The number of dozens bought never changes the percentage; work with one dozen.\n" +
        "- **Fast route:** profit % \\(= \\left(\\frac{SP}{CP} - 1\\right) \\times 100\\). For \"bought at ₹C a dozen, sold at ₹s each\", the ratio is \\(\\frac{12s}{C}\\).",
      formula: {
        label: "Profit percent",
        latex: "p = \\frac{SP - CP}{CP} \\times 100 \\qquad SP = CP\\left(1 + \\frac{p}{100}\\right)",
        symbols: [
          { symbol: "\\(SP\\)", meaning: "selling price" },
          { symbol: "\\(CP\\)", meaning: "cost price" },
          { symbol: "\\(p\\)", meaning: "profit percent, negative for a loss" },
        ],
      },
      authoredExample: {
        prompt: "A trader buys pens at 15 for ₹90 and sells them at 10 for ₹75. Find his profit percent.",
        steps: [
          "Cost of one pen \\(= 90 \\div 15 = 6\\) rupees; selling price of one pen \\(= 75 \\div 10 = 7.5\\) rupees.",
          "Profit \\(= 1.5\\) rupees on a cost of 6, which is \\(\\frac{1.5}{6} \\times 100 = 25\\%\\).",
          "Same by the LCM: 30 pens cost ₹180 and sell for ₹225, a profit of ₹45 on ₹180.",
        ],
        answer: "25%",
      },
      selfCheckExample: {
        prompt: "A shopkeeper buys 25 dozen eggs at ₹72 a dozen and sells each egg for ₹8. Find his profit percent.",
        steps: [
          "One dozen sells for \\(12 \\times 8 = 96\\) rupees against a cost of 72. The 25 dozen do not matter.",
          "Profit \\(= \\frac{96 - 72}{72} \\times 100 = 33\\frac{1}{3}\\%\\).",
        ],
        answer: "\\(33\\frac{1}{3}\\%\\)",
      },
      practiceSet: [
        { prompt: "An article bought for ₹400 is sold for ₹460. Find the profit percent.", answer: "15%" },
        {
          prompt: "Bananas bought at 6 for ₹30 are sold at 4 for ₹26. Find the profit percent.",
          answer: "30%",
          method: "Cost ₹5 each, sale ₹6.50 each.",
        },
        { prompt: "An article is sold for ₹540 at a loss of 20%. What was its cost price?", answer: "₹675" },
        {
          prompt: "Toys bought at ₹240 a dozen are sold at ₹18 each. Find the profit or loss percent.",
          answer: "10% loss",
          method: "A dozen sells for ₹216 against a cost of ₹240.",
        },
      ],
      pyqExampleId: "2da3945f-3446-4547-b3e6-e6b8911222ab",
      traps: [
        {
          title: "Taking the profit percent on the selling price",
          body:
            "A pen bought for ₹6 and sold for ₹7.50 earns 25%, not 20%. The ₹1.50 profit is divided by the cost price, ₹6, never by the ₹7.50.",
        },
        {
          title: "Comparing a dozen with a single article",
          body:
            "When the cost is per dozen and the sale is per piece, change one of them before you compare. Dividing a per-piece price by a per-dozen cost gives a ratio twelve times too small.",
        },
        {
          title: "Letting the number of dozens change the answer",
          body:
            "Whether he buys 20 dozen or 60 dozen at the same rate, the profit percent is the same. The count only scales the rupee profit, so work with one dozen.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbpppl-chain",
      name: "An article sold through several hands",
      intuition:
        "Each sale multiplies the price by its own factor. After a chain of sales the last buyer's price is the first cost times all the factors, so the first cost is the last price divided by their product.",
      definition:
        "- P buys at \\(x\\) and sells at \\(a\\%\\) profit: Q pays \\(x\\left(1 + \\frac{a}{100}\\right)\\). Q sells at \\(b\\%\\) loss: R pays \\(x\\left(1 + \\frac{a}{100}\\right)\\left(1 - \\frac{b}{100}\\right)\\).\n" +
        "- **First cost** \\(=\\) last price \\(\\div\\) product of the factors.\n" +
        "- **Money reinvested:** if a person sells at a loss and spends all of that money on a second article sold at a gain, the overall factor is the product of the two, and the overall gain % is (product \\(- 1) \\times 100\\) on the FIRST outlay.\n" +
        "- **Fast route:** multiply the decimals once: \\(1.4 \\times 0.5 = 0.7\\), then divide.",
      formula: {
        label: "Chain of sales",
        latex: "\\text{Last price} = x\\left(1 \\pm \\frac{a}{100}\\right)\\left(1 \\pm \\frac{b}{100}\\right) \\qquad x = \\frac{\\text{Last price}}{\\text{product of factors}}",
        symbols: [
          { symbol: "\\(x\\)", meaning: "the first buyer's cost" },
          { symbol: "\\(a\\), \\(b\\)", meaning: "the profit or loss percent at each sale" },
        ],
      },
      authoredExample: {
        prompt: "A sells a cycle to B at a 20% profit, and B sells it to C at a 25% loss. C pays ₹4,950. What did A pay for the cycle?",
        steps: [
          "Product of factors: \\(1.2 \\times 0.75 = 0.9\\).",
          "A paid \\(4950 \\div 0.9 = 5500\\) rupees.",
          "Check: B pays \\(5500 \\times 1.2 = 6600\\), and C pays \\(6600 \\times 0.75 = 4950\\).",
        ],
        answer: "₹5,500",
      },
      selfCheckExample: {
        prompt: "Neha buys a lamp for ₹800 and sells it at a 10% loss. With all of that money she buys a vase and sells it at a 30% gain. What is her overall gain percent on the ₹800?",
        steps: [
          "Overall factor \\(= 0.9 \\times 1.3 = 1.17\\).",
          "She ends with \\(800 \\times 1.17 = 936\\) rupees, a gain of 17%.",
        ],
        answer: "17%",
      },
      practiceSet: [
        {
          prompt: "X sells an item to Y at a 25% profit, and Y sells it to Z at a 20% profit. Z paid ₹3,000. What did X pay?",
          answer: "₹2,000",
          method: "\\(3000 \\div (1.25 \\times 1.2) = 3000 \\div 1.5\\).",
        },
        { prompt: "An item is sold twice, each time at a 10% profit. What is the overall percentage on the first cost?", answer: "21%" },
        {
          prompt: "A sells an item to B at a 50% loss, and B sells it to C at a 50% profit. C pays ₹600. What did A pay?",
          answer: "₹800",
          method: "\\(600 \\div 0.75 = 800\\).",
        },
      ],
      pyqExampleId: "fbf88fd0-eedc-4cae-9113-ccaa97f6d6ea",
      traps: [
        {
          title: "Adding the two percentages",
          body:
            "A 40% profit followed by a 50% loss is not a 10% loss. The factors multiply to \\(1.4 \\times 0.5 = 0.7\\), so the last buyer pays 70% of the first cost, a fall of 30%.",
        },
        {
          title: "Measuring the overall gain on the second price",
          body:
            "When money is reinvested, the overall gain is measured against the first outlay, not against the cost of the second article. Use the product of the factors on the starting amount.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbpppl-overall",
      name: "Overall profit on parts of a stock",
      intuition:
        "The overall profit percent is the total profit divided by the total cost. Each part of the stock adds its own profit percent times its share of the cost, so this is a weighted average, not a plain one.",
      definition:
        "- **Overall %** \\(= s_1 p_1 + s_2 p_2 + \\cdots\\), where \\(s\\) is each part's share of the total cost (as a fraction) and \\(p\\) its profit %, negative for a loss.\n" +
        "- Take the whole cost as 100: each part's share is then its rupee cost, and each profit is easy to add.\n" +
        "- \"40% of the remaining goods\" is 40% of what is left, so work out what is left first.\n" +
        "- **Same selling price, same \\(r\\%\\) up and down:** two items sold at one price, one at \\(r\\%\\) profit and one at \\(r\\%\\) loss, always give a LOSS of \\(\\frac{r^2}{100}\\%\\). This needs the selling prices equal. With equal COST prices the result is no profit and no loss.\n" +
        "- **Lots bought at different rates and sold at one price:** buy the same number of each, add the costs, and compare with the total sale.",
      formula: {
        label: "Weighted overall profit",
        latex: "P = s_1 p_1 + s_2 p_2 + \\cdots \\qquad L = \\frac{r^2}{100}",
        symbols: [
          { symbol: "\\(s_1\\), \\(s_2\\)", meaning: "each part's share of the total cost" },
          { symbol: "\\(p_1\\), \\(p_2\\)", meaning: "each part's profit percent" },
          { symbol: "\\(L\\)", meaning: "the loss percent when two equal selling prices carry the same r% up and down" },
        ],
      },
      authoredExample: {
        prompt: "A trader sells 40% of his stock at a 20% profit, half of the rest at a 10% profit, and the remainder at a 15% loss. Find his overall profit or loss percent.",
        steps: [
          "Take the whole cost as 100. The first part costs 40 and earns \\(40 \\times 0.2 = 8\\).",
          "60 is left; half of it, 30, earns \\(30 \\times 0.1 = 3\\).",
          "The last 30 loses \\(30 \\times 0.15 = 4.5\\).",
          "Net profit \\(= 8 + 3 - 4.5 = 6.5\\) on 100.",
        ],
        answer: "6.5% profit",
      },
      selfCheckExample: {
        prompt: "Two watches are sold for ₹6,000 each, one at a 25% profit and the other at a 25% loss. Find the overall profit or loss percent.",
        steps: [
          "Equal selling prices with the same percentage up and down give a loss of \\(\\frac{25^2}{100} = 6.25\\%\\).",
          "Check: the costs are \\(6000 \\div 1.25 = 4800\\) and \\(6000 \\div 0.75 = 8000\\), total 12,800, against a sale of 12,000, a loss of 800, which is 6.25%.",
        ],
        answer: "6.25% loss",
      },
      practiceSet: [
        { prompt: "Half a stock is sold at a 30% profit and the rest at a 10% loss. Find the overall profit percent.", answer: "10%" },
        {
          prompt: "A man buys 20 shirts for ₹10,000. He sells 15 of them at a 20% profit and 5 at a 20% loss. Find his overall profit percent.",
          answer: "10%",
          method: "\\(0.75 \\times 20 - 0.25 \\times 20 = 10\\).",
        },
        {
          prompt: "Two cows bought for ₹30,000 each are sold, one at a 15% profit and one at a 15% loss. Find the overall result.",
          answer: "No profit, no loss",
        },
        {
          prompt: "A man buys 10 pens at ₹2 each and 10 pens at ₹4 each, and sells all 20 at ₹4.50 each. Find his profit percent.",
          answer: "50%",
          method: "Cost ₹60, sale ₹90.",
        },
      ],
      pyqExampleId: "388898dd-6ac3-4e36-8f46-0b8e3aa4f1f0",
      traps: [
        {
          title: "Averaging the percentages without weights",
          body:
            "A quarter of a stock sold at a 40% profit and the rest at a 10% loss is not a 15% profit. The weights give \\(0.25 \\times 40 - 0.75 \\times 10 = 2.5\\%\\) profit.",
        },
        {
          title: "Taking a share of the whole instead of the remainder",
          body:
            "After half the goods are sold, \"40% of the remaining\" is 40% of the other half, which is 20% of the whole. Using 40% of the whole leaves too little for the last part.",
        },
        {
          title: "Using the r squared rule when the costs are equal",
          body:
            "The loss of \\(\\frac{r^2}{100}\\%\\) holds only when the two SELLING prices are equal. Two items that COST the same, sold at \\(r\\%\\) up and \\(r\\%\\) down, give no profit and no loss.",
        },
      ],
    },
  ],
};
