import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_PP_DISCOUNT_NOTE: SubtopicNote = {
  subtopicName: "Marked Price and Discount",
  title: "Marked Price and Discount",
  oneLineDefinition:
    "A discount is taken on the marked price, while profit is taken on the cost price, so a mark-up followed by a discount is two factors on the cost.",
  whyItMatters:
    "Seventeen questions in the bank, nine EASY and eight MODERATE: a selling price or marked price from a discount, the profit left after a mark-up and a discount, and the discount a seller can allow and still make a target profit. The MODERATE ones all turn on keeping the two bases apart.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rruppmd-discount",
      name: "Discount on the marked price",
      intuition:
        "The marked price is the price on the tag. A 15% discount takes 15 off every 100 of that tag, so the buyer pays 85% of it. The cost price plays no part in a discount.",
      definition:
        "- **Discount** \\(=\\) MP \\(-\\) SP. Discount % \\(= \\frac{\\text{discount}}{\\text{MP}} \\times 100\\).\n" +
        "- **SP from MP:** SP \\(=\\) MP \\(\\times \\left(1 - \\frac{d}{100}\\right)\\). **MP from SP:** divide by the same factor.\n" +
        "- **Tax on the discounted price:** a 5% tax multiplies by 1.05. Percentage factors can be multiplied in any order.\n" +
        "- **A fixed rupee cut as well:** apply the percentage first and then subtract the rupees when the stem says \"a further ₹800 less\". A rupee amount is not a factor, so its place in the order matters.\n" +
        "- **Fast route:** check an option by multiplying back: for a ₹7,450 tag and a ₹6,556 price, \\(7450 \\times 0.88 = 6556\\) confirms 12% faster than dividing the discount.",
      formula: {
        label: "Selling price after a discount",
        latex: "\\text{SP} = \\text{MP}\\left(1 - \\frac{d}{100}\\right) \\qquad d\\% = \\frac{\\text{MP} - \\text{SP}}{\\text{MP}} \\times 100",
      },
      authoredExample: {
        prompt: "A coat is marked at ₹3,500 and sold for ₹2,975. What is the discount percentage?",
        steps: [
          "Discount \\(= 3500 - 2975 = 525\\).",
          "\\(\\frac{525}{3500} \\times 100 = 15\\%\\).",
          "Check: \\(3500 \\times 0.85 = 2975\\).",
        ],
        answer: "15%",
      },
      selfCheckExample: {
        prompt: "After a 35% discount a fan sells for ₹1,690. What is its marked price?",
        steps: ["The buyer pays 65% of the marked price.", "MP \\(= \\frac{1690}{0.65} = 2600\\)."],
        answer: "₹2,600",
      },
      practiceSet: [
        { prompt: "A bag is marked at ₹1,800. What does it sell for after a 15% discount?", answer: "₹1,530" },
        {
          prompt: "A heater is marked at ₹2,500. After a 10% discount, 12% tax is added on the discounted price. What does the buyer pay?",
          answer: "₹2,520",
        },
        {
          prompt: "A table is marked at ₹4,000. It is sold at a 25% discount and then for a further ₹200 less. What is the final price?",
          answer: "₹2,800",
        },
        { prompt: "A lamp sells for ₹612 after a 32% discount. What is its marked price?", answer: "₹900" },
      ],
      pyqExampleId: "6ba9ad0e-fc2b-4f78-9e36-efa5d41d5cbf",
      traps: [
        {
          title: "Finding the discount percentage on the selling price",
          body:
            "A ₹525 discount on a ₹3,500 tag is 15%. Dividing by the ₹2,975 paid gives about 17.6%. The discount is always a share of the marked price.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruppmd-markup",
      name: "Profit after a mark-up and a discount",
      intuition:
        "Marking up 50% multiplies the cost by 1.5, and a 20% discount then multiplies by 0.8. The selling price is 1.2 times the cost, a 20% profit. The profit is never the mark-up minus the discount.",
      definition:
        "- **Full method:** take CP \\(= 100\\). MP \\(= 100 + m\\), SP \\(=\\) MP \\(\\times \\left(1 - \\frac{d}{100}\\right)\\), and profit % \\(=\\) SP \\(- 100\\).\n" +
        "- **Fast route:** profit factor \\(= \\left(1 + \\frac{m}{100}\\right)\\left(1 - \\frac{d}{100}\\right)\\), or \\(m - d - \\frac{md}{100}\\) as a percentage.\n" +
        "- **Cost or marked price from the selling price:** divide the selling price by the factors in turn.\n" +
        "- **Bought below the marked price:** a buyer who pays 25% below the marked price has cost \\(0.75M\\); write the sale in terms of \\(M\\) and solve.\n" +
        "- **A rupee discount on a rupee amount:** ₹2 off every ₹40 is a discount of \\(\\frac{2}{40} = 5\\%\\) of the marked price.\n" +
        "- **Two halves at different terms:** find each half's selling price on a cost of 100 and average them.",
      formula: {
        label: "Profit factor after mark-up and discount",
        latex: "\\frac{\\text{SP}}{\\text{CP}} = \\left(1 + \\frac{m}{100}\\right)\\left(1 - \\frac{d}{100}\\right)",
      },
      authoredExample: {
        prompt:
          "A trader marks a heater 50% above its cost and allows a 20% discount, selling it for ₹4,800. Find his profit percentage and the cost price.",
        steps: [
          "Profit factor \\(= 1.5 \\times 0.8 = 1.2\\), a 20% profit.",
          "Cost price \\(= \\frac{4800}{1.2} = 4000\\).",
          "Check: marked price 6000, less 20% is 4800.",
        ],
        answer: "20% profit; cost price ₹4,000",
      },
      selfCheckExample: {
        prompt:
          "A man buys a watch at 25% below its marked price and sells it for ₹30 more than the marked price, making a 40% profit. What is the marked price?",
        steps: [
          "Cost \\(= 0.75M\\), selling price \\(= M + 30\\).",
          "\\(M + 30 = 1.4 \\times 0.75M = 1.05M\\), so \\(0.05M = 30\\) and \\(M = 600\\).",
          "Check: cost 450, selling price 630, profit 180, which is 40% of 450.",
        ],
        answer: "₹600",
      },
      practiceSet: [
        {
          prompt: "Goods are marked 25% above cost and sold at an 8% discount. What is the profit percentage?",
          answer: "15%",
        },
        {
          prompt: "Goods are marked 20% above cost and sold at a 20% discount. What is the result?",
          answer: "A 4% loss",
        },
        {
          prompt:
            "Half of a stock is marked 40% above cost and sold at a 10% discount; the other half is marked 50% above cost and sold at a 10% discount. What is the overall profit percentage?",
          answer: "30.5%",
        },
        {
          prompt:
            "A shop marks goods 25% above cost and gives ₹2 off on every ₹40 of marked price. What is its profit percentage?",
          answer: "18.75%",
        },
        {
          prompt:
            "A man buys an article at 20% off its marked price and sells it at a 10% profit for ₹1,760. What is the marked price?",
          answer: "₹2,000",
        },
      ],
      pyqExampleId: "3f26b4c9-04cd-44aa-b82e-46a389f0ac46",
      traps: [
        {
          title: "Subtracting the discount from the mark-up",
          body:
            "Marked 40% up and sold 25% off is not a 15% profit. \\(1.4 \\times 0.75 = 1.05\\): the profit is 5%, because the discount is taken on the larger marked price.",
        },
        {
          title: "Dividing a rupee discount by what is paid",
          body:
            "₹3 off every ₹50 is \\(\\frac{3}{50} = 6\\%\\) of the marked price. Dividing by the ₹47 paid treats the selling price as the base.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruppmd-target",
      name: "The discount needed for a target profit",
      intuition:
        "Put the cost at 100. The mark-up fixes the marked price and the target profit fixes the selling price. The discount is the gap between them, and it is a share of the marked price, not of the cost.",
      definition:
        "- **Discount for a target:** with CP 100, MP \\(= 100 + m\\) and the wanted SP \\(= 100 + p\\). Discount % \\(= \\frac{m - p}{100 + m} \\times 100\\).\n" +
        "- **\"Marked \\(m\\%\\) above cost\":** a mark-up of 165% makes MP \\(= 265\\), not 165.\n" +
        "- **Changing the discount:** the selling price is MP times \\((1 - d)\\), so two discounts give two selling prices in the ratio of \\((1 - d_1)\\) to \\((1 - d_2)\\). From a known profit at one discount, scale to the other.\n" +
        "- **Fast route:** gain with no discount \\(=\\) (factor with discount) \\(\\div (1 - d)\\). A 10% discount and an 8% gain give \\(\\frac{1.08}{0.9} = 1.2\\), a 20% gain without it.",
      formula: {
        label: "Discount for a target profit",
        latex: "d\\% = \\frac{m - p}{100 + m} \\times 100",
        symbols: [
          { symbol: "\\(m\\)", meaning: "mark-up on cost, in percent" },
          { symbol: "\\(p\\)", meaning: "target profit on cost, in percent" },
        ],
      },
      authoredExample: {
        prompt:
          "A shopkeeper marks goods 80% above cost. What discount on the marked price lets him make a 35% profit?",
        steps: [
          "Take CP 100. MP \\(= 180\\) and the wanted SP \\(= 135\\).",
          "Discount \\(= 180 - 135 = 45\\), which is \\(\\frac{45}{180} \\times 100 = 25\\%\\).",
        ],
        answer: "25%",
      },
      selfCheckExample: {
        prompt: "A shop allows a 20% discount and still gains 12%. What would it gain with no discount?",
        steps: ["\\(\\frac{1.12}{0.8} = 1.4\\).", "A 40% gain."],
        answer: "40%",
      },
      practiceSet: [
        {
          prompt: "Goods are marked 60% above cost. What discount gives a 20% profit?",
          answer: "25%",
        },
        {
          prompt: "Goods are marked 100% above cost. What discount gives a 50% profit?",
          answer: "25%",
        },
        {
          prompt: "With a 10% discount a trader gains 17%. What would he gain with no discount?",
          answer: "30%",
        },
        {
          prompt: "With a 30% discount a trader gains 5%. What would he gain with a 10% discount?",
          answer: "35%",
        },
      ],
      pyqExampleId: "ec91a2fe-4f54-43c6-82de-8eb8bf410ae2",
      traps: [
        {
          title: "Taking the discount as a share of the cost",
          body:
            "Marked 120% up for a 43% gain, the gap is 77 on a cost of 100, but the discount is \\(\\frac{77}{220} = 35\\%\\). Dividing by 100 gives 77%, which no shop can mean.",
        },
        {
          title: "Reading \"above cost\" as the marked price itself",
          body:
            "\"Marked 150% above cost\" means MP \\(= 250\\) on a cost of 100. Using 150 as the marked price gives a wrong discount every time.",
        },
      ],
    },
  ],
};
