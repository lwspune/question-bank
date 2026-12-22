import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_PP_PROFIT_NOTE: SubtopicNote = {
  subtopicName: "Profit and Loss",
  title: "Profit and Loss",
  oneLineDefinition:
    "Profit or loss is the gap between the selling price and the cost price, and its percentage is always taken on the cost price unless the question says otherwise.",
  whyItMatters:
    "Forty-three questions in the bank, the biggest page of the chapter: a profit percentage from two prices, a cost found from two selling prices, an article sold on through two or three hands, and the overall result when parts of a stock go at different rates. Twenty-four are EASY; the nineteen MODERATE ones are mostly one equation in the cost price.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrupppl-basic",
      name: "Cost price, selling price and profit percentage",
      intuition:
        "The cost price is what the seller paid in all, the selling price is what the buyer pays. A profit of 15% means the selling price is 1.15 times the cost, so the cost is always the base.",
      definition:
        "- **Profit** \\(=\\) SP \\(-\\) CP; **loss** \\(=\\) CP \\(-\\) SP. Profit % \\(= \\frac{\\text{profit}}{\\text{CP}} \\times 100\\).\n" +
        "- **SP from CP:** SP \\(=\\) CP \\(\\times \\left(1 + \\frac{p}{100}\\right)\\) for a profit, CP \\(\\times \\left(1 - \\frac{l}{100}\\right)\\) for a loss.\n" +
        "- **CP from SP:** divide by the same factor: a 12% loss means SP \\(= 0.88 \\times\\) CP.\n" +
        "- **Overheads:** repair, transport and delivery are part of the cost price. Add them before finding the percentage.\n" +
        "- **Surplus or deficit:** a club or society compares its income for the year with its spending. Income more than spending is a **surplus** (its profit); spending more than income is a **deficit** (its loss). Count only this year's fees: take out last year's arrears received now and add the fees still due.\n" +
        "- **Items lost or broken:** their cost stays in the cost price, but they bring no selling price.\n" +
        "- **Water added to milk:** the water costs nothing, so the seller's cost is only the milk while the buyer pays for the whole mixture.\n" +
        "- **Fast route:** to move from one profit to another, scale the selling price by the ratio of factors: a price at 20% profit times \\(\\frac{90}{120}\\) gives the price at a 10% loss.",
      formula: {
        label: "Selling price from cost price",
        latex: "\\text{SP} = \\text{CP}\\left(1 + \\frac{p}{100}\\right) \\qquad \\text{profit}\\% = \\frac{\\text{SP} - \\text{CP}}{\\text{CP}} \\times 100",
      },
      authoredExample: {
        prompt:
          "A dealer buys a cycle for ₹3,600, spends ₹150 on paint and ₹250 on delivery, and sells it for ₹4,600. What is his profit percentage?",
        steps: [
          "Cost price \\(= 3600 + 150 + 250 = 4000\\).",
          "Profit \\(= 4600 - 4000 = 600\\).",
          "Profit % \\(= \\frac{600}{4000} \\times 100 = 15\\%\\).",
        ],
        answer: "15%",
      },
      selfCheckExample: {
        prompt: "A shopkeeper sells a lamp for ₹1,380 at a 15% profit. At what price should he sell it to lose 5%?",
        steps: [
          "Cost price \\(= \\frac{1380}{1.15} = 1200\\).",
          "For a 5% loss: \\(1200 \\times 0.95 = 1140\\).",
        ],
        answer: "₹1,140",
      },
      practiceSet: [
        { prompt: "An article bought for ₹640 is sold for ₹720. What is the profit percentage?", answer: "12.5%" },
        {
          prompt: "A grocer buys 25 kg of dal for ₹2,000 and sells it at ₹96 a kg. What is his profit percentage?",
          answer: "20%",
        },
        { prompt: "An article sold for ₹1,904 brings a loss of 15%. What was its cost price?", answer: "₹2,240" },
        {
          prompt:
            "A milkman mixes 1 litre of water with every 4 litres of milk and sells the mixture at the cost price of milk. What is his profit percentage?",
          answer: "25%",
        },
        {
          prompt:
            "A trader buys 12 mugs for ₹960. Two break, and he sells the rest at ₹100 each. What is his profit or loss in rupees?",
          answer: "A profit of ₹40",
        },
      ],
      pyqExampleId: "c8f93a5c-fe59-415b-8f2f-ebfb38653cc9",
      traps: [
        {
          title: "Taking profit percentage on the selling price",
          body:
            "Bought at ₹500 and sold at ₹600, the profit is \\(\\frac{100}{500} = 20\\%\\), not \\(\\frac{100}{600}\\). The cost price is the base unless a question names the selling price.",
        },
        {
          title: "Leaving overheads out of the cost",
          body:
            "Money spent on repair or transport before the sale is part of the cost price. Profit found on the purchase price alone comes out too high.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrupppl-twoprices",
      name: "Two selling prices of the same article",
      intuition:
        "If selling for ₹216 more turns an 8% loss into a 10% gain, the ₹216 covers the jump from 92% of the cost to 110% of the cost. That jump is 18% of the cost, so one division finds the cost price.",
      definition:
        "- **Same cost, two selling prices:** the rupee gap between the two selling prices is the gap between the two percentages, taken of the cost price.\n" +
        "- A move from a loss of \\(l\\%\\) to a profit of \\(p\\%\\) is \\((l + p)\\%\\) of the cost; between two profits it is \\((p_2 - p_1)\\%\\).\n" +
        "- **Cost and selling price both change:** write the first sale as SP \\(= (1 + p)\\)CP, then write the new sale with the new cost and new price, and solve the one equation in CP.\n" +
        "- **Bought for less:** a cost \\(10\\%\\) lower is \\(0.9\\) CP, and the new profit is taken on that new cost.\n" +
        "- **Fast route:** take CP \\(= 100\\) whenever the question asks only for a percentage.",
      formula: {
        label: "Gap between two selling prices",
        latex: "\\text{CP} = \\frac{\\text{rupee gap} \\times 100}{\\text{percentage gap}}",
      },
      authoredExample: {
        prompt:
          "An article is sold at an 8% loss. Had it been sold for ₹216 more, there would have been a 10% gain. Find the cost price.",
        steps: [
          "From an 8% loss to a 10% gain is \\(8 + 10 = 18\\%\\) of the cost price.",
          "18% of the cost price is ₹216, so CP \\(= \\frac{216 \\times 100}{18} = 1200\\).",
          "Check: 92% of 1200 is 1104 and 110% is 1320; the gap is 216.",
        ],
        answer: "₹1,200",
      },
      selfCheckExample: {
        prompt:
          "An article is sold at a 30% profit. If its cost price were ₹40 more and its selling price ₹20 less, the profit would be 20%. Find the cost price.",
        steps: [
          "\\(1.3C - 20 = 1.2(C + 40) = 1.2C + 48\\).",
          "\\(0.1C = 68\\), so \\(C = 680\\).",
          "Check: SP 884; new CP 720, new SP 864, and \\(864 = 1.2 \\times 720\\).",
        ],
        answer: "₹680",
      },
      practiceSet: [
        {
          prompt: "Selling an article at a 5% loss instead of a 7% gain costs a trader ₹180. What is the cost price?",
          answer: "₹1,500",
        },
        {
          prompt: "An article sells at a 10% gain. Had it sold for ₹45 more, the gain would have been 25%. Find the cost price.",
          answer: "₹300",
        },
        {
          prompt:
            "A trader makes a 20% profit. If his cost rises by 25% and his selling price stays the same, what is his profit or loss percentage?",
          answer: "A 4% loss",
        },
        {
          prompt:
            "An article is sold at a 10% profit. Had it been bought at 20% less and sold for ₹60 less, the profit would have been 25%. Find the cost price.",
          answer: "₹600",
        },
      ],
      pyqExampleId: "66b83c5f-5987-46d1-b622-2b56b2a1bedf",
      traps: [
        {
          title: "Subtracting a loss from a profit",
          body:
            "From a 12% loss to an 8% profit is \\(12 + 8 = 20\\%\\) of the cost, not \\(8 - 12\\). A loss sits below the cost and a profit above it, so the two distances add.",
        },
        {
          title: "Taking the new profit on the old cost",
          body:
            "When the article is bought 25% cheaper, a 30% profit is \\(1.3 \\times 0.75\\) CP, not \\(1.3\\) CP. Every profit is taken on the cost of that sale.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrupppl-chain",
      name: "An article sold through several hands",
      intuition:
        "Each seller's selling price is the next buyer's cost price. So each sale is one more factor on the first cost, and the last price is the first cost times all the factors.",
      definition:
        "- **Chain of sales:** last price \\(=\\) first CP \\(\\times\\) (factor of sale 1) \\(\\times\\) (factor of sale 2) \\(\\times \\dots\\)\n" +
        "- **First cost from the last price:** divide by the product of the factors.\n" +
        "- **A rupee profit in the middle:** if B's profit is a fixed ₹\\(k\\), add \\(k\\) to B's cost rather than using a factor.\n" +
        "- **Money reinvested:** a person who sells at a loss and spends the whole amount on another article runs the same chain; the overall gain is measured on the first sum.\n" +
        "- **Fast route:** multiply easy factors first: \\(1.2 \\times 1.25 = 1.5\\), \\(1.25 \\times 0.4 = 0.5\\).",
      formula: {
        label: "Price after several sales",
        latex:
          "\\text{last price} = \\text{CP}\\left(1 + \\frac{p_1}{100}\\right)\\left(1 + \\frac{p_2}{100}\\right)\\cdots",
      },
      authoredExample: {
        prompt:
          "A maker sells a fan to a dealer at a 20% profit, the dealer sells it to a shop at a 10% profit, and the shop sells it at a 25% profit for ₹3,300. What did it cost the maker?",
        steps: [
          "Product of factors: \\(1.2 \\times 1.1 \\times 1.25 = 1.65\\).",
          "Maker's cost \\(= \\frac{3300}{1.65} = 2000\\).",
          "Check: 2000 to 2400 to 2640 to 3300.",
        ],
        answer: "₹2,000",
      },
      selfCheckExample: {
        prompt: "X sells a bag to Y at a 30% gain and Y sells it to Z at a 20% loss. Z pays ₹2,080. What did the bag cost X?",
        steps: ["\\(1.3 \\times 0.8 = 1.04\\).", "\\(\\frac{2080}{1.04} = 2000\\)."],
        answer: "₹2,000",
      },
      practiceSet: [
        { prompt: "A sells to B at a 10% profit and B sells to C at a 10% profit. C pays ₹605. What was A's cost?", answer: "₹500" },
        {
          prompt:
            "A sells to B at a 20% loss and B sells to C at a 25% gain. How does C's price compare with A's cost?",
          answer: "They are equal",
        },
        {
          prompt:
            "A man buys a clock for ₹500 and sells it at a 20% loss. He spends all of that money on a lamp and sells the lamp at a 50% gain. What is his overall gain percentage on the ₹500?",
          answer: "20%",
        },
      ],
      pyqExampleId: "2b85a37f-7eb4-41fa-b2a8-af8c0c1fefa5",
      traps: [
        {
          title: "Adding the profits along the chain",
          body:
            "Profits of 20% and 25% in two sales are not 45% overall. The second profit is on the first selling price, so the factor is \\(1.2 \\times 1.25 = 1.5\\), a 50% rise.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrupppl-lots",
      name: "Overall profit on several items or lots",
      intuition:
        "When parts of a stock are sold at different rates, each part earns its own rupee profit. Add the rupee profits and divide by the total cost. Each rate counts in proportion to the cost of its part.",
      definition:
        "- **Full method:** rupee profit of each part \\(=\\) its cost \\(\\times\\) its rate. Overall profit % \\(= \\frac{\\text{total profit}}{\\text{total cost}} \\times 100\\).\n" +
        "- **Shares of one stock:** with cost 100, the overall rate is \\(\\sum (\\text{share} \\times \\text{rate})\\). Count a loss as negative.\n" +
        "- **\"Of the remaining\":** if half is sold and then 40% of the remaining, the second share is 40% of 50, which is 20 of the 100.\n" +
        "- **Equal selling prices, equal gain and loss of \\(x\\%\\):** the result is always a loss of \\(\\frac{x^2}{100}\\%\\), because the article sold at a loss cost more.\n" +
        "- **Equal costs:** the overall rate is the plain average of the rates.\n" +
        "- **No profit, no loss overall:** total selling price \\(=\\) total cost; find the missing cost from that.",
      formula: {
        label: "Overall profit on several parts",
        latex:
          "\\text{overall}\\% = \\frac{\\sum \\text{cost}_i \\times \\text{rate}_i}{\\sum \\text{cost}_i} \\qquad \\text{equal SP, } \\pm x\\%: \\ \\text{loss} = \\frac{x^2}{100}\\%",
      },
      authoredExample: {
        prompt:
          "A trader sells 40% of his stock at a 25% profit, half of the rest at a 10% profit, and the remainder at a 20% loss. What is his overall profit or loss percentage?",
        steps: [
          "Shares of the stock: 40, then half of the remaining 60, which is 30, and the last 30.",
          "\\(40 \\times 0.25 + 30 \\times 0.10 - 30 \\times 0.20 = 10 + 3 - 6 = 7\\).",
          "On a cost of 100 that is a 7% profit.",
        ],
        answer: "A 7% profit",
      },
      selfCheckExample: {
        prompt:
          "Two articles are sold for ₹1,200 each, one at a 20% gain and the other at a 20% loss. What is the overall result?",
        steps: [
          "Costs: \\(\\frac{1200}{1.2} = 1000\\) and \\(\\frac{1200}{0.8} = 1500\\), total 2500, against 2400 received.",
          "Loss \\(= \\frac{100}{2500} = 4\\%\\), the same as \\(\\frac{20^2}{100}\\).",
        ],
        answer: "A 4% loss",
      },
      practiceSet: [
        {
          prompt:
            "Two items cost ₹500 each. One is sold at a 30% profit and the other at a 10% loss. What is the overall profit percentage?",
          answer: "10%",
        },
        {
          prompt: "Two articles are sold at the same price, one at a 10% gain and one at a 10% loss. What is the overall result?",
          answer: "A 1% loss",
        },
        {
          prompt: "Half of a stock is sold at a 20% profit and the rest at a 10% loss. What is the overall profit percentage?",
          answer: "5%",
        },
        {
          prompt:
            "Three shirts cost ₹2,400 together. They bring gains of ₹180 and ₹120 and a loss of ₹60. What is the overall profit percentage?",
          answer: "10%",
        },
        {
          prompt:
            "A trader buys 6 boxes at ₹250 each. He sells 2 at a 10% profit and 4 at a 15% profit. What is his total profit in rupees?",
          answer: "₹200",
        },
      ],
      pyqExampleId: "0b7dfc07-a4a5-40ed-89bd-52eeca8a04fe",
      traps: [
        {
          title: "Calling equal gain and loss a break-even",
          body:
            "Sold at the same price, a 25% gain and a 25% loss give a 6.25% loss overall, not zero. The rates only average to zero when the two costs are equal.",
        },
        {
          title: "Taking \"of the remaining\" of the whole stock",
          body:
            "After 50% is sold, \"30% of the remaining\" is 15% of the stock, not 30%. Write each share out of 100 before multiplying by its rate.",
        },
      ],
    },
  ],
};
