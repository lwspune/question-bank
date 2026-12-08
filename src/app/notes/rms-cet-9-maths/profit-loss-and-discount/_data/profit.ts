import type { SubtopicNote } from "@/app/notes/_types";

export const RMS9_PL_PROFIT_NOTE: SubtopicNote = {
  subtopicName: "Profit, Loss, Discount and Tax",
  title: "Profit, Loss, Discount and Tax",
  oneLineDefinition:
    "Profit and loss are percents of the cost price, a discount is a percent of the marked price, and a tax is a percent added on the selling price.",
  whyItMatters:
    "All eight questions of the chapter are on this page: four find a profit or a loss (eggs by the dozen, rice by the kilogram, two items sold at different rates, the cost of 10 equal to the price of 8), and four work with a marked price, a discount or a sales tax.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms9plpr-percent",
      name: "Profit and loss percent",
      intuition:
        "Selling at 10% profit means getting back the cost plus a tenth of it, so the selling price is 110% of the cost. A 10% loss means getting back only 90%. Turning each percent into a multiplier (1.10, 0.90) makes every step one multiplication.",
      definition:
        "- **Profit = S.P. − C.P.**, **Loss = C.P. − S.P.**, and both percents are out of the **cost price**.\n" +
        "- At P% profit, **S.P. = C.P. × (100 + P) ÷ 100**; at L% loss, **S.P. = C.P. × (100 − L) ÷ 100**.\n" +
        "- Items bought by the dozen and sold one by one: compare the **same number** of items.\n" +
        "- When the C.P. of a items equals the S.P. of b items, **profit % = (a − b) ÷ b × 100**.\n" +
        "- Two items at different rates: work out each selling price, then add. The percents do not simply add up.",
      formula: {
        label: "Selling price from profit or loss",
        latex: "S.P. = C.P. \\times \\frac{100 + P}{100} \\qquad S.P. = C.P. \\times \\frac{100 - L}{100}",
        symbols: [
          { symbol: "P, L", meaning: "profit or loss percent" },
        ],
      },
      authoredExample: {
        prompt: "A trader buys a radio for Rs 800 and a clock for Rs 200. He sells the radio at 10% profit and the clock at 20% loss. Find his total profit or loss.",
        steps: [
          "Radio: \\(800 \\times 1.10 = 880\\). Clock: \\(200 \\times 0.80 = 160\\).",
          "He receives \\(880 + 160 = 1040\\) on a cost of 1000: a profit of Rs 40.",
        ],
        answer: "Profit of Rs 40",
      },
      selfCheckExample: {
        prompt: "The cost price of 12 pens equals the selling price of 10 pens. Find the profit percent.",
        steps: ["\\(\\frac{12 - 10}{10} \\times 100\\)."],
        answer: "20%",
      },
      practiceSet: [
        { prompt: "Sugar bought at Rs 40 a kg is sold at Rs 46 a kg. Find the profit percent.", answer: "15%" },
        { prompt: "Pencils are bought at Rs 24 a dozen and sold at Rs 2.50 each. Find the profit on 5 dozen.", answer: "C.P. 120, S.P. 150, profit Rs 30" },
        { prompt: "A bag bought for Rs 600 is sold at 15% loss. Find the selling price.", answer: "Rs 510" },
        { prompt: "The cost of 20 toys equals the selling price of 25 toys. Profit or loss, and how much percent?", answer: "Loss: (25 − 20) ÷ 25 × 100 = 20%" },
      ],
      pyqExampleId: "30e71573-93d8-40b4-b105-83c29f0ac0cf",
      traps: [
        {
          title: "Adding the two percents",
          body: "5% profit on one item and 5% loss on another do not cancel unless the costs are equal. Work out each selling price in rupees.",
        },
        {
          title: "Dividing by the wrong count",
          body: "When the C.P. of 15 equals the S.P. of 12, the gain is 3 items on 12 sold: 3 ÷ 12 = 25%, not 3 ÷ 15.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms9plpr-discount",
      name: "Marked price, discount and sales tax",
      intuition:
        "A shop marks a price on the tag, takes a discount off it, then adds a tax on what is left. Each step is a percent of the amount at that moment: the discount of the marked price, the tax of the price after discount. Working backwards, divide by the same multipliers.",
      definition:
        "- **Discount = D% of the marked price (M.P.)**; **S.P. = M.P. × (100 − D) ÷ 100**.\n" +
        "- **Sales tax or GST** is added on the selling price: **bill = S.P. × (100 + T) ÷ 100**.\n" +
        "- **Price before tax** = bill × 100 ÷ (100 + T).\n" +
        "- To **mark a price** that still gives P% profit after D% discount: first S.P. = C.P. × (100 + P) ÷ 100, then **M.P. = S.P. × 100 ÷ (100 − D)**.",
      formula: {
        label: "Marked price for a target profit",
        latex: "M.P. = C.P. \\times \\frac{100 + P}{100} \\times \\frac{100}{100 - D}",
        symbols: [
          { symbol: "P", meaning: "profit percent wanted" },
          { symbol: "D", meaning: "discount percent given" },
        ],
      },
      authoredExample: {
        prompt: "An article costs Rs 400. The shopkeeper wants a 20% profit after giving a 20% discount. What price should he mark?",
        steps: [
          "S.P. needed \\(= 400 \\times 1.20 = 480\\).",
          "S.P. is 80% of the M.P., so M.P. \\(= 480 \\div 0.80 = 600\\).",
        ],
        answer: "Rs 600",
      },
      selfCheckExample: {
        prompt: "A bill of Rs 1180 includes 18% GST. Find the price before tax.",
        steps: ["\\(1180 \\times \\frac{100}{118}\\)."],
        answer: "Rs 1000",
      },
      practiceSet: [
        { prompt: "A watch marked Rs 1500 is sold at 12% discount. Find the selling price.", answer: "Rs 1320" },
        { prompt: "A shirt costs Rs 800 and 5% sales tax is added. Find the bill.", answer: "Rs 840" },
        { prompt: "A bag marked Rs 1000 gets 20% off, then 10% tax on the reduced price. Find the bill.", answer: "800 × 1.10 = Rs 880" },
        { prompt: "An item costing Rs 300 is marked so that a 25% discount still gives 25% profit. Find the marked price.", answer: "S.P. 375, M.P. 375 ÷ 0.75 = Rs 500" },
      ],
      pyqExampleId: "e27518ce-8e2a-4bbe-816c-d9278b9ba72e",
      traps: [
        {
          title: "Subtracting the tax percent to go back",
          body: "A price with 10% tax is 110% of the original. Rs 550 with tax came from 550 ÷ 1.10 = Rs 500, not 550 − 55 = Rs 495.",
        },
        {
          title: "Taking the discount on the cost price",
          body: "The discount is a percent of the MARKED price. Find the selling price you need first, then divide by (100 − D)%.",
        },
      ],
    },
  ],
};
