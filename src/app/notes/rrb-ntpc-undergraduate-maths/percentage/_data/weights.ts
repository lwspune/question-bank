import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_PP_WEIGHTS_NOTE: SubtopicNote = {
  subtopicName: "Faulty Weights and Article Counts",
  title: "Faulty Weights and Article Counts",
  oneLineDefinition:
    "A dishonest weight charges for more than it gives, so it adds a factor of true weight over weight given on top of any profit or loss on the price.",
  whyItMatters:
    "Fifteen questions in the bank, eleven of them MODERATE: a false weight at cost price, a false weight together with a mark-up and a discount, the weight used for a stated gain, and the cost of some articles equal to the selling price of others. Each needs one ratio on top of the price factor.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rruppfw-weight",
      name: "False weight at the cost price",
      intuition:
        "A grocer who charges for 1,000 g but hands over 875 g has paid only for 875 g. He gains the price of 125 g, and his gain is measured on what the 875 g cost him.",
      definition:
        "- **Gain at cost price:** gain % \\(= \\frac{\\text{true} - \\text{given}}{\\text{given}} \\times 100\\). The base is the weight given, which is what the seller paid for.\n" +
        "- **Weight for a stated gain:** weight given \\(= \\frac{1000}{1 + g}\\) grams for each kilogram, where \\(g\\) is the gain as a decimal.\n" +
        "- **Two false weights:** a trader who gets 1,200 g for each kilogram he pays for and gives 840 g for each kilogram he charges gains \\(\\frac{1200}{840}\\), about 42.86%.\n" +
        "- **Fast route:** 900 g for 1 kg is \\(\\frac{100}{900} = 11\\frac{1}{9}\\%\\); 800 g is 25%; 750 g is \\(33\\frac{1}{3}\\%\\).",
      formula: {
        label: "Gain from a false weight",
        latex: "\\text{gain}\\% = \\frac{\\text{true} - \\text{given}}{\\text{given}} \\times 100",
      },
      authoredExample: {
        prompt: "A grocer sells sugar at cost price but gives 875 g for every kilogram. What is his gain percentage?",
        steps: [
          "He gains \\(1000 - 875 = 125\\) g on goods that cost him 875 g.",
          "\\(\\frac{125}{875} = \\frac{1}{7} = 14\\frac{2}{7}\\%\\).",
        ],
        answer: "\\(14\\frac{2}{7}\\%\\)",
      },
      selfCheckExample: {
        prompt: "A trader sells at cost price and gains 20% by using a false weight. What weight does he give for a kilogram?",
        steps: ["Weight \\(= \\frac{1000}{1.2} = 833\\frac{1}{3}\\) g."],
        answer: "\\(833\\frac{1}{3}\\) g",
      },
      practiceSet: [
        { prompt: "A seller gives 900 g for every kilogram at cost price. What is his gain percentage?", answer: "\\(11\\frac{1}{9}\\%\\)" },
        { prompt: "A vendor uses a 40 g stone in place of a 50 g weight and sells at cost price. What is his gain percentage?", answer: "25%" },
        {
          prompt:
            "A trader receives 1,100 g for every kilogram he pays for and gives 900 g for every kilogram he sells, at the same price per kilogram. What is his gain percentage?",
          answer: "\\(22\\frac{2}{9}\\%\\)",
        },
      ],
      pyqExampleId: "95b808a4-b4be-4e1e-b7d9-5a3834b0fba5",
      traps: [
        {
          title: "Dividing by the true weight",
          body:
            "Giving 800 g for a kilogram gains \\(\\frac{200}{800} = 25\\%\\), not \\(\\frac{200}{1000} = 20\\%\\). The gain is on what the seller paid for, which is the weight he gave.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruppfw-combined",
      name: "False weight together with a price change",
      intuition:
        "The price the buyer pays carries its own factor: a mark-up, a discount, a profit or even a loss. The false weight adds one more factor, true weight over weight given. Multiply the two and the product is the seller's real return on cost.",
      definition:
        "- **Overall factor:** \\(\\frac{\\text{SP}}{\\text{CP}} = (\\text{price factor}) \\times \\frac{1000}{\\text{weight given}}\\).\n" +
        "- **Price factor:** \\(1 + p\\) for a profit, \\(1 - l\\) for a loss, \\((1 + m)(1 - d)\\) for a mark-up and a discount.\n" +
        "- **Weight for a stated overall gain:** weight \\(= 1000 \\times \\frac{\\text{price factor}}{1 + g}\\).\n" +
        "- **Profit in rupees:** the buyer's payment for one \"kilogram\" minus the cost of the grams actually given.\n" +
        "- Read what \"per kg\" means: per kilogram the buyer pays for, or per real kilogram of goods. The two give different rupee answers.",
      formula: {
        label: "Return with a false weight",
        latex: "\\frac{\\text{SP}}{\\text{CP}} = (\\text{price factor}) \\times \\frac{1000}{w}",
        symbols: [{ symbol: "\\(w\\)", meaning: "grams given for each kilogram charged" }],
      },
      authoredExample: {
        prompt:
          "A dealer marks tea 25% above cost, gives a 4% discount, and gives 960 g for every kilogram. What is his overall profit percentage?",
        steps: [
          "Price factor \\(= 1.25 \\times 0.96 = 1.2\\).",
          "Weight factor \\(= \\frac{1000}{960} = \\frac{25}{24}\\).",
          "\\(1.2 \\times \\frac{25}{24} = 1.25\\): a 25% profit.",
        ],
        answer: "25%",
      },
      selfCheckExample: {
        prompt:
          "A shopkeeper says he sells at a 10% loss but gains 20% by using a false weight. What weight does he give for a kilogram?",
        steps: ["\\(0.9 \\times \\frac{1000}{w} = 1.2\\).", "\\(w = \\frac{900}{1.2} = 750\\) g."],
        answer: "750 g",
      },
      practiceSet: [
        {
          prompt: "A trader sells at a 10% profit and gives 880 g for every kilogram. What is his overall profit percentage?",
          answer: "25%",
        },
        {
          prompt:
            "Rice bought at ₹50 a kg is marked at ₹60 a kg and sold at a 10% discount, with 900 g given for every kilogram. What is the profit percentage?",
          answer: "20%",
        },
        {
          prompt:
            "Rice bought at ₹50 a kg is marked at ₹60 a kg and sold at a 10% discount, with 900 g given for every kilogram. What is the profit in rupees on each kilogram the buyer pays for?",
          answer: "₹9",
        },
      ],
      pyqExampleId: "b86a75d5-719d-4f6c-9b3f-afcef905c191",
      traps: [
        {
          title: "Adding the two gains",
          body:
            "A 10% profit on price with 900 g for a kilogram is not \\(10 + 11\\frac{1}{9}\\%\\). Multiply: \\(1.1 \\times \\frac{10}{9} = 1.2222\\), a \\(22\\frac{2}{9}\\%\\) profit.",
        },
        {
          title: "Finding the cost of a full kilogram",
          body:
            "With 800 g given, the seller's cost for one sale is the cost of 800 g. Setting the payment against the cost of 1,000 g leaves out the gain from the weight.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruppfw-counts",
      name: "Articles bought and sold in counts",
      intuition:
        "If the cost of 30 pens equals the selling price of 24, then 24 pens bring in what 30 cost. The seller gains the cost of 6 pens on every 24 he sells, and those 24 are his base.",
      definition:
        "- **CP of \\(a\\) articles \\(=\\) SP of \\(b\\) articles:** gain % \\(= \\frac{a - b}{b} \\times 100\\) when \\(a > b\\); a loss of \\(\\frac{b - a}{b} \\times 100\\) when \\(a < b\\).\n" +
        "- **Count for a stated profit:** \\(b = \\frac{a}{1 + p}\\).\n" +
        "- **\"\\(k\\) for a rupee\":** the price of one is \\(\\frac{1}{k}\\). The number sold for a rupee goes down as the price goes up, so new count \\(=\\) old count \\(\\times \\frac{\\text{old factor}}{\\text{new factor}}\\).\n" +
        "- **Bought at \\(x\\) a rupee, sold at \\(y\\) a rupee:** gain % \\(= \\frac{x - y}{y} \\times 100\\).",
      formula: {
        label: "Cost of a articles equals the price of b",
        latex: "\\text{gain}\\% = \\frac{a - b}{b} \\times 100",
      },
      authoredExample: {
        prompt: "The cost price of 30 pens equals the selling price of 24 pens. What is the profit percentage?",
        steps: [
          "Let one pen cost 1. Then 24 pens sell for 30.",
          "Profit \\(= \\frac{30 - 24}{24} \\times 100 = 25\\%\\).",
        ],
        answer: "25%",
      },
      selfCheckExample: {
        prompt: "By selling oranges at 12 for a rupee, a man loses 20%. How many must he sell for a rupee to gain 20%?",
        steps: [
          "The count goes as the inverse of the price factor: \\(12 \\times \\frac{0.8}{1.2} = 8\\).",
        ],
        answer: "8",
      },
      practiceSet: [
        { prompt: "A trader buys 40 articles and sells them for the cost price of 50. What is his profit percentage?", answer: "25%" },
        {
          prompt: "The selling price of 18 articles equals the cost price of 15. What is the profit or loss percentage?",
          answer: "A loss of \\(16\\frac{2}{3}\\%\\)",
        },
        { prompt: "A man buys lemons at 6 for a rupee and sells them at 4 for a rupee. What is his gain percentage?", answer: "50%" },
      ],
      pyqExampleId: "30736161-9028-4ea3-80c1-cc6127f7c6d6",
      traps: [
        {
          title: "Dividing by the larger count",
          body:
            "When the cost of 20 equals the price of 16, the profit is \\(\\frac{4}{16} = 25\\%\\), not \\(\\frac{4}{20} = 20\\%\\). The base is the number of articles actually sold.",
        },
        {
          title: "Moving the count the same way as the price",
          body:
            "To gain more, he must sell fewer for a rupee, not more. A higher price per article means a smaller number for the same rupee.",
        },
      ],
    },
  ],
};
