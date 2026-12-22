import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_PP_PROFIT_NOTE: SubtopicNote = {
  subtopicName: "Profit and Loss",
  title: "Profit and Loss",
  oneLineDefinition:
    "Profit and loss percentages are taken on the cost price, so write each one as a factor of the cost price: a 20% profit means the selling price is 1.2 times the cost price.",
  whyItMatters:
    "Twenty-two questions in the bank, fourteen of them from the 2025 shifts and eighteen EASY: cost and selling price, prices per dozen or per kg, the overall result on several items, and short weights. The one rule behind all of them is that profit percent is on the cost price; the skill that saves time is choosing a convenient cost, usually 100, to work with.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslpppl-cost",
      name: "Cost price, selling price and profit percent",
      intuition:
        "The cost price is what the seller paid, so it is the base for every profit or loss percent. A profit of ₹30 on a cost of ₹120 is 25%, whatever the selling price looks like.",
      definition:
        "- Profit \\(=\\) SP \\(-\\) CP; profit percent \\(= \\frac{\\text{profit}}{\\text{CP}} \\times 100\\). A loss works the same way with CP \\(-\\) SP.\n" +
        "- At a profit of \\(p\\%\\), \\(SP = CP \\times \\left(1 + \\frac{p}{100}\\right)\\); at a loss of \\(l\\%\\), \\(SP = CP \\times \\left(1 - \\frac{l}{100}\\right)\\). To find CP, divide SP by the factor.\n" +
        "- **Profit given on the selling price:** if the profit is \\(x\\%\\) of SP, take SP as 100, so CP is \\(100 - x\\) and the profit on cost is \\(\\frac{x}{100 - x} \\times 100\\%\\).\n" +
        "- **'a% of CP equals b% of SP'** means \\(\\frac{SP}{CP} = \\frac{a}{b}\\).\n" +
        "- **Two prices for the same article:** if selling for ₹D more raises the profit from \\(p_1\\%\\) to \\(p_2\\%\\), then \\((p_2 - p_1)\\%\\) of CP is D.\n" +
        "- **Fast route:** a new SP for a new profit is old SP \\(\\times \\frac{100 + p_2}{100 + p_1}\\), with no need to find CP. This holds only while the cost stays the same.",
      formula: {
        label: "Selling price from cost price, and profit percent",
        latex: "SP = CP\\left(1 + \\frac{p}{100}\\right), \\qquad \\text{profit}\\% = \\frac{SP - CP}{CP} \\times 100",
      },
      authoredExample: {
        prompt: "A lamp bought for ₹640 is sold for ₹800. Find the profit percent.",
        steps: [
          "Profit \\(= 800 - 640 = 160\\).",
          "Profit percent \\(= \\frac{160}{640} \\times 100 = 25\\%\\), on the cost price.",
          "Check: \\(640 \\times 1.25 = 800\\).",
        ],
        answer: "25%",
      },
      selfCheckExample: {
        prompt: "A watch is sold for ₹1,190 at a loss of 15%. What was its cost price?",
        steps: [
          "At a 15% loss, SP is 85% of CP.",
          "CP \\(= \\frac{1190}{0.85} = 1400\\).",
        ],
        answer: "₹1,400",
      },
      practiceSet: [
        { prompt: "The profit on an article is 20% of its selling price. What is the profit percent on its cost price?", answer: "25%" },
        { prompt: "60% of the cost price of an article equals 50% of its selling price. Find the profit percent.", answer: "20%" },
        { prompt: "An article sold at a 12% profit would bring ₹36 more if sold at an 18% profit. Find its cost price.", answer: "₹600" },
        { prompt: "A cycle bought for ₹2,400 is sold at a loss of \\(12\\frac{1}{2}\\%\\). Find the selling price.", answer: "₹2,100" },
      ],
      pyqExampleId: "7c947091-3c17-4e51-9292-be78413d4084",
      traps: [
        {
          title: "Taking the profit percent on the selling price",
          body: "A gain of ₹30 on a sale of ₹150 means the cost was ₹120, so the profit is 25% on cost. Dividing 30 by 150 gives 20%, the wrong base.",
        },
        {
          title: "Finding the cost price by taking the percentage off the selling price",
          body: "An article sold for ₹660 at a 10% profit cost \\(\\frac{660}{1.1} = 600\\). Taking 10% off 660 gives 594, which is wrong, because the 10% was of the cost.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslpppl-unit",
      name: "Prices per dozen, per kg and per item",
      intuition:
        "A seller who buys by the dozen and sells by the piece is quoting two prices for different amounts. Bring both to the same amount, one item or one kg, and the profit becomes an ordinary comparison.",
      definition:
        "- Change the buying price and the selling price to the price of ONE item (or one kg), or to a common lot such as the LCM of the lot sizes. A score is 20 and a dozen is 12.\n" +
        "- **Spoilt goods:** the money he must receive (cost plus the profit he wants) stays the same; divide it by the quantity that is left to sell.\n" +
        "- **'Profit equals the SP of k items' when n items are sold:** the cost of n items equals the SP of \\(n - k\\) items, so profit percent \\(= \\frac{k}{n - k} \\times 100\\).\n" +
        "- **Two lots at two prices:** set the quantities from the given ratio first, then add the costs.",
      formula: {
        label: "Profit equal to the selling price of k out of n items",
        latex: "\\text{profit}\\% = \\frac{k}{n - k} \\times 100",
      },
      authoredExample: {
        prompt: "Pens are bought at ₹90 a dozen and sold at ₹10 each. Find the profit percent.",
        steps: [
          "Cost of one pen \\(= \\frac{90}{12} = 7.50\\).",
          "Profit on one pen \\(= 10 - 7.50 = 2.50\\).",
          "Profit percent \\(= \\frac{2.5}{7.5} \\times 100 = 33\\frac{1}{3}\\%\\).",
        ],
        answer: "\\(33\\frac{1}{3}\\%\\)",
      },
      selfCheckExample: {
        prompt: "A grocer sells 24 kg of rice for ₹1,200 and makes a profit equal to the selling price of 4 kg. What is his profit percent?",
        steps: [
          "The cost of 24 kg equals the selling price of \\(24 - 4 = 20\\) kg.",
          "Profit percent \\(= \\frac{4}{20} \\times 100 = 20\\%\\).",
          "Check: SP is ₹50 a kg, so the cost is \\(20 \\times 50 = 1000\\) and the profit ₹200, which is 20% of 1,000.",
        ],
        answer: "20%",
      },
      practiceSet: [
        { prompt: "Oranges bought at 10 for ₹40 are sold at 8 for ₹40. Find the profit percent.", answer: "25%" },
        { prompt: "A dealer buys 200 kg of onions for ₹6,000, and 20 kg rot. At what price per kg must he sell the rest to gain 20% on his outlay?", answer: "₹40 per kg" },
        { prompt: "Bananas bought at ₹48 a dozen are sold at ₹5 each. What is the profit on 36 bananas?", answer: "₹36" },
      ],
      pyqExampleId: "65642102-d3a1-469f-86c5-b593540ba066",
      traps: [
        {
          title: "Comparing a price per dozen with a price per score directly",
          body: "₹240 a score and ₹156 a dozen are ₹12 and ₹13 an item. Change both prices to one item before you compare them.",
        },
        {
          title: "Spreading the cost over the spoilt goods too",
          body: "If part of the stock is spoilt, the whole cost must still be earned back from what is left. Divide the money he needs by the quantity he can actually sell.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslpppl-overall",
      name: "Overall profit on two or more items",
      intuition:
        "The overall result is total profit against total cost. Each item's percentage counts in proportion to its cost, so a big loss on a cheap item can matter less than a small gain on a dear one.",
      definition:
        "- Overall percent \\(= \\frac{\\text{total profit} - \\text{total loss}}{\\text{total cost}} \\times 100\\).\n" +
        "- **Equal costs:** the overall percent is the plain average of the separate percents. Unequal costs: weight each percent by its cost.\n" +
        "- **Equal selling prices, a gain of \\(x\\%\\) on one and a loss of \\(x\\%\\) on the other:** always an overall LOSS of \\(\\frac{x^2}{100}\\%\\). This shortcut needs equal SPs; with equal costs the result is no profit, no loss.\n" +
        "- **Break even:** profit on one must equal loss on the other, so \\(p\\% \\times CP_1 = l\\% \\times CP_2\\), which gives \\(CP_1 : CP_2 = l : p\\).",
      formula: {
        label: "Overall profit percent, and equal selling prices",
        latex:
          "\\text{overall}\\% = \\frac{\\text{total profit} - \\text{total loss}}{\\text{total CP}} \\times 100, \\qquad \\text{same SP: loss} = \\frac{x^2}{100}\\%",
      },
      authoredExample: {
        prompt: "A trader buys 10 chairs at ₹500 each. He sells 6 of them at a 25% profit and the other 4 at a 5% loss. Find his overall profit percent.",
        steps: [
          "Profit on 6 chairs \\(= 6 \\times 125 = 750\\). Loss on 4 chairs \\(= 4 \\times 25 = 100\\).",
          "Net profit \\(= 650\\) on a total cost of 5,000: \\(\\frac{650}{5000} \\times 100 = 13\\%\\).",
          "Check, since the chairs cost the same: \\(\\frac{6 \\times 25 - 4 \\times 5}{10} = \\frac{130}{10} = 13\\%\\).",
        ],
        answer: "13% profit",
      },
      selfCheckExample: {
        prompt: "Two phones are sold for ₹12,000 each, one at a 10% gain and the other at a 10% loss. What is the overall result?",
        steps: [
          "Equal selling prices with an equal gain and loss give a loss of \\(\\frac{10^2}{100} = 1\\%\\).",
          "Check: the costs are \\(\\frac{12000}{1.1} \\approx 10909\\) and \\(\\frac{12000}{0.9} \\approx 13333\\), about 24,242 in all, against sales of 24,000.",
        ],
        answer: "A loss of 1%",
      },
      practiceSet: [
        { prompt: "Two items costing ₹300 and ₹200 are sold at a 30% profit and a 15% loss. Find the overall profit percent.", answer: "12%" },
        { prompt: "One article is sold at a 15% profit and another at a 5% loss. In what ratio must their cost prices be for no overall profit or loss?", answer: "1 : 3" },
        { prompt: "Three items of equal cost are sold at profits of 10%, 20% and 30%. Find the overall profit percent.", answer: "20%" },
        { prompt: "Two items are sold for ₹500 each, one at a 30% gain and the other at a 30% loss. What is the overall result?", answer: "A loss of 9%" },
      ],
      pyqExampleId: "37300642-edd9-4536-b322-6aaa95f125f6",
      traps: [
        {
          title: "Averaging the percentages when the costs differ",
          body: "A 30% profit on ₹300 and a 15% loss on ₹200 give 12% overall, not \\(\\frac{30 - 15}{2} = 7.5\\%\\). The plain average works only when the costs are equal.",
        },
        {
          title: "Expecting an equal gain and loss to cancel",
          body: "When the two SELLING prices are equal, a gain and a loss of the same percent always leave a loss, because the loss is on the larger cost.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslpppl-weights",
      name: "Short weights and false measures",
      intuition:
        "A dishonest seller charges for a full kilogram but hands over less. His cost is only for the goods he actually gives, so his true profit is bigger than the profit he claims.",
      definition:
        "- Using a weight \\(w\\%\\) short, he gives \\(\\frac{100 - w}{100}\\) of what he charges for.\n" +
        "- His real ratio is \\(\\frac{SP}{CP} = \\frac{\\text{price factor}}{\\text{fraction given}}\\): a profit (or loss) multiplies, the short weight divides.\n" +
        "- **Selling at cost with a short weight:** gain percent \\(= \\frac{\\text{weight short}}{\\text{weight given}} \\times 100\\). With 960 g for a kg, that is \\(\\frac{40}{960} \\times 100 = 4\\frac{1}{6}\\%\\).\n" +
        "- **Fast route:** take the cost of 1 kg as ₹100, write what he charges and what the goods he gives cost him, and compare.",
      formula: {
        label: "True profit with a short weight",
        latex: "\\frac{SP}{CP} = \\frac{1 + \\frac{p}{100}}{\\text{fraction of the weight given}}",
      },
      authoredExample: {
        prompt: "A shopkeeper sells at a 10% loss but gives only 80% of the weight he charges for. What is his real profit or loss percent?",
        steps: [
          "Take the cost of 1 kg as ₹100. He charges ₹90 for a 'kilogram'.",
          "He gives 0.8 kg, which cost him ₹80.",
          "\\(\\frac{90}{80} = 1.125\\), a profit of 12.5%.",
        ],
        answer: "A profit of 12.5%",
      },
      selfCheckExample: {
        prompt: "A grocer sells at cost price but uses a weight of 900 g for 1 kg. Find his gain percent.",
        steps: [
          "He charges for 1,000 g and gives 900 g, so he gains 100 g on every 900 g he gives.",
          "\\(\\frac{100}{900} \\times 100 = 11\\frac{1}{9}\\%\\).",
        ],
        answer: "\\(11\\frac{1}{9}\\%\\)",
      },
      practiceSet: [
        { prompt: "A trader charges 20% above cost and gives 20% less weight. Find his gain percent.", answer: "50%" },
        { prompt: "A milkman sells at cost but gives 950 ml for every litre. Find his gain percent.", answer: "\\(5\\frac{5}{19}\\%\\)" },
        { prompt: "Selling at cost, a seller gains 25% by using a false weight. How many grams does he give for 1 kg?", answer: "800 g" },
      ],
      pyqExampleId: "7d45c875-5340-4c94-ac32-0d823c7883d2",
      traps: [
        {
          title: "Subtracting the short weight from the profit",
          body: "Charging 20% above cost and giving 20% less weight is a gain of 50% (\\(\\frac{1.2}{0.8} = 1.5\\)), not 0% and not 40%. The short weight divides, it does not subtract.",
        },
        {
          title: "Dividing the gain by the full weight",
          body: "With 960 g given for a kg at cost price, the gain is 40 g on the 960 g he hands over: \\(4\\frac{1}{6}\\%\\), not 4%.",
        },
      ],
    },
  ],
};
