import type { SubtopicNote } from "@/app/notes/_types";

export const UGN_MR_PERCENTAGE_NOTE: SubtopicNote = {
  subtopicName: "Percentage, profit and loss",
  title: "Percentage, profit and loss",
  oneLineDefinition:
    "Profit and loss are percentages of the cost price, a discount is a percentage of the marked price, and changes made one after another multiply.",
  whyItMatters:
    "11 questions, from ten of the 20 shifts, nine of them easy. Four give the selling price at one discount and ask for the price at another, two chain a price rise and a discount or three discounts, and five work with cost price, selling price and profit or loss: two selling prices for the same cost, eggs sold in lots, and which statements about profit and loss are true.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ugnmrpe-profit",
      name: "Cost price, selling price, profit and loss",
      intuition:
        "Profit and loss percentages are always worked out on the cost price. Turn every percentage into a multiplier of the cost and the questions become one division.",
      definition:
        "- **Profit % = profit ÷ CP × 100; loss % = loss ÷ CP × 100.**\n" +
        "- **Selling price from cost:** a gain of \\(g\\%\\) gives SP = CP × \\(\\frac{100+g}{100}\\); a loss of \\(l\\%\\) gives SP = CP × \\(\\frac{100-l}{100}\\).\n" +
        "- **Cost from selling price:** divide the SP by the same multiplier.\n" +
        "- **Two selling prices for one cost:** the rupee gap between them is the gap between the two percentages, taken on the CP. A loss of \\(a\\%\\) and a gain of \\(b\\%\\) are \\((a+b)\\%\\) of the CP apart.\n" +
        "- **Things sold in lots:** work out the cost of one lot first, then scale.",
      formula: {
        label: "Selling price at a gain or a loss",
        latex: "\\text{SP} = \\text{CP} \\times \\frac{100+g}{100} \\qquad \\text{SP} = \\text{CP} \\times \\frac{100-l}{100}",
        symbols: [
          { symbol: "g", meaning: "gain per cent" },
          { symbol: "l", meaning: "loss per cent" },
        ],
      },
      authoredExample: {
        prompt:
          "A trader sold a watch at a loss of 4%. Had he sold it for ₹280 more, he would have gained 10%. Find the cost price.",
        steps: [
          "The two selling prices are 96% and 110% of the cost, which are 14% of the cost apart.",
          "14% of CP = ₹280, so CP \\(= 280 \\div 0.14 = 2000\\).",
          "Check: 96% of 2000 is 1920 and 110% is 2200, which differ by 280.",
        ],
        answer: "₹2,000",
      },
      selfCheckExample: {
        prompt:
          "By selling 24 pens for ₹90, a shop loses 10%. How many pens should it sell for ₹100 to gain 20%?",
        steps: [
          "₹90 is 90% of the cost of 24 pens, so 24 pens cost ₹100.",
          "For a 20% gain, 24 pens must sell for ₹120.",
          "₹100 then buys \\(24 \\times \\frac{100}{120} = 20\\) pens.",
        ],
        answer: "20 pens",
      },
      practiceSet: [
        { prompt: "An article costing ₹400 is sold at a profit of 15%. What is the selling price?", answer: "₹460" },
        { prompt: "An article is sold for ₹390 at a loss of 22%. What did it cost?", answer: "₹500", method: "\\(390 \\div 0.78\\)." },
        { prompt: "A toy bought for ₹250 is sold for ₹290. What is the profit per cent?", answer: "16%" },
        { prompt: "Two articles cost the same. One is sold at a profit of 8% and the other at a profit of 12%, and the selling prices differ by ₹60. What does each cost?", answer: "₹1,500", method: "4% of the cost is ₹60." },
      ],
      pyqExampleId: "c8d620d3-0803-4707-8d04-2c93395e0539",
      traps: [
        {
          title: "Taking the percentage on the selling price",
          body:
            "A 25% profit on a selling price of ₹500 does not make the cost ₹375. The profit is 25% of the cost, so the cost is \\(500 \\div 1.25 = 400\\).",
        },
        {
          title: "Subtracting the rates when one is a loss",
          body:
            "A 5% loss and a 10% gain are 15% of the cost apart, not 5%. Add the two when they lie on opposite sides of the cost.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ugnmrpe-discount",
      name: "Marked price and discount",
      intuition:
        "A discount is a percentage of the marked price. Find the marked price once, and the selling price at any other discount is a single multiplication.",
      definition:
        "- **SP = MP × \\(\\frac{100-d}{100}\\)** for a discount of \\(d\\%\\). Marked price, list price and market price mean the same thing.\n" +
        "- **Given the SP at one discount, wanted at another:** MP = SP ÷ \\((100-d_1)\\%\\), then the new SP = MP × \\((100-d_2)\\%\\).\n" +
        "- **One step:** new SP = old SP × \\(\\frac{100-d_2}{100-d_1}\\).",
      formula: {
        label: "Moving from one discount to another",
        latex: "\\text{SP}_2 = \\text{SP}_1 \\times \\frac{100-d_2}{100-d_1}",
      },
      authoredExample: {
        prompt:
          "An item sells for ₹342 after a discount of 5%. At what price should it be sold to give a discount of 12%?",
        steps: [
          "Marked price \\(= 342 \\div 0.95 = 360\\).",
          "At a 12% discount the buyer pays 88% of 360, that is \\(360 \\times 0.88 = 316.80\\).",
          "One step: \\(342 \\times \\frac{88}{95} = 316.80\\).",
        ],
        answer: "₹316.80",
      },
      selfCheckExample: {
        prompt:
          "A selling price of ₹480 gives a discount of 20%. What discount does a selling price of ₹540 give?",
        steps: [
          "Marked price \\(= 480 \\div 0.8 = 600\\).",
          "₹540 is 90% of 600, so the discount is 10%.",
        ],
        answer: "10%",
      },
      practiceSet: [
        { prompt: "The marked price is ₹800 and the discount is 15%. What is the selling price?", answer: "₹680" },
        { prompt: "After a 10% discount an article sells for ₹270. What is its marked price?", answer: "₹300" },
        { prompt: "An article marked ₹1,200 is sold for ₹1,020. What is the discount per cent?", answer: "15%" },
        { prompt: "A selling price of ₹425 gives a discount of 15%. At what price should it be sold to give a discount of 30%?", answer: "₹350", method: "Marked price ₹500." },
      ],
      pyqExampleId: "4c410f10-0491-4541-84ab-0f0d7c5efe1f",
      traps: [
        {
          title: "Adding the discount back on the selling price",
          body:
            "If ₹400 is the price after a 20% discount, the marked price is \\(400 \\div 0.8 = 500\\), not \\(400 \\times 1.2 = 480\\). The discount was taken on the marked price, so divide.",
        },
        {
          title: "Moving the price by the difference in discounts",
          body:
            "Going from an 8% to a 13% discount does not take 5% off the old selling price. Go back to the marked price, or use the one-step ratio.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ugnmrpe-successive",
      name: "Two or more changes in a row",
      intuition:
        "Each change acts on the price left by the change before it, so the multipliers multiply. Start from 100 and the final number is the final percentage.",
      definition:
        "- **A rise of \\(r\\%\\)** multiplies by \\(1 + \\frac{r}{100}\\); **a fall or discount of \\(d\\%\\)** multiplies by \\(1 - \\frac{d}{100}\\).\n" +
        "- **Net change of two changes \\(a\\) and \\(b\\):** \\(a + b + \\frac{ab}{100}\\), with a fall written as a negative number.\n" +
        "- **Three changes:** multiply three factors, or use the two-change rule twice.\n" +
        "- A rise and an equal fall never cancel: the result is always a fall.",
      formula: {
        label: "Net change of two successive changes",
        latex: "\\text{Net change} = a + b + \\frac{ab}{100}",
        symbols: [{ symbol: "a, b", meaning: "the two changes in per cent, negative for a fall" }],
      },
      authoredExample: {
        prompt: "A price is raised by 25% and then a discount of 20% is given. What is the net change?",
        steps: [
          "Start from 100. After the rise it is 125; a 20% discount on 125 takes off 25, leaving 100.",
          "By the rule: \\(25 + (-20) + \\frac{25 \\times (-20)}{100} = 5 - 5 = 0\\).",
        ],
        answer: "No change",
      },
      selfCheckExample: {
        prompt: "Two successive discounts of 10% and 15% equal what single discount?",
        steps: [
          "\\(-10 - 15 + \\frac{(-10)(-15)}{100} = -25 + 1.5 = -23.5\\).",
          "Check: \\(100 \\times 0.9 \\times 0.85 = 76.5\\).",
        ],
        answer: "23.5%",
      },
      practiceSet: [
        { prompt: "A price rises by 10% and then by another 10%. What is the total rise?", answer: "21%" },
        { prompt: "A price is cut by 20% and then raised by 20%. What is the net change?", answer: "A fall of 4%" },
        { prompt: "Three successive discounts of 10% each equal what single discount?", answer: "27.1%", method: "\\(0.9^3 = 0.729\\)." },
        { prompt: "A salary rises by 30% and then falls by 30%. What is the net change?", answer: "A fall of 9%" },
      ],
      pyqExampleId: "0276bb61-93c4-47b7-a2e4-d2c2a089455f",
      traps: [
        {
          title: "Adding the percentages",
          body:
            "A rise of 15% followed by a discount of 25% is not a 10% discount: \\(1.15 \\times 0.75 = 0.8625\\), a discount of 13.75%. The second change works on the new price.",
        },
        {
          title: "Thinking a rise and an equal fall cancel",
          body:
            "Up 20% and then down 20% leaves 96 out of 100, a fall of 4%. The fall is taken on the larger, raised price.",
        },
      ],
    },
  ],
};
