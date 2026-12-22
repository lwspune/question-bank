import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_PP_OFFERS_NOTE: SubtopicNote = {
  subtopicName: "Successive Discounts and Offers",
  title: "Successive Discounts and Offers",
  oneLineDefinition:
    "Discounts given one after another multiply, and an article given free is a hidden discount: both turn into one factor on the marked price.",
  whyItMatters:
    "Ten questions in the bank, all MODERATE: six compare two articles with the same marked price sold under different discounts, and four mix free articles with a discount or a stack of discounts. They are wordy, but each one is a single ratio once the factors are written down.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbppof-successive",
      name: "Successive discounts as one factor",
      intuition:
        "Two discounts in a row act like one: multiply what each leaves. And when two articles carry the same marked price, the ratio of what each scheme leaves gives one selling price from the other, with no need to find the marked price.",
      definition:
        "- Discounts of \\(a\\%\\) and then \\(b\\%\\) leave \\(\\left(1 - \\frac{a}{100}\\right)\\left(1 - \\frac{b}{100}\\right)\\) of the marked price. The order does not matter.\n" +
        "- **Single equal discount:** \\(D = a + b - \\frac{ab}{100}\\).\n" +
        "- **Same marked price, two schemes:** \\(SP_2 = SP_1 \\times \\frac{\\text{share left by scheme 2}}{\\text{share left by scheme 1}}\\). Then the profit on the known cost follows.\n" +
        "- **Fast route:** write each share left as a decimal and multiply once: 20% and 25% leave \\(0.8 \\times 0.75 = 0.6\\), a single discount of 40%.",
      formula: {
        label: "Successive discounts",
        latex: "D = a + b - \\frac{ab}{100} \\qquad SP_2 = SP_1 \\times \\frac{1 - \\frac{d}{100}}{\\left(1 - \\frac{a}{100}\\right)\\left(1 - \\frac{b}{100}\\right)}",
        symbols: [
          { symbol: "\\(a\\), \\(b\\)", meaning: "the successive discounts on the first article" },
          { symbol: "\\(d\\)", meaning: "the single discount on the second article" },
          { symbol: "\\(D\\)", meaning: "the single discount equal to \\(a\\) and \\(b\\) together" },
        ],
      },
      authoredExample: {
        prompt: "Two articles cost ₹600 each and carry the same marked price. The first is sold at successive discounts of 25% and 20% for ₹900. The second is sold at a single discount of 50%. Find the profit percent on the second.",
        steps: [
          "The first scheme leaves \\(0.75 \\times 0.8 = 0.6\\) of the marked price, so the marked price is \\(900 \\div 0.6 = 1500\\).",
          "The second sells at \\(0.5 \\times 1500 = 750\\) rupees.",
          "Profit \\(= 150\\) on 600, which is 25%.",
          "Ratio route: \\(900 \\times \\frac{0.5}{0.6} = 750\\).",
        ],
        answer: "25%",
      },
      selfCheckExample: {
        prompt: "What single discount is equal to successive discounts of 30% and 10%?",
        steps: [
          "Share left: \\(0.7 \\times 0.9 = 0.63\\).",
          "Single discount \\(= 1 - 0.63 = 0.37\\), or \\(30 + 10 - 3 = 37\\).",
        ],
        answer: "37%",
      },
      practiceSet: [
        { prompt: "An item marked at ₹2,000 gets successive discounts of 10% and 20%. What is its selling price?", answer: "₹1,440" },
        { prompt: "What single discount is equal to successive discounts of 15% and 20%?", answer: "32%" },
        { prompt: "What single discount is equal to two successive discounts of 50% each?", answer: "75%" },
      ],
      pyqExampleId: "1ddebbbe-efd1-4070-97e5-0cd28cfd8381",
      traps: [
        {
          title: "Adding the discounts",
          body:
            "Discounts of 40% and 50% are not a 90% discount. They leave \\(0.6 \\times 0.5 = 0.3\\) of the marked price, a single discount of 70%.",
        },
        {
          title: "Taking the second discount on the marked price",
          body:
            "The second discount works on the price left after the first. On a ₹1,000 marked price, 20% and then 10% leave ₹720, not ₹700.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbppof-free",
      name: "Free articles and stacked schemes",
      intuition:
        "An article given free is a discount in disguise: the customer pays for some and carries away more. The trader's cost counts every article handed over, but his takings count only the ones paid for.",
      definition:
        "- **Buy \\(n\\), get \\(f\\) free** is a discount of \\(\\frac{f}{n + f}\\) on the value of the goods taken: the customer pays for \\(\\frac{n}{n + f}\\) of them.\n" +
        "- **With a further discount \\(d\\%\\):** takings \\(= n \\times MP \\times \\left(1 - \\frac{d}{100}\\right)\\), cost \\(= (n + f) \\times CP\\).\n" +
        "- **Profit \\(g\\%\\) overall:** \\(\\frac{MP}{CP} = \\frac{\\left(1 + \\frac{g}{100}\\right)(n + f)}{n\\left(1 - \\frac{d}{100}\\right)}\\). The mark-up percent is that ratio minus 1, times 100.\n" +
        "- **Stacked schemes** (free articles, then a volume discount, then another discount): the shares paid multiply, \\(\\frac{n}{n + f} \\times \\left(1 - \\frac{a}{100}\\right)\\left(1 - \\frac{b}{100}\\right)\\). Check any condition, such as a minimum bill, on the amount at that stage.",
      formula: {
        label: "Free articles with a discount",
        latex: "\\frac{MP}{CP} = \\frac{\\left(1 + \\frac{g}{100}\\right)(n + f)}{n\\left(1 - \\frac{d}{100}\\right)}",
        symbols: [
          { symbol: "\\(n\\)", meaning: "articles paid for" },
          { symbol: "\\(f\\)", meaning: "articles given free" },
          { symbol: "\\(d\\)", meaning: "discount percent on the marked price" },
          { symbol: "\\(g\\)", meaning: "overall profit percent" },
        ],
      },
      authoredExample: {
        prompt: "A shop gives 4 pens free with every 16 bought, and also a 20% discount on the marked price. It still makes a 20% profit. By what percent is the marked price above the cost price?",
        steps: [
          "Take the cost as ₹1 a pen. The shop hands over 20 pens, costing ₹20, and needs takings of \\(1.2 \\times 20 = 24\\) rupees.",
          "Takings are \\(16 \\times 0.8 \\times MP = 12.8\\,MP\\).",
          "\\(12.8\\,MP = 24\\), so \\(MP = 1.875\\): the marked price is 87.5% above cost.",
        ],
        answer: "87.5%",
      },
      selfCheckExample: {
        prompt: "A shop offers \"buy 4, get 1 free\" and then a further 10% discount on the bill. What is the effective discount on the value of the goods taken?",
        steps: [
          "The share paid is \\(\\frac{4}{5} \\times 0.9 = 0.72\\).",
          "Effective discount \\(= 1 - 0.72 = 0.28\\).",
        ],
        answer: "28%",
      },
      practiceSet: [
        { prompt: "\"Buy 3, get 1 free\" is equal to what single discount on the goods taken?", answer: "25%" },
        { prompt: "\"Buy 9, get 1 free\" is equal to what single discount on the goods taken?", answer: "10%" },
        {
          prompt: "A trader gives 1 article free with every 5 bought, gives no other discount and makes neither profit nor loss. By what percent is the marked price above the cost price?",
          answer: "20%",
          method: "6 articles cost what 5 sell for: \\(\\frac{MP}{CP} = \\frac{6}{5}\\).",
        },
      ],
      pyqExampleId: "5476d913-72fd-4995-8365-dd9e4f35b5be",
      traps: [
        {
          title: "Leaving the free articles out of the cost",
          body:
            "The trader buys every article he hands over. With 16 paid and 4 free, his cost is for 20 articles, while his takings are for 16.",
        },
        {
          title: "Calling \"buy 4, get 1 free\" a 25% discount",
          body:
            "The free article is 1 of the 5 taken, so the discount on the goods is \\(\\frac{1}{5} = 20\\%\\). The 25% figure compares the free article with the paid ones, which is the wrong base.",
        },
      ],
    },
  ],
};
