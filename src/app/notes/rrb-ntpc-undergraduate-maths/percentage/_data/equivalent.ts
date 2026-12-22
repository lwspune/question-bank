import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_PP_EQUIVALENT_NOTE: SubtopicNote = {
  subtopicName: "Successive Discount and Marked Price",
  title: "Successive Discount and Marked Price",
  oneLineDefinition:
    "Two discounts in a row are two factors on the marked price, so together they always come to less than their sum, and the marked price is found by dividing by both factors at once.",
  whyItMatters:
    "Twenty-seven questions in the bank, twenty-four of them EASY: the price after two discounts, the single discount they equal, the missing second discount, the marked price from the amount paid, and a flat discount set against two successive ones. Each is one product of factors, so this page is where the 54 seconds a question are easiest to save.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rruppsd-equivalent",
      name: "Single discount equal to successive discounts",
      intuition:
        "A second discount is taken on the price that is left after the first, which is smaller than the marked price. So 30% and then 15% take less than 45% off: the 15% is only 15% of the 70 that remained.",
      definition:
        "- **Full method:** multiply the marked price by \\(\\left(1 - \\frac{d_1}{100}\\right)\\), then by \\(\\left(1 - \\frac{d_2}{100}\\right)\\), and so on.\n" +
        "- **Fast route:** the single discount equal to \\(d_1\\) and \\(d_2\\) is \\(d_1 + d_2 - \\frac{d_1 d_2}{100}\\). For three, combine two and then combine the result with the third.\n" +
        "- **The order does not matter:** 20% then 10% gives the same price as 10% then 20%.\n" +
        "- **A card or festival discount on top** of a sale discount is just one more factor.\n" +
        "- **Fractions save time:** \\(6\\frac{2}{3}\\% = \\frac{1}{15}\\), \\(11\\frac{1}{9}\\% = \\frac{1}{9}\\), \\(12\\frac{1}{2}\\% = \\frac{1}{8}\\), \\(16\\frac{2}{3}\\% = \\frac{1}{6}\\), \\(33\\frac{1}{3}\\% = \\frac{1}{3}\\).",
      formula: {
        label: "Single equivalent discount",
        latex: "d = d_1 + d_2 - \\frac{d_1 d_2}{100}",
      },
      authoredExample: {
        prompt:
          "A cupboard is marked at ₹6,000 and sold after successive discounts of 30% and 15%. Find the selling price and the single discount these two equal.",
        steps: [
          "After 30% off: \\(6000 \\times 0.7 = 4200\\).",
          "After a further 15% off: \\(4200 \\times 0.85 = 3570\\).",
          "Single discount: \\(30 + 15 - \\frac{30 \\times 15}{100} = 40.5\\%\\). Check: 59.5% of 6000 is 3570.",
        ],
        answer: "₹3,570; a single discount of 40.5%",
      },
      selfCheckExample: {
        prompt: "What single discount equals three successive discounts of 20% each?",
        steps: [
          "The buyer pays \\(0.8 \\times 0.8 \\times 0.8 = 0.512\\) of the marked price.",
          "Single discount \\(= 1 - 0.512 = 48.8\\%\\).",
        ],
        answer: "48.8%",
      },
      practiceSet: [
        { prompt: "What single discount equals successive discounts of 10% and 10%?", answer: "19%" },
        { prompt: "A kettle is marked ₹1,500. What does it sell for after discounts of 20% and then 5%?", answer: "₹1,140" },
        { prompt: "What single discount equals successive discounts of 25% and 20%?", answer: "40%" },
        {
          prompt: "A sale gives 50% off, and paying by card takes a further 10% off. What single discount is that?",
          answer: "55%",
        },
        {
          prompt: "A sofa is marked ₹2,400. What does it sell for after successive discounts of 30% and 10%?",
          answer: "₹1,512",
        },
      ],
      pyqExampleId: "b88537f1-7fde-419f-836b-b8babaebf5f6",
      traps: [
        {
          title: "Adding the two discounts",
          body:
            "Discounts of 10% and 20% are not 30% off. The second works on 90, so the buyer pays \\(0.9 \\times 0.8 = 0.72\\): a 28% discount.",
        },
        {
          title: "Taking the second discount on the marked price",
          body:
            "On a ₹2,000 tag, 25% then 10% is \\(2000 \\times 0.75 \\times 0.9 = 1350\\). Taking both off the tag gives \\(2000 - 500 - 200 = 1300\\), which is wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruppsd-missing",
      name: "Working back from the price paid",
      intuition:
        "The price paid is the marked price times both factors. Divide by the product of the factors to get the marked price. If one discount is missing, run the known one and compare what is left with the price paid.",
      definition:
        "- **Marked price from the price paid:** MP \\(=\\) paid \\(\\div \\left(1 - \\frac{d_1}{100}\\right)\\left(1 - \\frac{d_2}{100}\\right)\\).\n" +
        "- **Missing second discount:** price after the first discount \\(= P_1\\); second discount \\(= \\frac{P_1 - \\text{paid}}{P_1} \\times 100\\). The base is \\(P_1\\), not the marked price.\n" +
        "- **Marked price for a target profit:** find the selling price from the cost and the profit, then divide by the discount factors.\n" +
        "- **Profit after a mark-up and two discounts:** multiply all three factors on a cost of 100.\n" +
        "- **Fast route:** with a fraction discount, multiply by the fraction left: \\(6\\frac{2}{3}\\%\\) off leaves \\(\\frac{14}{15}\\).",
      formula: {
        label: "Marked price from the price paid",
        latex: "\\text{MP} = \\frac{\\text{paid}}{\\left(1 - \\frac{d_1}{100}\\right)\\left(1 - \\frac{d_2}{100}\\right)}",
      },
      authoredExample: {
        prompt: "After successive discounts of 20% and 15%, a buyer pays ₹2,312 for a cooler. What is its marked price?",
        steps: [
          "The buyer pays \\(0.8 \\times 0.85 = 0.68\\) of the marked price.",
          "MP \\(= \\frac{2312}{0.68} = 3400\\).",
          "Check: 3400 to 2720 to 2312.",
        ],
        answer: "₹3,400",
      },
      selfCheckExample: {
        prompt:
          "A drill marked at ₹4,000 is sold for ₹2,550 after two successive discounts. The first is 25%. What is the second?",
        steps: [
          "After the first discount: \\(4000 \\times 0.75 = 3000\\).",
          "Second discount \\(= \\frac{3000 - 2550}{3000} \\times 100 = 15\\%\\).",
        ],
        answer: "15%",
      },
      practiceSet: [
        {
          prompt: "An article marked ₹5,000 sells for ₹3,600 after two discounts. The first is 10%. What is the second?",
          answer: "20%",
        },
        {
          prompt: "After successive discounts of 25% and 8%, a buyer pays ₹2,070. What is the marked price?",
          answer: "₹3,000",
        },
        {
          prompt:
            "An article costs a shopkeeper ₹1,500. He wants a 20% profit after successive discounts of 25% and 20%. What should he mark it at?",
          answer: "₹3,000",
        },
        {
          prompt: "Goods are marked 50% above cost and sold after successive discounts of 20% and 10%. What is the profit percentage?",
          answer: "8%",
        },
        { prompt: "A discount of \\(12\\frac{1}{2}\\%\\) leaves what fraction of the marked price?", answer: "\\(\\frac{7}{8}\\)" },
      ],
      pyqExampleId: "4553b93c-6af1-428e-8a62-819ef5610bf0",
      traps: [
        {
          title: "Finding the second discount on the marked price",
          body:
            "A ₹1,600 tag sells for ₹1,224 after two discounts, the first 15%. The first leaves \\(1600 \\times 0.85 = 1360\\), so the second is \\(\\frac{136}{1360} = 10\\%\\). Dividing the ₹136 by the ₹1,600 tag gives 8.5%, which is wrong.",
        },
        {
          title: "Adding back the discounts instead of dividing",
          body:
            "If ₹720 was paid after 20% and 10% off, the tag is \\(\\frac{720}{0.72} = 1000\\), not \\(720 \\times 1.3 = 936\\). Adding 30% to the price paid uses the wrong base.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruppsd-compare",
      name: "A single discount against two successive ones",
      intuition:
        "Two successive discounts always give less than one discount equal to their sum. So set the flat discount against the single equivalent of the chain, and the rupee gap is that gap in percent, taken of the marked price.",
      definition:
        "- **Compare:** find the single equivalent of the chain, \\(d_1 + d_2 - \\frac{d_1 d_2}{100}\\), and set it against the flat discount.\n" +
        "- **Rupee gap:** (gap in percent) \\(\\times\\) MP \\(\\div 100\\). The selling prices differ by the same amount as the discounts.\n" +
        "- **Marked price from a rupee gap:** MP \\(=\\) rupee gap \\(\\times 100 \\div\\) percentage gap.\n" +
        "- A flat discount is better than a chain with the same sum, but a chain with a bigger sum can beat it: 35% and 10% (41.5%) beat a flat 40%.",
      formula: {
        label: "Gap between a flat discount and a chain",
        latex: "\\text{rupee gap} = \\left[D - \\left(d_1 + d_2 - \\frac{d_1 d_2}{100}\\right)\\right] \\times \\frac{\\text{MP}}{100}",
      },
      authoredExample: {
        prompt:
          "A dealer offers either a flat 25% off a ₹50,000 scooter or successive discounts of 15% and 10%. Which is better for the buyer, and by how much?",
        steps: [
          "The chain equals \\(15 + 10 - 1.5 = 23.5\\%\\).",
          "The flat 25% is bigger by \\(1.5\\%\\).",
          "1.5% of ₹50,000 is ₹750.",
        ],
        answer: "The flat 25%, by ₹750",
      },
      selfCheckExample: {
        prompt:
          "On some marked price, a flat 40% discount saves ₹270 more than successive discounts of 25% and 15%. Find the marked price.",
        steps: [
          "The chain equals \\(25 + 15 - 3.75 = 36.25\\%\\).",
          "The gap is \\(3.75\\%\\), so MP \\(= \\frac{270 \\times 100}{3.75} = 7200\\).",
        ],
        answer: "₹7,200",
      },
      practiceSet: [
        {
          prompt: "Which gives more off, a flat 30% or successive discounts of 20% and 10%, and by how many percentage points?",
          answer: "The flat 30%, by 2 points",
        },
        {
          prompt: "On ₹4,000, how much more does a flat 20% save than successive discounts of 10% and 10%?",
          answer: "₹40",
        },
        {
          prompt: "Which gives more off, successive discounts of 35% and 10% or a flat 40%?",
          answer: "The two discounts, by 1.5 points",
        },
      ],
      pyqExampleId: "855dab5e-264f-4a8a-aa80-e78e22a32710",
      traps: [
        {
          title: "Treating a chain as equal to its sum",
          body:
            "A flat 30% and a chain of 20% and 10% are not the same offer: the chain is only 28%. The question then asks for the 2% gap in rupees.",
        },
      ],
    },
  ],
};
