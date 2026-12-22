import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_PP_WEIGHTS_NOTE: SubtopicNote = {
  subtopicName: "Faulty Weights and Article Counts",
  title: "Faulty Weights and Article Counts",
  oneLineDefinition:
    "A dishonest weight and a 'cost of some equals selling price of others' question both hide the profit in a quantity, not in a price.",
  whyItMatters:
    "Eleven questions in the bank, eight MODERATE and three EASY: eight shopkeepers who claim a loss but gain through a false balance, and three that equate the cost of one number of articles with the selling price of another. The false-balance options sit a few grams apart, so one exact division decides them.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbppwt-false",
      name: "False balance with a loss on price",
      intuition:
        "The customer pays the charged price for what he is told is 1 kg; the shopkeeper hands over less. His real gain compares the money he takes with the cost of the goods he actually gives, so the weight he gives is the charged price divided by his real gain factor.",
      definition:
        "- Take the cost of 1 kg as ₹1000 (₹1 a gram). A claimed loss of \\(l\\%\\) means he charges \\(1000\\left(1 - \\frac{l}{100}\\right)\\) for \"1 kg\"; a claimed profit uses \\(1 + \\frac{l}{100}\\).\n" +
        "- A real gain of \\(g\\%\\) means that charge is \\(\\left(1 + \\frac{g}{100}\\right)\\) times the cost of the goods given.\n" +
        "- So the weight given \\(w = \\frac{1 - l/100}{1 + g/100} \\times 1000\\) grams.\n" +
        "- **Honest price, false weight:** gain % \\(= \\frac{1000 - w}{w} \\times 100\\). The base is the weight actually given.\n" +
        "- **Fast route:** one division, often a clean fraction: \\(\\frac{0.9}{1.35} = \\frac{2}{3}\\) kg.",
      formula: {
        label: "False balance",
        latex: "w = \\frac{1 - l/100}{1 + g/100} \\times 1000 \\text{ g} \\qquad g = \\frac{1000 - w}{w} \\times 100",
        symbols: [
          { symbol: "\\(w\\)", meaning: "grams actually given for 1 kg" },
          { symbol: "\\(l\\)", meaning: "the loss percent he claims on the price" },
          { symbol: "\\(g\\)", meaning: "his real gain percent" },
        ],
      },
      authoredExample: {
        prompt: "A grocer claims to sell at a 10% loss but uses a false weight and gains 35%. How many grams does he give for 1 kg?",
        steps: [
          "Cost ₹1 a gram, so he charges \\(0.9 \\times 1000 = 900\\) rupees for \"1 kg\".",
          "₹900 is 135% of the cost of what he gives: \\(900 \\div 1.35 = 666.7\\) rupees, so 666.7 grams.",
          "Fast route: \\(\\frac{0.9}{1.35} = \\frac{2}{3}\\) kg.",
        ],
        answer: "666.7 g",
      },
      selfCheckExample: {
        prompt: "A trader sells at the cost price but gives only 800 g for every kilogram. Find his gain percent.",
        steps: [
          "He is paid for 1000 g and gives 800 g.",
          "Gain \\(= \\frac{1000 - 800}{800} \\times 100 = 25\\%\\).",
        ],
        answer: "25%",
      },
      practiceSet: [
        {
          prompt: "A trader sells at the cost price but uses a 900 g weight for 1 kg. Find his gain percent to two decimal places.",
          answer: "11.11%",
          method: "\\(\\frac{100}{900} \\times 100\\).",
        },
        {
          prompt: "A seller claims a 25% loss but gains 50% by using a false weight. How many grams does he give for 1 kg?",
          answer: "500 g",
          method: "\\(\\frac{0.75}{1.5} \\times 1000\\).",
        },
        {
          prompt: "A shopkeeper charges 10% above the cost price and gives 880 g for every kilogram. Find his real gain percent.",
          answer: "25%",
          method: "He takes ₹1,100 for goods costing ₹880.",
        },
      ],
      pyqExampleId: "605480e8-4dab-46e5-b744-b21929ad6701",
      traps: [
        {
          title: "Adding the loss and the gain",
          body:
            "A claimed 10% loss and a real 35% gain do not mean he gives 45% less. The weight is \\(\\frac{0.9}{1.35}\\) of a kilogram, about 666.7 g, not 550 g.",
        },
        {
          title: "Measuring the gain on the true kilogram",
          body:
            "A trader who gives 800 g and is paid for 1000 g gains \\(\\frac{200}{800} = 25\\%\\), not \\(\\frac{200}{1000} = 20\\%\\). The base is the goods he actually gives.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbppwt-count",
      name: "Cost of some articles equals selling price of others",
      intuition:
        "If the money from selling a few articles equals the cost of more articles, the trader gains: the extra articles' worth is his profit. That profit is measured against the articles he SOLD.",
      definition:
        "- **SP of \\(x\\) articles \\(=\\) CP of \\(y\\) articles.** Profit % \\(= \\frac{y - x}{x} \\times 100\\). If \\(y < x\\) it is a loss of \\(\\frac{x - y}{x} \\times 100\\).\n" +
        "- **Given the profit \\(p\\%\\):** \\(y = x\\left(1 + \\frac{p}{100}\\right)\\).\n" +
        "- The base is always \\(x\\), the number on the SELLING side.\n" +
        "- **Fast route:** take the cost of one article as ₹1; then the sale of \\(x\\) articles brings ₹\\(y\\).",
      formula: {
        label: "Article counts",
        latex: "p = \\frac{y - x}{x} \\times 100 \\qquad y = x\\left(1 + \\frac{p}{100}\\right)",
        symbols: [
          { symbol: "\\(x\\)", meaning: "the number of articles on the selling-price side" },
          { symbol: "\\(y\\)", meaning: "the number of articles on the cost-price side" },
          { symbol: "\\(p\\)", meaning: "profit percent, negative for a loss" },
        ],
      },
      authoredExample: {
        prompt: "The selling price of 20 chairs equals the cost price of 26 chairs. Find the profit percent.",
        steps: [
          "Take the cost of one chair as ₹1. Selling 20 chairs brings ₹26, against their cost of ₹20.",
          "Profit \\(= \\frac{26 - 20}{20} \\times 100 = 30\\%\\).",
        ],
        answer: "30%",
      },
      selfCheckExample: {
        prompt: "The cost price of 30 pens equals the selling price of 36 pens. Find the profit or loss percent, to two decimal places.",
        steps: [
          "Selling 36 pens brings what 30 pens cost, so \\(x = 36\\) and \\(y = 30\\).",
          "Loss \\(= \\frac{36 - 30}{36} \\times 100 = 16.67\\%\\).",
        ],
        answer: "16.67% loss",
      },
      practiceSet: [
        { prompt: "The selling price of 15 bags equals the cost price of 18 bags. Find the profit percent.", answer: "20%" },
        { prompt: "At a 40% profit, the selling price of 10 items equals the cost price of how many items?", answer: "14" },
        { prompt: "The selling price of 50 items equals the cost price of 40 items. Find the profit or loss percent.", answer: "20% loss" },
      ],
      pyqExampleId: "a6b902de-70ae-46ba-b38f-2c3dea956e61",
      traps: [
        {
          title: "Dividing by the cost-side count",
          body:
            "When the selling price of 20 chairs equals the cost of 26, the profit of 6 chairs' worth is measured on the 20 sold: 30%, not \\(\\frac{6}{26}\\), about 23%.",
        },
        {
          title: "Mixing up which side is cost",
          body:
            "\"The cost price of 30 equals the selling price of 36\" means he sells 36 to get back what 30 cost, which is a loss. Read which count sits with the selling price before you divide.",
        },
      ],
    },
  ],
};
