import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_PL_PROFIT_NOTE: SubtopicNote = {
  subtopicName: "Profit and Loss",
  title: "Profit and Loss",
  oneLineDefinition:
    "Profit is selling price minus cost price, loss is cost price minus selling price, and both are given as a percentage of the cost price.",
  whyItMatters:
    "Ten of the chapter's 16 questions are on profit and loss. Four find a cost price, a selling price or a gain percent (two with repair or transport added to the cost), three compare numbers of articles (cost of 14 chairs equal to the selling price of 10, books bought 11 for ₹ 10 and sold 10 for ₹ 11, a loss equal to the selling price of 3 m of cloth), and three find the overall result of selling several lots.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9plpr-percent",
      name: "Profit percent, cost price and selling price",
      intuition:
        "Think of the cost price as 100. A 20% profit means you sell it for 120; a 10% loss means you sell it for 90. Every question here is a matter of scaling between the cost price and that 120 or 90.",
      definition:
        "- **Profit = SP − CP**; **Loss = CP − SP**.\n" +
        "- **Profit % and loss % are always worked out on the cost price.**\n" +
        "- **SP = CP × (100 + gain%) ÷ 100**, and **SP = CP × (100 − loss%) ÷ 100**.\n" +
        "- Going back: **CP = SP × 100 ÷ (100 + gain%)**, or **SP × 100 ÷ (100 − loss%)**.\n" +
        "- Money spent on **repairs, transport or labour** is part of the cost price: add it before you work out the profit.",
      formula: {
        label: "Profit and loss",
        latex: "\\text{gain}\\% = \\frac{\\text{SP} - \\text{CP}}{\\text{CP}} \\times 100 \\qquad \\text{SP} = \\text{CP} \\times \\frac{100 + g}{100} \\qquad \\text{CP} = \\text{SP} \\times \\frac{100}{100 + g}",
        symbols: [
          { symbol: "CP, SP", meaning: "cost price and selling price" },
          { symbol: "g", meaning: "gain percent (use −l for a loss of l percent)" },
        ],
      },
      authoredExample: {
        prompt: "A cycle is bought for ₹ 2,600 and ₹ 400 is spent on repairs. It is sold for ₹ 3,450. Find the gain percent.",
        steps: [
          "Cost price includes the repairs: \\(2600 + 400 = 3000\\).",
          "Gain \\(= 3450 - 3000 = 450\\).",
          "Gain % \\(= \\frac{450}{3000} \\times 100 = 15\\%\\).",
        ],
        answer: "15%",
      },
      selfCheckExample: {
        prompt: "A bag sold for ₹ 552 gives a gain of 15%. Find its cost price.",
        steps: ["\\(\\text{CP} = 552 \\times \\frac{100}{115}\\)."],
        answer: "₹ 480",
      },
      practiceSet: [
        { prompt: "An article costing ₹ 250 is sold at a loss of 12%. Find the selling price.", answer: "250 × 0.88 = ₹ 220" },
        { prompt: "A book bought for ₹ 80 is sold for ₹ 92. Find the gain percent.", answer: "12 ÷ 80 × 100 = 15%" },
        { prompt: "A watch is sold for ₹ 1,140 at a loss of 5%. Find its cost price.", answer: "1140 × 100 ÷ 95 = ₹ 1,200" },
        { prompt: "Eggs are bought at ₹ 6 each. At what price should each be sold to gain 25%?", answer: "6 × 1.25 = ₹ 7.50" },
      ],
      pyqExampleId: "f097295b-5e8f-465d-9482-32f3464ca515",
      traps: [
        {
          title: "Working out the percent on the selling price",
          body: "Profit percent is profit ÷ COST price × 100. A ₹ 20 profit on a cost of ₹ 100 sold at ₹ 120 is 20%, not 16⅔%.",
        },
        {
          title: "Leaving out the extra costs",
          body: "Repair, transport and labour charges are added to the price paid. They are part of the cost price.",
        },
        {
          title: "Taking a percent off the selling price to get the cost",
          body: "If SP = ₹ 220 after a 10% gain, CP = 220 × 100 ÷ 110 = ₹ 200, not 220 − 22 = ₹ 198.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9plpr-count",
      name: "Comparing numbers of articles",
      intuition:
        "If the money paid for 20 pens is the money got for 16 of them, the seller gets back the whole cost while still holding 4 pens. Those 4 pens are the profit, earned on an outlay that bought 16 pens' worth of sales. Taking the price of one article as 1 turns every such question into simple counting.",
      definition:
        "- **CP of a articles = SP of b articles** (a more than b): take each CP as 1. Then b articles sell for a, so **gain % = (a − b) ÷ b × 100**. If a is less than b, the answer comes out negative: it is a loss.\n" +
        "- **Bought n for ₹ x, sold m for ₹ y**: find the CP and SP of **one** article, then the percent.\n" +
        "- **Loss equal to the SP of k articles** when n are sold: CP of n = SP of (n + k), so **loss % = k ÷ (n + k) × 100**.\n" +
        "- **Gain equal to the SP of k articles** when n are sold: CP of n = SP of (n − k), so **gain % = k ÷ (n − k) × 100**.",
      formula: {
        label: "CP of a articles equals SP of b",
        latex: "\\text{gain}\\% = \\frac{a - b}{b} \\times 100",
        symbols: [
          { symbol: "a", meaning: "number of articles whose cost price is given" },
          { symbol: "b", meaning: "number of articles with the same selling price" },
        ],
      },
      authoredExample: {
        prompt: "The cost price of 20 pens equals the selling price of 16 pens. Find the gain percent.",
        steps: [
          "Let each pen cost ₹ 1. Then 16 pens sell for ₹ 20 and cost ₹ 16.",
          "Gain on 16 pens \\(= 20 - 16 = 4\\).",
          "Gain % \\(= \\frac{4}{16} \\times 100 = 25\\%\\).",
        ],
        answer: "25%",
      },
      selfCheckExample: {
        prompt: "Mangoes are bought at 4 for ₹ 10 and sold at 3 for ₹ 9. Find the gain percent.",
        steps: ["CP of one = ₹ 2.50 and SP of one = ₹ 3, so the gain is \\(\\frac{0.5}{2.5} \\times 100\\)."],
        answer: "20%",
      },
      practiceSet: [
        { prompt: "The cost price of 12 books equals the selling price of 10 books. Find the gain percent.", answer: "2 ÷ 10 × 100 = 20%" },
        { prompt: "By selling 20 m of cloth, a trader gains the selling price of 4 m. Find his gain percent.", answer: "CP of 20 m = SP of 16 m: 4 ÷ 16 × 100 = 25%" },
        { prompt: "Oranges are bought at 5 for ₹ 20 and sold at 4 for ₹ 20. Find the gain percent.", answer: "CP ₹ 4, SP ₹ 5 each: 25%" },
        { prompt: "The selling price of 15 toys equals the cost price of 12 toys. Find the loss percent.", answer: "Each costs 1; 15 sell for 12, so 0.8 each: 20% loss" },
      ],
      pyqExampleId: "30451e15-9475-4dbd-b6b2-a46640245d2f",
      traps: [
        {
          title: "Dividing by the wrong count",
          body: "When CP of 20 equals SP of 16, the gain is 4 on a cost of 16, so 25%. Dividing 4 by 20 gives 20%, which is wrong.",
        },
        {
          title: "Taking the loss over the articles sold",
          body: "If selling 22 m loses the SP of 2 m, then CP of 22 m = SP of 24 m, and the loss is 2 ÷ 24, not 2 ÷ 22.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9plpr-mixed",
      name: "Overall gain on several lots",
      intuition:
        "When a trader sells two things, or one stock in two parts, the percentages cannot simply be added. Turn each part into rupees, add the rupees, and only then find the percentage on the total cost.",
      definition:
        "- **Overall gain % = (total SP − total CP) ÷ total CP × 100.**\n" +
        "- Work out each part in **rupees** first, then add.\n" +
        "- If the parts **cost the same**, the overall percent is the average of the parts' percents (a loss counts as negative). If they cost different amounts, averaging the percents is wrong.\n" +
        "- Selling a stock in two parts: find how much is in each part before using its price.",
      formula: {
        label: "Overall gain",
        latex: "\\text{overall gain}\\% = \\frac{\\text{total SP} - \\text{total CP}}{\\text{total CP}} \\times 100",
        symbols: [
          { symbol: "total SP", meaning: "money got from all the parts together" },
          { symbol: "total CP", meaning: "money paid for all the parts together" },
        ],
      },
      authoredExample: {
        prompt: "A trader buys 50 kg of rice at ₹ 40 per kg. He sells 60% of it at ₹ 50 per kg and the rest at ₹ 35 per kg. Find his gain percent.",
        steps: [
          "CP \\(= 50 \\times 40 = 2000\\).",
          "60% of 50 kg is 30 kg: \\(30 \\times 50 = 1500\\). The other 20 kg: \\(20 \\times 35 = 700\\).",
          "SP \\(= 2200\\), gain \\(= 200\\), gain % \\(= \\frac{200}{2000} \\times 100 = 10\\%\\).",
        ],
        answer: "10%",
      },
      selfCheckExample: {
        prompt: "A bag costing ₹ 600 is sold at a 20% gain and a lamp costing ₹ 400 at a 10% loss. Find the overall gain percent.",
        steps: ["Gain \\(120\\), loss \\(40\\): net \\(80\\) on a cost of \\(1000\\)."],
        answer: "8%",
      },
      practiceSet: [
        { prompt: "Two radios cost ₹ 1,000 each. One is sold at a 15% gain and the other at a 5% loss. Find the overall gain percent.", answer: "(150 − 50) ÷ 2000 × 100 = 5%" },
        { prompt: "A shopkeeper buys 40 pens at ₹ 10 each and 40 pencils at ₹ 5 each. He gains 10% on the pens and 20% on the pencils. Find his total profit.", answer: "40 + 40 = ₹ 80" },
        { prompt: "A fruit seller buys 100 kg of grapes at ₹ 60 per kg, sells 80 kg at ₹ 75 per kg and the rest at ₹ 45 per kg. Find his gain percent.", answer: "SP 6000 + 900 = 6900 on CP 6000: 15%" },
        { prompt: "Two articles cost ₹ 300 and ₹ 700. The first is sold at a 10% loss and the second at a 10% gain. Find the overall gain or loss in rupees.", answer: "−30 + 70: a gain of ₹ 40" },
      ],
      pyqExampleId: "7f74634e-daa9-465b-9500-176c1b5d277e",
      traps: [
        {
          title: "Averaging percents of unequal costs",
          body: "A 20% gain on ₹ 600 and a 10% loss on ₹ 400 is an 8% overall gain, not (20 − 10) ÷ 2 = 5%. Work in rupees.",
        },
        {
          title: "Adding the two percents",
          body: "A 15% gain on one radio and a 5% loss on an equal one is a 5% overall gain, not 10%. The total cost is two radios.",
        },
      ],
    },
  ],
};
