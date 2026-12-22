import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_PP_DISCOUNT_NOTE: SubtopicNote = {
  subtopicName: "Marked Price and Discount",
  title: "Marked Price and Discount",
  oneLineDefinition:
    "A discount is a percentage of the marked price, so the selling price is the marked price times one minus the discount, and several discounts multiply.",
  whyItMatters:
    "Thirty-one questions in the bank, the biggest page of this chapter, with twenty-two from the 2025 shifts and twenty-six EASY: one discount, a mark-up followed by a discount, and two or three discounts in a row. Every one is a short chain of factors, so these are the quickest marks in the chapter once you read the chain in the right order.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslppdi-single",
      name: "One discount on the marked price",
      intuition:
        "The marked price (list price) is the price on the tag. A discount is taken off that tag price, so the marked price is the base for the discount, just as the cost price is the base for profit.",
      definition:
        "- \\(SP = MP \\times \\left(1 - \\frac{d}{100}\\right)\\), so a 15% discount leaves 85% of the marked price.\n" +
        "- **Marked price from the selling price:** divide SP by the factor, never add the discount back on SP.\n" +
        "- Discount percent \\(= \\frac{MP - SP}{MP} \\times 100\\). For a lot of items, use the marked price of the whole lot.\n" +
        "- **Raise the tag, then discount back:** raising the marked price by \\(r\\%\\) and selling at the old price is a discount of \\(\\frac{r}{100 + r} \\times 100\\%\\).\n" +
        "- **MP stated as a percent of the discount:** take the discount as 100; then MP is the given percent and SP is MP minus 100.",
      formula: {
        label: "Selling price after a discount, and the discount percent",
        latex: "SP = MP\\left(1 - \\frac{d}{100}\\right), \\qquad d\\% = \\frac{MP - SP}{MP} \\times 100",
      },
      authoredExample: {
        prompt: "A jacket marked ₹2,400 is sold for ₹2,040. What discount percent was given?",
        steps: [
          "Discount \\(= 2400 - 2040 = 360\\).",
          "On the marked price: \\(\\frac{360}{2400} \\times 100 = 15\\%\\).",
          "Check: \\(2400 \\times 0.85 = 2040\\).",
        ],
        answer: "15%",
      },
      selfCheckExample: {
        prompt: "After a discount of 35%, a bag costs ₹1,170. What was its marked price?",
        steps: [
          "After 35% off, the bag sells at 65% of the marked price.",
          "MP \\(= \\frac{1170}{0.65} = 1800\\).",
        ],
        answer: "₹1,800",
      },
      practiceSet: [
        { prompt: "Find the selling price of a fan marked ₹3,600 when an 8% discount is given.", answer: "₹3,312" },
        { prompt: "A shop raises its marked prices by 25% and then gives a discount that brings each price back to the old one. What is the discount percent?", answer: "20%" },
        { prompt: "The marked price of an article is 200% of the discount on it. What percent of the marked price is the selling price?", answer: "50%" },
        { prompt: "A dozen notebooks marked ₹600 in all are sold for ₹540. What is the discount percent?", answer: "10%" },
      ],
      pyqExampleId: "19d45e84-1b20-4fac-95c4-12263fb204fe",
      traps: [
        {
          title: "Adding the discount back on the selling price",
          body: "A selling price of ₹1,700 after a 15% discount means MP \\(= \\frac{1700}{0.85} = 2000\\). Adding 15% to 1,700 gives 1,955, a wrong option built on the wrong base.",
        },
        {
          title: "Expecting a raise and an equal discount to cancel",
          body: "Raising a tag by 25% needs a discount of 20%, not 25%, to get back to the old price. A 25% discount would leave the price at 93.75% of the old one.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslppdi-markup",
      name: "Mark-up, discount and profit together",
      intuition:
        "Three prices sit in a row: the cost price, the marked price above it, and the selling price between them after the discount. The mark-up is on the cost, the discount on the marked price, and the profit on the cost again.",
      definition:
        "- Chain: \\(CP \\xrightarrow{\\times (1 + m/100)} MP \\xrightarrow{\\times (1 - d/100)} SP\\).\n" +
        "- So \\(\\frac{SP}{CP} = \\left(1 + \\frac{m}{100}\\right)\\left(1 - \\frac{d}{100}\\right)\\). As two changes, the profit is \\(m - d - \\frac{md}{100}\\) percent.\n" +
        "- **Discount for a target profit:** take CP as 100; SP is \\(100 + p\\) and MP is \\(100 + m\\); the discount is \\(\\frac{MP - SP}{MP} \\times 100\\).\n" +
        "- **Marked price for a given discount and profit:** \\(\\frac{MP}{CP} = \\frac{1 + p/100}{1 - d/100}\\).\n" +
        "- A short measure in the same question divides, as on the profit page.\n" +
        "- **Fast route:** with CP as 100, every price in the chain is a number you can read off; only scale to rupees at the end.",
      formula: {
        label: "Profit after a mark-up and a discount, and the marked price needed",
        latex:
          "\\frac{SP}{CP} = \\left(1 + \\frac{m}{100}\\right)\\left(1 - \\frac{d}{100}\\right), \\qquad \\frac{MP}{CP} = \\frac{1 + \\frac{p}{100}}{1 - \\frac{d}{100}}",
      },
      authoredExample: {
        prompt: "A trader marks his goods 60% above the cost price and allows a discount of 25%. Find his profit percent.",
        steps: [
          "Take CP as 100. MP is 160.",
          "SP \\(= 160 \\times 0.75 = 120\\), so the profit is 20 on 100.",
          "Check: \\(60 - 25 - \\frac{60 \\times 25}{100} = 35 - 15 = 20\\%\\).",
        ],
        answer: "20% profit",
      },
      selfCheckExample: {
        prompt: "A shopkeeper marks an item 50% above its cost price. What discount can he give and still make a profit of 20%?",
        steps: [
          "Take CP as 100: MP is 150 and the SP he needs is 120.",
          "Discount \\(= \\frac{150 - 120}{150} \\times 100 = 20\\%\\).",
        ],
        answer: "20%",
      },
      practiceSet: [
        { prompt: "An item that cost ₹800 is marked ₹1,000 and sold at a 12% discount. Find the profit percent.", answer: "10%" },
        { prompt: "Goods are marked 40% above cost and sold at a 20% discount. What is the profit percent?", answer: "12%" },
        { prompt: "A seller gives a 20% discount and still gains 20%. By what percent is his marked price above the cost price?", answer: "50%" },
      ],
      pyqExampleId: "1acb6bd9-c441-4298-b48f-f541addf2096",
      traps: [
        {
          title: "Subtracting the discount from the mark-up",
          body: "A mark-up of 30% and a discount of 10% give a profit of 17% (\\(1.3 \\times 0.9 = 1.17\\)), not 20%. The discount is on the marked price, which is bigger than the cost.",
        },
        {
          title: "Taking the discount on the cost price",
          body: "A discount is always a percentage of the marked price. Only the mark-up and the profit are percentages of the cost price.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslppdi-successive",
      name: "Successive discounts",
      intuition:
        "With two discounts, the second one is taken off the price that is left after the first, so it takes off less than it would from the full tag. That is why two discounts together are always a little less than their sum.",
      definition:
        "- Each later discount works on the already reduced price, so the factors multiply: \\(SP = MP\\left(1 - \\frac{a}{100}\\right)\\left(1 - \\frac{b}{100}\\right)\\).\n" +
        "- **Single equivalent discount of two:** \\(a + b - \\frac{ab}{100}\\). For three, combine two first and then the third.\n" +
        "- The order of the discounts does not change the final price.\n" +
        "- **A missing discount:** if a single discount \\(D\\%\\) equals \\(a\\%\\) followed by \\(x\\%\\), then \\(1 - \\frac{x}{100} = \\frac{1 - D/100}{1 - a/100}\\).\n" +
        "- Costs added after buying (transport, repairs) go onto the cost price once the discounts are done.",
      formula: {
        label: "Single discount equal to two successive discounts",
        latex: "\\text{single} = a + b - \\frac{ab}{100}\\,\\%, \\qquad SP = MP\\left(1 - \\frac{a}{100}\\right)\\left(1 - \\frac{b}{100}\\right)",
      },
      authoredExample: {
        prompt: "A television marked ₹30,000 is sold at successive discounts of 20% and 15%. Find its selling price.",
        steps: [
          "After 20% off: \\(30000 \\times 0.8 = 24000\\).",
          "After a further 15% off: \\(24000 \\times 0.85 = 20400\\).",
          "Check: single discount \\(= 20 + 15 - 3 = 32\\%\\), and 68% of 30,000 is 20,400.",
        ],
        answer: "₹20,400",
      },
      selfCheckExample: {
        prompt: "Find the single discount equal to successive discounts of 30% and 20%.",
        steps: [
          "\\(30 + 20 - \\frac{30 \\times 20}{100} = 50 - 6 = 44\\%\\).",
          "Check: \\(0.7 \\times 0.8 = 0.56\\), which leaves 56%.",
        ],
        answer: "44%",
      },
      practiceSet: [
        { prompt: "What single discount equals two successive discounts of 10% each?", answer: "19%" },
        { prompt: "A single discount of 28% equals a 10% discount followed by a second discount. What is the second discount?", answer: "20%" },
        { prompt: "An item marked ₹5,000 is sold after successive discounts of 20%, 10% and 5%. Find the final price.", answer: "₹3,420" },
        { prompt: "Is a discount of 20% followed by 10% the same as 10% followed by 20%?", answer: "Yes: both equal a single discount of 28%" },
      ],
      pyqExampleId: "01355be6-cddf-46af-a4fe-f2059fc41e6e",
      traps: [
        {
          title: "Adding successive discounts",
          body: "Discounts of 25% and 20% in a row equal a single discount of 40% (\\(0.75 \\times 0.8 = 0.6\\)), not 45%.",
        },
        {
          title: "Taking the second discount on the marked price",
          body: "After a 20% discount on ₹1,000 the price is ₹800, and a further 10% is ₹80, not ₹100. Each discount after the first is on the reduced price.",
        },
      ],
    },
  ],
};
