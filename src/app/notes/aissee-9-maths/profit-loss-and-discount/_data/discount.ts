import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_PL_DISCOUNT_NOTE: SubtopicNote = {
  subtopicName: "Discount and Marked Price",
  title: "Discount and Marked Price",
  oneLineDefinition:
    "A discount is a reduction on the marked price, always worked out as a percentage of the marked price, and two discounts in a row are applied one after the other.",
  whyItMatters:
    "Six of the chapter's 16 questions are on discounts. Three use one discount (a marked price from the selling price, and two cost prices when a discount still leaves a profit), and three use two discounts one after another (a single equivalent discount, two shop offers compared, and an off-season offer on top of a sale).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9pldi-discount",
      name: "Marked price, discount and selling price",
      intuition:
        "The marked price is the price on the tag. Take 100 as the marked price: a 15% discount means you pay 85. So the selling price is 85% of the marked price, and going back from what you paid to the tag means dividing by 0.85.",
      definition:
        "- **Discount = MP − SP**, and **discount % is always on the marked price**.\n" +
        "- **SP = MP × (100 − d) ÷ 100.**\n" +
        "- Going back: **MP = SP × 100 ÷ (100 − d).**\n" +
        "- **Discount and profit together**: find the SP from the MP and the discount, then CP = SP × 100 ÷ (100 + gain%).",
      formula: {
        label: "Discount",
        latex: "\\text{SP} = \\text{MP} \\times \\frac{100 - d}{100} \\qquad \\text{MP} = \\text{SP} \\times \\frac{100}{100 - d}",
        symbols: [
          { symbol: "MP", meaning: "marked price, the price on the tag" },
          { symbol: "d", meaning: "discount percent" },
        ],
      },
      authoredExample: {
        prompt: "A jacket is marked ₹ 2,000. The shop gives a 12% discount and still makes a 10% profit. Find the cost price.",
        steps: [
          "SP \\(= 2000 \\times \\frac{88}{100} = 1760\\).",
          "This is 110% of the cost: CP \\(= 1760 \\times \\frac{100}{110} = 1600\\).",
        ],
        answer: "₹ 1,600",
      },
      selfCheckExample: {
        prompt: "After a 20% discount a lamp sells for ₹ 960. Find its marked price.",
        steps: ["\\(\\text{MP} = 960 \\times \\frac{100}{80}\\)."],
        answer: "₹ 1,200",
      },
      practiceSet: [
        { prompt: "A shirt marked ₹ 750 is sold at a 16% discount. Find the selling price.", answer: "750 × 0.84 = ₹ 630" },
        { prompt: "A pen marked ₹ 80 is sold for ₹ 68. Find the discount percent.", answer: "12 ÷ 80 × 100 = 15%" },
        { prompt: "After a 25% discount, a toy sells for ₹ 450. Find its marked price.", answer: "450 × 100 ÷ 75 = ₹ 600" },
        { prompt: "A radio marked ₹ 1,200 is sold at a 10% discount and the shopkeeper still gains 8%. Find the cost price.", answer: "SP ₹ 1,080, CP 1080 × 100 ÷ 108 = ₹ 1,000" },
      ],
      pyqExampleId: "eebaa279-f67e-4d1a-ae3b-337f03a698b7",
      traps: [
        {
          title: "Adding the discount back to the selling price",
          body: "If ₹ 510 is paid after a 15% discount, the marked price is 510 × 100 ÷ 85 = ₹ 600, not 510 + 15% of 510 = ₹ 586.50.",
        },
        {
          title: "Mixing up the two bases",
          body: "Discount percent is on the marked price; profit percent is on the cost price. Use the right base for each step.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9pldi-successive",
      name: "Two discounts one after another",
      intuition:
        "A second discount is taken off the price that is left after the first, not off the original tag. So 50% off and then 40% off leaves 60% of half the price, which is 30% of the tag: a total of 70% off, not 90%.",
      definition:
        "- Apply the **first discount**, then the **second on what is left**.\n" +
        "- **Price paid = MP × (100 − a) ÷ 100 × (100 − b) ÷ 100.**\n" +
        "- **Single equivalent discount = a + b − (a × b ÷ 100).**\n" +
        "- The order of the two discounts does not change the final price.\n" +
        "- Two discounts in a row are always **less** than their sum.",
      formula: {
        label: "Successive discounts",
        latex: "\\text{single discount} = a + b - \\frac{ab}{100} \\qquad \\text{price paid} = \\text{MP} \\times \\frac{100 - a}{100} \\times \\frac{100 - b}{100}",
        symbols: [
          { symbol: "a, b", meaning: "the two discount percents" },
        ],
      },
      authoredExample: {
        prompt: "A shop gives 10% off and then a further 5% off on a marked price of ₹ 4,000. Find the price paid and the single equivalent discount.",
        steps: [
          "After 10% off: \\(4000 \\times 0.9 = 3600\\). After a further 5% off: \\(3600 \\times 0.95 = 3420\\).",
          "Single discount \\(= 10 + 5 - \\frac{10 \\times 5}{100} = 14.5\\%\\). Check: \\(580 \\div 4000 = 14.5\\%\\).",
        ],
        answer: "₹ 3,420; 14.5%",
      },
      selfCheckExample: {
        prompt: "Find the single discount equal to successive discounts of 30% and 20%.",
        steps: ["\\(30 + 20 - \\frac{30 \\times 20}{100}\\)."],
        answer: "44%",
      },
      practiceSet: [
        { prompt: "A bag marked ₹ 1,000 gets successive discounts of 20% and 15%. Find the price paid.", answer: "800, then ₹ 680" },
        { prompt: "Find the single discount equal to successive discounts of 10% and 10%.", answer: "10 + 10 − 1 = 19%" },
        { prompt: "Is a 25% discount followed by a 20% discount the same as a single 45% discount?", answer: "No: it equals a single 40% discount" },
        { prompt: "On an item marked ₹ 2,000, which is cheaper: one 35% discount, or 20% followed by 15%?", answer: "One 35% discount: ₹ 1,300 against ₹ 1,360" },
      ],
      pyqExampleId: "856b088a-d995-4e55-9507-77b1abbcb816",
      traps: [
        {
          title: "Adding the two discounts",
          body: "15% then 10% is not 25% off. It is 15 + 10 − 1.5 = 23.5% off, because the 10% is taken from a smaller price.",
        },
        {
          title: "Taking the second discount off the tag",
          body: "The second discount is on the price after the first. On ₹ 1,000 with 20% then 10%, the second cut is 10% of ₹ 800, not of ₹ 1,000.",
        },
      ],
    },
  ],
};
