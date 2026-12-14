import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_BN_PERCENTAGES_NOTE: SubtopicNote = {
  subtopicName: "Percentages, Profit and Interest",
  title: "Percentages, Profit and Interest",
  oneLineDefinition:
    "Turn every percentage into a multiplier, name its base, and let profit, discount, partnership shares and interest follow from the same few rules.",
  whyItMatters:
    "Nineteen questions in the bank: nine on percentages, elections and successive changes, six on profit, discount and partnership, and four on interest and population growth.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpscsbnpe-percent",
      name: "Percentages and successive change",
      intuition:
        "A percentage (टक्केवारी) is a fraction of some base. Write each change as a multiplier and changes one after another simply multiply.",
      definition:
        "1. **x% of N** is xN/100. If x% of N is k, then N = 100k/x.\n" +
        "2. **A rise of r%** multiplies by (1 + r/100); **a fall of r%** multiplies by (1 − r/100).\n" +
        "3. **Successive changes multiply:** a% then b% gives a + b + ab/100 percent overall (use a minus sign for a fall).\n" +
        "4. **Two groups:** those in at least one = A + B − both, so those in neither = 100% − (A + B − both).\n" +
        "- A rise of r% followed by a fall of r% always ends r²/100 percent below the start.\n" +
        "- In election questions, check whether a percentage is of all voters or only of those who voted.",
      authoredExample: {
        prompt: "A shop raises a price by 25% and later cuts it by 20%. What is the final price as a percentage of the original?",
        steps: [
          "The two multipliers are 1.25 and 0.80.",
          "1.25 × 0.80 = 1.00.",
          "The price is back where it started.",
        ],
        answer: "100%, no change",
      },
      selfCheckExample: {
        prompt: "The side of a square grows by 30%. By what percentage does its area grow?",
        steps: ["Area multiplies by 1.3 × 1.3 = 1.69.", "1.69 is 69% more than 1."],
        answer: "69%",
      },
      practiceSet: [
        { prompt: "15% of a number is 51. Find the number.", answer: "340", method: "51 × 100 ÷ 15." },
        { prompt: "In a class 30% fail Maths, 25% fail Science and 10% fail both. What percentage pass both?", answer: "55%", method: "Fail at least one: 30 + 25 − 10 = 45." },
      ],
      pyqExampleId: "3895311b-ad27-4951-8ca1-d704d8fc6255",
      traps: [
        {
          title: "Adding changes that follow each other",
          body: "A rise and then an equal fall do not cancel. The second change works on the new value, so multiply the multipliers.",
        },
        {
          title: "Losing track of the base",
          body: "A share of those who voted is not a share of all voters. Convert both to the same base before you subtract.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscsbnpe-profit",
      name: "Profit, loss, discount and partnership",
      intuition:
        "Profit and loss (नफा-तोटा) are counted on the cost price, discount on the marked price. A partner's share of profit grows with both the money put in and the months it stays in.",
      definition:
        "1. **Selling price** = cost × (1 + profit%/100), or cost × (1 − loss%/100).\n" +
        "2. **Discount** is taken off the marked price: selling price = marked price × (1 − discount%/100).\n" +
        "3. To change from one selling price to another, go back to the cost price first.\n" +
        "4. **Partnership:** profit is shared in the ratio of capital × months for each partner.\n" +
        "- **Mixture sold at a profit:** total cost = total sale ÷ (1 + profit%/100); subtract the known part to find the unknown one.\n" +
        "- A capital that changes partway is split into its own blocks of months.",
      authoredExample: {
        prompt: "A watch sold for ₹ 2,400 makes a loss of 20%. At what price should it be sold to gain 10%?",
        steps: [
          "₹ 2,400 is 80% of the cost, so the cost is 2400 ÷ 0.8 = ₹ 3,000.",
          "A 10% gain means 3000 × 1.1.",
        ],
        answer: "₹ 3,300",
      },
      selfCheckExample: {
        prompt: "A puts ₹ 40,000 in a business for 12 months and B puts ₹ 60,000 for 8 months. In what ratio do they share the profit?",
        steps: ["A: 40,000 × 12 = 4,80,000.", "B: 60,000 × 8 = 4,80,000."],
        answer: "1 : 1",
      },
      practiceSet: [
        { prompt: "An article marked ₹ 800 is sold at a discount of 12.5%. Find the selling price.", answer: "₹ 700", method: "800 × 0.875." },
        { prompt: "An article costing ₹ 500 is sold at a 30% profit. Find the selling price.", answer: "₹ 650", method: "500 × 1.3." },
      ],
      pyqExampleId: "fc0b670b-93df-4883-aa4f-d79e2f924291",
      traps: [
        {
          title: "Profit counted on the selling price",
          body: "Profit and loss percentages are on the cost price. Divide by the multiplier to get back to cost; do not take the percentage of the selling price.",
        },
        {
          title: "Leaving out the months",
          body: "A partner who joins late has money in for fewer months. Multiply each capital by its own months before you form the ratio.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscsbnpe-interest",
      name: "Simple interest, compound interest and growth",
      intuition:
        "Simple interest (सरळव्याज) is paid on the first sum only; compound interest (चक्रवाढ व्याज) is paid on the growing amount. Population that grows by a fixed percentage each year behaves like compound interest.",
      definition:
        "1. **Simple interest** = P × R × T / 100.\n" +
        "2. **Compound amount** = P(1 + R/100)^T; compound interest = amount − P.\n" +
        "3. **For two years**, compound interest minus simple interest = P(R/100)².\n" +
        "4. **Growth** of r% a year multiplies by (1 + r/100) each year; to go back a year, divide by it.\n" +
        "- If the years equal the rate, simple interest = P × R² / 100.\n" +
        "- For two years at R%, compound interest is P × (2R/100 + R²/10000).",
      authoredExample: {
        prompt: "Find the compound interest on ₹ 8,000 for 2 years at 20% a year.",
        steps: [
          "Amount = 8000 × 1.2 × 1.2 = 11,520.",
          "Interest = 11,520 − 8,000.",
        ],
        answer: "₹ 3,520",
      },
      selfCheckExample: {
        prompt: "On a sum at 20% a year for 2 years, compound interest is ₹ 120 more than simple interest. Find the sum.",
        steps: ["The difference is P × 0.2 × 0.2 = 0.04P.", "0.04P = 120."],
        answer: "₹ 3,000",
      },
      practiceSet: [
        { prompt: "Find the simple interest on ₹ 2,000 at 6% a year for 5 years.", answer: "₹ 600", method: "2000 × 6 × 5 ÷ 100." },
        { prompt: "A town grew by 20% in each of the last two years and now has 14,400 people. How many did it have two years ago?", answer: "10,000", method: "14,400 ÷ 1.2 ÷ 1.2." },
      ],
      pyqExampleId: "f8aa22f8-1a18-47c6-8dda-6435e2582e16",
      traps: [
        {
          title: "Rate times years for compound interest",
          body: "Compound interest is more than R × T percent, because each year's interest earns interest too. Multiply the yearly multipliers.",
        },
        {
          title: "Subtracting to go back in time",
          body: "To find an earlier population, divide by the growth multiplier for each year. Taking r% off today's figure gives the wrong answer.",
        },
      ],
    },
  ],
};
