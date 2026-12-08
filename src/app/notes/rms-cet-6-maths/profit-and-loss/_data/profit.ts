import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_PL_PROFIT_NOTE: SubtopicNote = {
  subtopicName: "Profit, Loss and Discount",
  title: "Profit, Loss and Discount",
  oneLineDefinition:
    "Profit is selling price minus cost price, loss is cost price minus selling price, and both are given as a percent of the cost price; a discount is taken off the marked price.",
  whyItMatters:
    "All seven questions of the chapter are on this page. Four find a profit or a gain percent (eggs bought by the dozen, lemons 2 for a rupee sold 5 for three rupees, apples, and a toy sold twice), two work back to the cost price (a selling price of Rs 720 at 20% profit, and the cost of 20 books equal to the selling price of X books), and one takes 12% off Rs 500.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms6plpr-percent",
      name: "Profit, loss and their percents",
      intuition:
        "A shopkeeper buys a pen for Rs 10 and sells it for Rs 12. He has Rs 2 more than he spent: that is his profit. Out of every Rs 10 he spent he gained Rs 2, which is 20 out of every 100, so the profit is 20%. The percent is always out of what he SPENT, the cost price.",
      definition:
        "- **Cost price (C.P.)**: what the seller paid. **Selling price (S.P.)**: what the seller gets.\n" +
        "- **Profit = S.P. − C.P.** (when S.P. is more); **Loss = C.P. − S.P.** (when S.P. is less).\n" +
        "- **Profit % = profit ÷ C.P. × 100**, and loss % the same way. Always divide by the **cost price**.\n" +
        "- When items are bought at one rate and sold at another (2 for a rupee, 5 for three rupees), find the C.P. and S.P. of **one item**, or of the **same number** of items, first.\n" +
        "- When an item is sold twice, the first selling price is the second buyer's cost price.",
      formula: {
        label: "Profit and loss percent",
        latex: "\\text{Profit}\\% = \\frac{S.P. - C.P.}{C.P.} \\times 100 \\qquad \\text{Loss}\\% = \\frac{C.P. - S.P.}{C.P.} \\times 100",
        symbols: [
          { symbol: "C.P.", meaning: "cost price, what the seller paid" },
          { symbol: "S.P.", meaning: "selling price, what the seller received" },
        ],
      },
      authoredExample: {
        prompt: "A boy buys pencils at Rs 30 a dozen and sells them at Rs 3 each. Find his gain percent.",
        steps: [
          "C.P. of 12 pencils = Rs 30. S.P. of 12 pencils = \\(12 \\times 3 = 36\\).",
          "Gain = \\(36 - 30 = 6\\). Gain % = \\(\\frac{6}{30} \\times 100 = 20\\%\\).",
        ],
        answer: "20%",
      },
      selfCheckExample: {
        prompt: "A bag bought for Rs 400 is sold for Rs 360. Find the loss percent.",
        steps: ["Loss = Rs 40, and \\(\\frac{40}{400} \\times 100 = 10\\)."],
        answer: "10% loss",
      },
      practiceSet: [
        { prompt: "A book costs Rs 80 and is sold for Rs 100. Find the profit percent.", answer: "25%" },
        { prompt: "Oranges are bought at 4 for Rs 10 and sold at 3 for Rs 9. Find the gain percent.", answer: "C.P. of one is Rs 2.50, S.P. Rs 3, so 20%" },
        { prompt: "A buys a cycle for Rs 1000 and sells it to B at 10% profit. B sells it for Rs 1200. What is B's profit?", answer: "B paid Rs 1100, so Rs 100" },
        { prompt: "Bananas are bought at Rs 36 a dozen and sold at Rs 4 each. Find the profit on one banana.", answer: "Rs 1" },
      ],
      pyqExampleId: "90d4cbde-3a42-4b59-be12-7b0c4d641f49",
      traps: [
        {
          title: "Dividing by the selling price",
          body: "Profit percent is profit out of the COST price. Rs 4 profit on a cost of Rs 20 is 20%, not 4/24 × 100.",
        },
        {
          title: "Comparing different numbers of items",
          body: "Lemons at 2 for a rupee and 5 for three rupees: compare ONE lemon (50 paise against 60 paise), or 10 lemons each way, never 2 against 5.",
        },
        {
          title: "Using the first buyer's price for the second seller",
          body: "When a toy is sold twice, the second seller's cost price is what HE paid, the first selling price, not the original cost.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms6plpr-cost",
      name: "Finding the cost price from a profit percent",
      intuition:
        "A 20% profit means the selling price is the cost price plus a fifth of it, so 120% of the cost price. If you know the selling price, divide back by 120% to get to 100%, the cost.",
      definition:
        "- At a profit of P%, **S.P. = C.P. × (100 + P) ÷ 100**. At a loss of L%, **S.P. = C.P. × (100 − L) ÷ 100**.\n" +
        "- So **C.P. = S.P. × 100 ÷ (100 + P)** for a profit.\n" +
        "- **Profit is a percent of the C.P., not of the S.P.** 20% of the selling price is a different (wrong) number.\n" +
        "- When the C.P. of a items equals the S.P. of b items, the profit % is **(a − b) ÷ b × 100**: the gain is a − b items on the cost of b items.",
      formula: {
        label: "Cost price from selling price",
        latex: "C.P. = \\frac{S.P. \\times 100}{100 + P}",
        symbols: [
          { symbol: "P", meaning: "profit percent" },
        ],
      },
      authoredExample: {
        prompt: "A watch is sold for Rs 550 at a profit of 10%. Find its cost price and the profit.",
        steps: [
          "S.P. is 110% of the C.P., so C.P. \\(= 550 \\times \\frac{100}{110} = 500\\).",
          "Profit \\(= 550 - 500 = 50\\).",
        ],
        answer: "C.P. Rs 500, profit Rs 50",
      },
      selfCheckExample: {
        prompt: "An article sold for Rs 300 gives a profit of 50%. Find its cost price.",
        steps: ["S.P. is 150% of C.P.: \\(300 \\times \\frac{100}{150}\\)."],
        answer: "Rs 200",
      },
      practiceSet: [
        { prompt: "A chair is sold for Rs 480 at a profit of 20%. Find the profit.", answer: "C.P. Rs 400, profit Rs 80" },
        { prompt: "A toy sold for Rs 90 gives a loss of 10%. Find its cost price.", answer: "Rs 100" },
        { prompt: "The cost price of 12 pens equals the selling price of 10 pens. Find the profit percent.", answer: "(12 − 10) ÷ 10 × 100 = 20%" },
        { prompt: "The cost price of 15 balls equals the selling price of X balls, and the profit is 50%. Find X.", answer: "10" },
      ],
      pyqExampleId: "db5c3e7f-89f6-4d5c-a767-4f6080c6ecc2",
      traps: [
        {
          title: "Taking the percent of the selling price",
          body: "With S.P. Rs 720 at 20% profit, the profit is NOT 20% of 720 (Rs 144). C.P. = 720 × 100 ÷ 120 = 600, so the profit is Rs 120.",
        },
        {
          title: "Dividing by the wrong count",
          body: "When the C.P. of 20 books is the S.P. of 16, the gain is 4 books on the cost of the 16 sold: 4 ÷ 16 = 25%, not 4 ÷ 20.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms6plpr-discount",
      name: "Discount on the marked price",
      intuition:
        "A shirt has a price tag of Rs 500, its marked price. A sale offers 10% off: the shopkeeper takes Rs 50 off the tag, and you pay Rs 450. The discount is always worked out on the marked price.",
      definition:
        "- **Marked price (M.P.)**: the price on the tag.\n" +
        "- **Discount** is a reduction on the marked price; **discount = discount % × M.P. ÷ 100**.\n" +
        "- **Selling price = M.P. − discount.**\n" +
        "- A discount of D% means you pay **(100 − D)%** of the marked price.",
      formula: {
        label: "Discount",
        latex: "\\text{Discount} = \\frac{D}{100} \\times M.P. \\qquad S.P. = M.P. - \\text{Discount}",
        symbols: [
          { symbol: "D", meaning: "discount percent" },
          { symbol: "M.P.", meaning: "marked price" },
        ],
      },
      authoredExample: {
        prompt: "A bag marked Rs 800 is sold at a discount of 15%. Find the selling price.",
        steps: [
          "Discount \\(= \\frac{15}{100} \\times 800 = 120\\).",
          "S.P. \\(= 800 - 120 = 680\\).",
        ],
        answer: "Rs 680",
      },
      selfCheckExample: {
        prompt: "Find the discount on a marked price of Rs 600 at 5% off.",
        steps: ["\\(\\frac{5}{100} \\times 600 = 30\\)."],
        answer: "Rs 30",
      },
      practiceSet: [
        { prompt: "A shirt marked Rs 400 is sold at 25% off. What do you pay?", answer: "Rs 300" },
        { prompt: "A toy marked Rs 250 is sold for Rs 225. What is the discount percent?", answer: "10%" },
        { prompt: "What percent of the marked price do you pay at a 20% discount?", answer: "80%" },
        { prompt: "A lamp marked Rs 1000 is sold at 8% discount. Find the selling price.", answer: "Rs 920" },
      ],
      pyqExampleId: "e66d1251-abe7-45a8-9984-299b32eb0c3a",
      traps: [
        {
          title: "Giving the discount as the answer",
          body: "12% off Rs 500 is a discount of Rs 60, but the SELLING price is 500 − 60 = Rs 440. Read which one is asked.",
        },
        {
          title: "Working the discount on the cost price",
          body: "A discount is always a percent of the MARKED price, the price on the tag.",
        },
      ],
    },
  ],
};
