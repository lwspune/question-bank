import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_AT_PROFIT_NOTE: SubtopicNote = {
  subtopicName: "Profit, Loss and Discount",
  title: "Profit, Loss and Discount",
  oneLineDefinition:
    "Measure profit and loss on the cost price, follow an article through two sales, and link the marked price, the discount and the profit in one line.",
  whyItMatters:
    "Twelve questions in the bank: six work from cost and selling price, three follow two sales in a row, and three bring in a discount on the marked price.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpscgatpr-basic",
      name: "Cost price, selling price and profit percent",
      intuition:
        "Profit (नफा) and loss (तोटा) are always measured against what the seller paid. Everything the seller spends before the sale, repairs and transport too, belongs in the cost.",
      definition:
        "1. **Cost price (CP)** = purchase price + any repair, transport or other cost before the sale.\n" +
        "2. **Profit** = SP − CP; **profit %** = profit ÷ CP × 100. A loss is the same with CP − SP.\n" +
        "3. **SP from CP:** SP = CP × (1 + profit%/100), or CP × (1 − loss%/100).\n" +
        "- **CP from SP:** divide, do not subtract. SP = ₹ 330 at a 10% profit means CP = 330 ÷ 1.1 = ₹ 300.\n" +
        "- **CP as a share of SP:** if CP is 80% of SP, the profit is 20 on a cost of 80, which is 25%.",
      authoredExample: {
        prompt: "A trader buys a cycle for ₹ 2,400, spends ₹ 300 on new tyres and sells it for ₹ 3,240. What is his profit percent?",
        steps: [
          "Cost price = 2,400 + 300 = ₹ 2,700.",
          "Profit = 3,240 − 2,700 = ₹ 540.",
          "Profit % = 540 ÷ 2,700 × 100 = 20%.",
        ],
        answer: "20%",
      },
      selfCheckExample: {
        prompt: "Selling a pen for ₹ 44 gives a 10% profit. What would the profit percent be if it were sold for ₹ 48?",
        steps: ["Cost = 44 ÷ 1.1 = ₹ 40.", "At ₹ 48 the profit is ₹ 8 on ₹ 40, which is 20%."],
        answer: "20% profit",
      },
      practiceSet: [
        { prompt: "A dealer sells 12 chairs for ₹ 5,400 and loses ₹ 360 in all. What did each chair cost him?", answer: "₹ 480", method: "Total cost = 5,400 + 360 = 5,760." },
        { prompt: "The cost price is 75% of the selling price. What is the profit percent?", answer: "33⅓%", method: "Profit 25 on a cost of 75." },
      ],
      pyqExampleId: "ebe21a1f-2672-457b-8a32-1b950f04bf8a",
      traps: [
        {
          title: "Leaving out the extra cost",
          body: "Repairs or transport paid before the sale raise the cost price. Working the profit on the bare purchase price gives a figure that sits among the options.",
        },
        {
          title: "Profit on the selling price",
          body: "Profit percent divides by the cost price. Dividing the same profit by the selling price gives a smaller, wrong percentage.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscgatpr-chain",
      name: "Two sales in a row, and two sales at one price",
      intuition:
        "When an article passes through two hands, each profit or loss multiplies the price before it. When two articles sell at the same price, one at a gain and one at an equal loss, the seller always loses overall.",
      definition:
        "1. **Through two sellers:** final price = first cost × (1 ± r₁/100) × (1 ± r₂/100). Divide back to find the first cost.\n" +
        "2. **Bought back:** if A sells to B at r% profit and B sells back at r% loss, A gets it back for r² ÷ 100 percent less than it first cost him and also keeps the first profit, so his total gain is r + r² ÷ 100 percent of his cost.\n" +
        "3. **Same price, equal gain and loss of r%:** the overall result is always a loss of r² ÷ 100 percent of the total cost.\n" +
        "- Find each cost separately when the question asks for rupees: cost = SP ÷ (1 ± r/100).",
      authoredExample: {
        prompt: "A trader sells two fans for ₹ 1,500 each, one at a 25% profit and the other at a 25% loss. What is his overall profit or loss?",
        steps: [
          "Cost of the first: 1,500 ÷ 1.25 = ₹ 1,200.",
          "Cost of the second: 1,500 ÷ 0.75 = ₹ 2,000.",
          "Total cost ₹ 3,200 against total sale ₹ 3,000: a loss of ₹ 200, which is 25² ÷ 100 = 6.25% of the cost.",
        ],
        answer: "Loss of ₹ 200",
      },
      selfCheckExample: {
        prompt: "P sells a watch to Q at a 20% profit, and Q sells it to R at a 10% profit. R pays ₹ 660. What did P pay?",
        steps: ["660 ÷ 1.1 = ₹ 600, what Q paid.", "600 ÷ 1.2 = ₹ 500, what P paid."],
        answer: "₹ 500",
      },
      practiceSet: [
        { prompt: "X sells a table to Y at a 5% loss, and Y sells it to Z at a 10% profit. Z pays ₹ 2,090. What was X's cost?", answer: "₹ 2,000", method: "2,090 ÷ 1.1 ÷ 0.95." },
      ],
      pyqExampleId: "0e0dbfd6-02c7-417b-ab0d-5ccdfb06e2f7",
      traps: [
        {
          title: "Calling it no profit, no loss",
          body: "A 10% gain and a 10% loss at the same selling price do not cancel. The article sold at a loss cost more, so the loss weighs more.",
        },
        {
          title: "Taking a percent of the final price",
          body: "To go back from what the last buyer paid, divide by each multiplier. Subtracting the percent from the final price gives a wrong cost.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscgatpr-marked",
      name: "Marked price, discount and profit together",
      intuition:
        "A discount (सूट) is taken off the marked price, a profit is added to the cost price. The selling price sits between them, so one equation joins all three.",
      definition:
        "1. **SP = MP × (1 − d/100)** and **SP = CP × (1 + p/100)**.\n" +
        "2. Set the two equal: MP × (1 − d/100) = CP × (1 + p/100).\n" +
        "3. Any one of MP or CP follows from the other.\n" +
        "- 'Printed price', 'list price' and 'marked price' are the same thing.\n" +
        "- **How far above cost to mark:** MP ÷ CP = (1 + p/100) ÷ (1 − d/100).",
      authoredExample: {
        prompt: "A shop marks a bag at ₹ 1,000, gives a 12% discount and still makes a 10% profit. What did the bag cost?",
        steps: [
          "Selling price = 1,000 × 0.88 = ₹ 880.",
          "880 = cost × 1.10.",
          "Cost = 880 ÷ 1.1 = ₹ 800.",
        ],
        answer: "₹ 800",
      },
      selfCheckExample: {
        prompt: "An article costs ₹ 600. The shop wants a 26% profit after a 10% discount. What should the marked price be?",
        steps: ["Selling price = 600 × 1.26 = ₹ 756.", "Marked price = 756 ÷ 0.9 = ₹ 840."],
        answer: "₹ 840",
      },
      practiceSet: [
        { prompt: "A coat is marked 50% above cost and sold at a 20% discount. What is the profit percent?", answer: "20%", method: "1.5 × 0.8 = 1.2." },
      ],
      pyqExampleId: "ad8eab4f-da4d-46cc-9905-ec43951f9a49",
      traps: [
        {
          title: "Taking the discount off the cost",
          body: "The discount comes off the marked price. Subtracting it from the cost price, or adding the profit to the marked price, mixes the two bases.",
        },
        {
          title: "Subtracting percentages",
          body: "A 20% markup and a 20% discount do not leave the cost unchanged: 1.2 × 0.8 = 0.96, a loss of 4%.",
        },
      ],
    },
  ],
};
