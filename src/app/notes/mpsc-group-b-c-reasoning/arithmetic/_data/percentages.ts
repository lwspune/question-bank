import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_AT_PERCENTAGES_NOTE: SubtopicNote = {
  subtopicName: "Percentages",
  title: "Percentages",
  oneLineDefinition:
    "Turn every percentage into a multiplier, find a whole from a part, chain several changes in a row, and handle a product such as price times quantity or length times breadth.",
  whyItMatters:
    "Thirty questions in the bank, the largest page in Arithmetic: fourteen find a part or a whole, eight chain changes one after another, and eight change one factor of a product.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpscgatpc-base",
      name: "Part, whole and 'more than' or 'less than'",
      intuition:
        "A percentage (टक्केवारी) is a fraction with 100 underneath. Write the sentence as an equation, multiplier times whole equals part, and solve for whatever is missing.",
      definition:
        "1. **Part = rate × whole.** 15% of 600 is 0.15 × 600 = 90.\n" +
        "2. **Whole from a part:** if 45% of a number is 72, the number is 72 ÷ 0.45 = 160.\n" +
        "3. **Percentage change** = change ÷ old value × 100. The base is always the value you start from.\n" +
        "- **'A is r% less than B':** B is more than A by r ÷ (100 − r) × 100 percent, because the base switches to A.\n" +
        "- **Two groups inside a total:** when boys and girls (or men and women) share a total, work in percentages of the whole class first, then divide by the group's own share.",
      authoredExample: {
        prompt: "In a library, 30% of the books are in Marathi and the other 420 are not. How many books are there?",
        steps: [
          "Books not in Marathi are 100% − 30% = 70% of the total.",
          "70% of the total = 420, so the total is 420 ÷ 0.70.",
          "420 ÷ 0.7 = 600.",
        ],
        answer: "600 books",
      },
      selfCheckExample: {
        prompt: "P earns 25% more than Q. By what percent does Q earn less than P?",
        steps: ["Take Q = 100, so P = 125.", "The gap is 25, and the base is now P = 125.", "25 ÷ 125 × 100 = 20%."],
        answer: "20%",
      },
      practiceSet: [
        { prompt: "Three-quarters of a number is 18 more than 30% of it. Find the number.", answer: "40", method: "75% − 30% = 45% of the number is 18." },
        { prompt: "In a club, 60% of members are men. 30% of the men and 45% of the women play chess. What percent of all members play chess?", answer: "36%", method: "0.6 × 30 + 0.4 × 45 = 18 + 18." },
        { prompt: "A town's rainfall rose from 40 cm to 58 cm. What is the percentage increase?", answer: "45%", method: "18 ÷ 40 × 100." },
      ],
      pyqExampleId: "f545df09-5122-44fb-869f-b2ad6895c224",
      traps: [
        {
          title: "Using the wrong base",
          body: "'B is more than A by what percent' divides by A, not by B. Swapping the base is how 20% less becomes 25% more, and both numbers sit in the options.",
        },
        {
          title: "A percentage of a percentage",
          body: "'75% of the planned 5%' is 0.75 × 0.05 = 3.75% of the salary, not 80%. Multiply the two rates; never add or subtract them.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscgatpc-chain",
      name: "Changes one after another",
      intuition:
        "Each change acts on the value left by the one before it, so the changes multiply. A rise of 10% and then a fall of 10% leaves you below where you began.",
      definition:
        "1. Write each change as a multiplier: a rise of r% is (1 + r/100), a fall is (1 − r/100).\n" +
        "2. Multiply the multipliers. The result minus 1, times 100, is the net change.\n" +
        "3. **Two changes a and b:** net = a + b + ab ÷ 100 (a fall counts as negative).\n" +
        "- **Spending in steps:** 'spends 10% of the salary, then 10% of what is left' is two multipliers of 0.9, not one of 0.8.\n" +
        "- **Working backwards:** when only the final amount is given, divide by each multiplier in reverse order.",
      authoredExample: {
        prompt: "A price is raised by 30% and then cut by 20%. What is the net change?",
        steps: [
          "Multipliers: 1.30 and 0.80.",
          "1.30 × 0.80 = 1.04.",
          "1.04 means a net rise of 4%. Check with the shortcut: 30 − 20 + (30 × −20) ÷ 100 = 10 − 6 = 4.",
        ],
        answer: "4% rise",
      },
      selfCheckExample: {
        prompt: "A town of 50,000 people grows 10% a year. What is its population after two years?",
        steps: ["Multiplier for two years: 1.1 × 1.1 = 1.21.", "50,000 × 1.21 = 60,500."],
        answer: "60,500",
      },
      practiceSet: [
        { prompt: "A shopkeeper had some eggs. 20% broke, and he sold 75% of the rest. He has 60 eggs left. How many did he start with?", answer: "300", method: "Left = 0.8 × 0.25 = 0.2 of the start." },
        { prompt: "A scooter worth ₹ 50,000 loses 20% of its value each year. What is it worth after two years?", answer: "₹ 32,000", method: "50,000 × 0.8 × 0.8." },
      ],
      pyqExampleId: "eb663156-cef3-409a-b50a-2bfe7ff32b64",
      traps: [
        {
          title: "Adding the rates",
          body: "Rises of 10%, 10% and 20% do not make 40%. Multiply 1.1 × 1.1 × 1.2 = 1.452, a rise of 45.2%. The plain sum is always among the options.",
        },
        {
          title: "Equal rise and fall",
          body: "Up 10% and then down 10% gives 1.1 × 0.9 = 0.99, a fall of 1%, not zero.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscgatpc-product",
      name: "Price × quantity and length × breadth",
      intuition:
        "Spending is price times quantity, income is fee times visitors, area is length times breadth. Change one factor and the product changes by the product of the multipliers.",
      definition:
        "1. **Both factors change:** multiply the two multipliers. Length up 20% and breadth down 10% gives 1.2 × 0.9 = 1.08, an area 8% larger.\n" +
        "2. **Square or circle:** the side or radius counts twice. Side up r% gives (1 + r/100)² for the area.\n" +
        "3. **Keep the product fixed:** if one factor rises by r%, the other must fall by r ÷ (100 + r) × 100 percent.\n" +
        "- **Price falls, quantity rises:** with the same money, a price cut of r% buys more. The extra quantity times the new price equals r% of the money spent.\n" +
        "- **Area (क्षेत्रफळ) error:** the 'percentage error in area' is the net change of the product, worked the same way.",
      authoredExample: {
        prompt: "The price of tea rises by 25%. By what percent must a family cut the amount it buys to keep its spending the same?",
        steps: [
          "Spending = price × amount, and the price multiplier is 1.25.",
          "The amount must fall by 25 ÷ (100 + 25) × 100.",
          "25 ÷ 125 × 100 = 20%.",
        ],
        answer: "20%",
      },
      selfCheckExample: {
        prompt: "The radius of a circle is increased by 10%. By what percent does its area increase?",
        steps: ["The radius counts twice: 1.1 × 1.1 = 1.21.", "That is an increase of 21%."],
        answer: "21%",
      },
      practiceSet: [
        { prompt: "A cinema cuts its ticket price by 20% and sells 30% more tickets. What happens to its takings?", answer: "4% increase", method: "0.8 × 1.3 = 1.04." },
        { prompt: "A 25% cut in the price of rice lets a buyer get 4 kg more for ₹ 240. What is the new price per kg?", answer: "₹ 15", method: "25% of ₹ 240 = ₹ 60 buys the extra 4 kg." },
      ],
      pyqExampleId: "657e3873-4137-428c-a5e7-c54b2b13d5a3",
      traps: [
        {
          title: "Cutting by the same percent",
          body: "If the price rises 25%, cutting consumption by 25% does not restore the spending: 1.25 × 0.75 = 0.9375. The cut must be 20%.",
        },
        {
          title: "Forgetting the square",
          body: "A side 20% longer does not make the area 20% larger. It is 1.2 × 1.2 = 1.44, an increase of 44%.",
        },
      ],
    },
  ],
};
