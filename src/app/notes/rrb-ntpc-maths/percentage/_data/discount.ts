import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_PP_DISCOUNT_NOTE: SubtopicNote = {
  subtopicName: "Marked Price and Discount",
  title: "Marked Price and Discount",
  oneLineDefinition:
    "The marked price is the printed price, a discount is a percentage of the marked price, and the profit is still a percentage of the cost price.",
  whyItMatters:
    "Twenty-four questions in the bank, twelve EASY and twelve MODERATE: twelve ask the discount that turns a mark-up into a given gain, two give two discounts of the same rupee value, and ten sell one article at two different fractions of a price. All of them come down to keeping three prices on one line and knowing which one each percentage is of.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbppdi-markup",
      name: "Mark-up, discount and gain",
      intuition:
        "Three prices sit on one line: the cost, the marked price above it, and the selling price somewhere below the marked price. The mark-up is a percentage of the cost, the discount a percentage of the marked price, and the profit a percentage of the cost again. Take the cost as 100 and all three become easy numbers.",
      definition:
        "- **Marked price** \\(MP = CP\\left(1 + \\frac{m}{100}\\right)\\) for a mark-up of \\(m\\%\\).\n" +
        "- **Selling price** \\(SP = MP\\left(1 - \\frac{d}{100}\\right)\\) for a discount of \\(d\\%\\).\n" +
        "- **Discount needed** for a gain of \\(g\\%\\) after a mark-up of \\(m\\%\\): \\(d = \\frac{m - g}{100 + m} \\times 100\\).\n" +
        "- **Gain after a mark-up and a discount:** \\(\\left(1 + \\frac{m}{100}\\right)\\left(1 - \\frac{d}{100}\\right) - 1\\), as a percentage.\n" +
        "- **Fast route:** CP \\(= 100\\), MP \\(= 100 + m\\), SP \\(= 100 + g\\); the discount is \\(\\frac{MP - SP}{MP}\\). The gap between \\(m\\) and \\(g\\) is in rupees of cost, and it must be divided by the MARKED price.",
      formula: {
        label: "Mark-up and discount",
        latex: "d = \\frac{m - g}{100 + m} \\times 100 \\qquad SP = CP\\left(1 + \\frac{m}{100}\\right)\\left(1 - \\frac{d}{100}\\right)",
        symbols: [
          { symbol: "\\(m\\)", meaning: "mark-up percent on the cost price" },
          { symbol: "\\(d\\)", meaning: "discount percent on the marked price" },
          { symbol: "\\(g\\)", meaning: "gain percent on the cost price" },
        ],
      },
      authoredExample: {
        prompt: "A shopkeeper marks his goods 75% above cost. What discount must he give on the marked price to make a profit of 40%?",
        steps: [
          "Take the cost as 100. The marked price is 175 and the selling price for a 40% profit is 140.",
          "Discount \\(= 175 - 140 = 35\\) rupees on a marked price of 175.",
          "Discount % \\(= \\frac{35}{175} \\times 100 = 20\\%\\).",
          "Check: \\(175 \\times 0.8 = 140\\).",
        ],
        answer: "20%",
      },
      selfCheckExample: {
        prompt: "An article is marked 60% above its cost price and sold at a discount of 25%. Find the profit percent.",
        steps: [
          "Factor: \\(1.6 \\times 0.75 = 1.2\\).",
          "The article sells at 120% of its cost.",
        ],
        answer: "20%",
      },
      practiceSet: [
        { prompt: "An article marked at ₹1,250 is sold at a 12% discount. What is its selling price?", answer: "₹1,100" },
        {
          prompt: "Goods are marked 50% above cost. What discount on the marked price gives a 20% profit?",
          answer: "20%",
          method: "\\(\\frac{150 - 120}{150} \\times 100 = 20\\%\\).",
        },
        {
          prompt: "An article is marked 40% above cost and sold at a 10% discount. Find the profit percent.",
          answer: "26%",
          method: "\\(1.4 \\times 0.9 = 1.26\\).",
        },
        { prompt: "An article marked at ₹800 is sold for ₹680. What is the discount percent?", answer: "15%" },
      ],
      pyqExampleId: "04f78e13-34c5-4dc3-ace8-a566a4cac83f",
      traps: [
        {
          title: "Dividing the discount by the cost price",
          body:
            "With a 75% mark-up and a 40% profit, the discount is 35 rupees on a cost of 100, but the discount percent is \\(\\frac{35}{175} = 20\\%\\), because a discount is always measured on the marked price.",
        },
        {
          title: "Subtracting the discount from the mark-up",
          body:
            "A 60% mark-up and a 25% discount do not give a 35% profit. The discount works on the marked price, so the factor is \\(1.6 \\times 0.75 = 1.2\\), a 20% profit.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbppdi-equal",
      name: "Two discounts of the same rupee value",
      intuition:
        "When the second discount is the same number of RUPEES as the first, the total cut is just twice the first discount. Nothing multiplies here, so this is not a successive-percentage question at all.",
      definition:
        "- The first discount is \\(\\frac{d}{100} \\times MP\\) rupees, and the second is the same amount.\n" +
        "- So \\(SP = MP - 2 \\times \\frac{d}{100} \\times MP\\), which gives \\(d = \\frac{MP - SP}{2 \\times MP} \\times 100\\).\n" +
        "- Compare: a second discount of the same PERCENT works on the reduced price, so the two factors multiply and the total cut is smaller.\n" +
        "- **Fast route:** halve the total rupee discount, then write it as a percentage of the marked price.",
      formula: {
        label: "Equal rupee discounts",
        latex: "d = \\frac{MP - SP}{2 \\times MP} \\times 100",
        symbols: [
          { symbol: "\\(d\\)", meaning: "the first discount, as a percentage of the marked price" },
          { symbol: "\\(MP\\)", meaning: "marked price" },
          { symbol: "\\(SP\\)", meaning: "final selling price" },
        ],
      },
      authoredExample: {
        prompt: "A dress marked at ₹2,400 is sold for ₹1,560 after a discount of d% and then a second discount of the same rupee amount. Find d.",
        steps: [
          "The total discount is \\(2400 - 1560 = 840\\) rupees, so each discount is 420 rupees.",
          "\\(d = \\frac{420}{2400} \\times 100 = 17.5\\).",
          "Check: \\(2400 - 420 - 420 = 1560\\).",
        ],
        answer: "17.5",
      },
      selfCheckExample: {
        prompt: "A bag marked at ₹1,500 gets a 20% discount and then a second discount of the same rupee amount. What is the final price?",
        steps: [
          "The first discount is 20% of 1,500, which is 300 rupees.",
          "The second is also 300 rupees, so the price is \\(1500 - 600 = 900\\) rupees.",
          "Two discounts of 20% each would have left \\(1500 \\times 0.8 \\times 0.8 = 960\\) rupees instead.",
        ],
        answer: "₹900",
      },
      practiceSet: [
        { prompt: "An item marked at ₹1,000 gets a 10% discount and then a second discount of the same rupee value. What is the final price?", answer: "₹800" },
        { prompt: "An item marked at ₹1,000 gets two successive discounts of 10% each. What is the final price?", answer: "₹810" },
        {
          prompt: "An item marked at ₹600 is sold for ₹420 after a discount of d% and then a second discount of the same rupee value. Find d.",
          answer: "15",
          method: "\\(\\frac{180}{2 \\times 600} \\times 100 = 15\\).",
        },
      ],
      pyqExampleId: "13788cf8-c926-4976-a5ef-d49f267e9973",
      traps: [
        {
          title: "Treating an equal rupee discount as an equal percentage",
          body:
            "A second discount of the same rupee amount is a BIGGER percentage of the reduced price. Multiplying two factors of \\(1 - \\frac{d}{100}\\) answers a different question and gives a d that is too large.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbppdi-fraction",
      name: "Selling at two fractions of one price",
      intuition:
        "A loss at one fraction of a price pins the cost against that price. Any other fraction of the same price then gives the new selling price against the same cost, so the profit follows from one ratio.",
      definition:
        "- The reference price \\(R\\) may be the marked price or the article's \"actual selling price\": either way it is just a fixed number of rupees.\n" +
        "- Selling at a fraction \\(f\\) of \\(R\\) gives a loss of \\(l\\%\\): \\(fR = \\left(1 - \\frac{l}{100}\\right) CP\\).\n" +
        "- Selling at a fraction \\(k\\) of \\(R\\): \\(\\frac{SP}{CP} = \\frac{k}{f}\\left(1 - \\frac{l}{100}\\right)\\), and the profit % is that ratio minus 1, times 100.\n" +
        "- **Fast route:** take CP \\(= 100\\). The first price is \\(100 - l\\), so \\(R = \\frac{100 - l}{f}\\), and the second price is \\(kR\\).\n" +
        "- If the first sale is at a PROFIT, use \\(1 + \\frac{l}{100}\\) in place of \\(1 - \\frac{l}{100}\\).",
      formula: {
        label: "Two fractions of one price",
        latex: "\\frac{SP_2}{CP} = \\frac{k}{f}\\left(1 - \\frac{l}{100}\\right)",
        symbols: [
          { symbol: "\\(f\\)", meaning: "the first fraction of the reference price" },
          { symbol: "\\(k\\)", meaning: "the second fraction of the reference price" },
          { symbol: "\\(l\\)", meaning: "the loss percent at the first fraction" },
        ],
      },
      authoredExample: {
        prompt: "Selling a fan at \\(\\frac{3}{8}\\) of its marked price gives a loss of 10%. What is the profit percent if the fan is sold at 60% of its marked price?",
        steps: [
          "Take the cost as 100. Then \\(\\frac{3}{8}\\) of the marked price is 90, so the marked price is \\(90 \\times \\frac{8}{3} = 240\\).",
          "60% of 240 is 144, a profit of 44 on 100.",
          "Ratio route: \\(\\frac{0.6}{0.375} \\times 0.9 = 1.6 \\times 0.9 = 1.44\\).",
        ],
        answer: "44%",
      },
      selfCheckExample: {
        prompt: "At \\(\\frac{2}{3}\\) of a certain price a trader loses 20%. At what percentage of that price must he sell to gain 20%?",
        steps: [
          "Take the cost as 100. Then \\(\\frac{2}{3}\\) of the price is 80, so the price is 120.",
          "A 20% gain needs a selling price of 120, which is all of that price.",
        ],
        answer: "100% of the price",
      },
      practiceSet: [
        {
          prompt: "At half its marked price an article sells at a 30% loss. What is the profit percent at the full marked price?",
          answer: "40%",
          method: "\\(\\frac{1}{0.5} \\times 0.7 = 1.4\\).",
        },
        {
          prompt: "At a quarter of a certain price an item is sold at a 50% loss. What is the result if it is sold at three quarters of that price?",
          answer: "50% profit",
          method: "\\(3 \\times 0.5 = 1.5\\).",
        },
        {
          prompt: "Selling at \\(\\frac{2}{5}\\) of the marked price gives a 20% loss on a cost of ₹500. What is the marked price?",
          answer: "₹1,000",
          method: "\\(\\frac{2}{5}\\) of the marked price is ₹400.",
        },
      ],
      pyqExampleId: "ddb52bc9-5e64-41a0-964a-0159af7481ea",
      traps: [
        {
          title: "Taking the loss as a percentage of the marked price",
          body:
            "A 10% loss at \\(\\frac{3}{8}\\) of the marked price means the price is 90% of the COST. Writing it as 90% of the marked price mixes the two bases and changes every later number.",
        },
        {
          title: "Adding the gap between the fractions",
          body:
            "Moving from 25% of a price to 60% of it multiplies the selling price by \\(\\frac{60}{25} = 2.4\\). It does not add 35 points to the profit percent.",
        },
      ],
    },
  ],
};
