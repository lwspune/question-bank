import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_RP_RATIO_NOTE: SubtopicNote = {
  subtopicName: "Ratio and Proportion",
  title: "Ratio and Proportion",
  oneLineDefinition:
    "A ratio compares two quantities of the same kind by division; sharing in a ratio means splitting into equal parts; a proportion says two ratios are equal.",
  whyItMatters:
    "Ten of the 24 questions are on this page, five EASY and five MODERATE. Five write a ratio in its simplest form (shapes in a figure, prices from a table, pulses in a mixture, coffee and tea prices, pens of three colours), three share an amount or a profit in a ratio, and two use equal ratios (defective bulbs out of every 15, and a number added to both terms of a ratio).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais6rpra-simplest",
      name: "Writing a ratio in its simplest form",
      intuition:
        "A box has 18 white balls and 15 yellow balls. Both numbers share into 3 equal groups: 6 white and 5 yellow in each group. So for every 6 white balls there are 5 yellow, and the ratio 18 : 15 is the same as 6 : 5.",
      definition:
        "- The **ratio** of a to b is written **a : b** and means a ÷ b. It can also be written as a fraction.\n" +
        "- Both quantities must be in the **same unit** first: price per 100 g and price per kg cannot be compared until both are per kg.\n" +
        "- **Simplest form**: divide both terms by their **HCF**: 18 : 15 = 6 : 5.\n" +
        "- **Order matters**: white to yellow (6 : 5) is not yellow to white (5 : 6).\n" +
        "- If one quantity is not given, find it first: total minus the parts you know.\n" +
        "- To compare two groups, add up each group first, then write the ratio of the two sums.",
      formula: {
        label: "Simplest form",
        latex: "a : b = \\frac{a}{h} : \\frac{b}{h} \\quad (h = \\text{HCF of } a \\text{ and } b)",
        symbols: [
          { symbol: "a, b", meaning: "the two quantities, in the same unit" },
          { symbol: "h", meaning: "the HCF of the two terms" },
        ],
      },
      authoredExample: {
        prompt: "A box has 45 balls: 12 red, 18 white and the rest yellow. Find the ratio of white balls to yellow balls.",
        steps: [
          "Yellow balls: \\(45 - 12 - 18 = 15\\).",
          "White to yellow \\(= 18 : 15\\), white first as asked.",
          "The HCF of 18 and 15 is 3: \\(18 \\div 3 : 15 \\div 3 = 6 : 5\\).",
        ],
        answer: "6 : 5",
      },
      selfCheckExample: {
        prompt: "Find the ratio of 40 cm to 2 m in its simplest form.",
        steps: ["Change 2 m to 200 cm, then 40 : 200; divide both by 40."],
        answer: "1 : 5",
      },
      practiceSet: [
        { prompt: "In a class of 42 students, 18 are girls. Find the ratio of boys to girls.", answer: "24 : 18 = 4 : 3" },
        { prompt: "Rice costs ₹ 50 per kg and dal costs ₹ 12 per 100 g. Find the ratio of the price of rice to the price of dal, both per kg.", answer: "50 : 120 = 5 : 12" },
        { prompt: "Write 36 : 48 in its simplest form.", answer: "3 : 4" },
        { prompt: "A pencil costs ₹ 5, a pen ₹ 15, a notebook ₹ 40 and a bag ₹ 140. Find the ratio of the cost of a pencil and a pen together to the cost of a notebook and a bag together.", answer: "20 : 180 = 1 : 9" },
      ],
      pyqExampleId: "f67d63ef-d135-4045-b35d-2b5fd6c5710a",
      traps: [
        {
          title: "Reversing the order",
          body: "\"Black to yellow\" puts black first. If there are 4 kg of black and 16 kg of yellow, the ratio is 1 : 4, while 4 : 1 would be yellow to black.",
        },
        {
          title: "Comparing different units",
          body: "₹ 24 per 100 g is ₹ 240 per kg. Compared with ₹ 180 per kg it gives 240 : 180 = 4 : 3, not 24 : 180.",
        },
        {
          title: "Using the total in place of a part",
          body: "In a 20 kg mixture with 4 kg of black pulse, the yellow pulse is 16 kg. Black to yellow is 4 : 16, not 4 : 20.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6rpra-share",
      name: "Sharing an amount in a ratio",
      intuition:
        "Share ₹ 1,800 between Amit and Bina in the ratio 4 : 5. Think of 9 equal parts: 4 for Amit and 5 for Bina. One part is 1800 ÷ 9 = ₹ 200, so Amit gets ₹ 800 and Bina gets ₹ 1,000.",
      definition:
        "- **Add the terms** of the ratio to get the total number of parts.\n" +
        "- **One part = total amount ÷ total parts.** Each share = its number of parts × one part.\n" +
        "- If you know **one share**, find one part from it: share ÷ its number of parts. Then the total is total parts × one part.\n" +
        "- In a business, the **profit is shared in the ratio of the money put in**. Simplify that ratio first: ₹ 20,000 and ₹ 30,000 is 2 : 3.\n" +
        "- Check: the shares must add up to the whole amount.",
      formula: {
        label: "Share in a ratio",
        latex: "\\text{share of } A = \\frac{a}{a + b} \\times \\text{total} \\qquad (A : B = a : b)",
        symbols: [
          { symbol: "a, b", meaning: "the terms of the ratio" },
          { symbol: "total", meaning: "the amount being shared" },
        ],
      },
      authoredExample: {
        prompt: "₹ 1,800 is divided between Amit and Bina in the ratio 4 : 5. Find each share.",
        steps: [
          "Total parts \\(= 4 + 5 = 9\\). One part \\(= 1800 \\div 9 = 200\\).",
          "Amit: \\(4 \\times 200 = 800\\). Bina: \\(5 \\times 200 = 1000\\).",
          "Check: \\(800 + 1000 = 1800\\).",
        ],
        answer: "Amit ₹ 800, Bina ₹ 1,000",
      },
      selfCheckExample: {
        prompt: "A and B share a profit in the ratio 2 : 7. B gets ₹ 1,400. Find the total profit.",
        steps: ["B's 7 parts are ₹ 1,400, so one part is ₹ 200. The whole is 9 parts."],
        answer: "₹ 1,800",
      },
      practiceSet: [
        { prompt: "Divide ₹ 960 between P and Q in the ratio 5 : 7. Find Q's share.", answer: "12 parts of ₹ 80, so Q gets ₹ 560" },
        { prompt: "Two friends put ₹ 20,000 and ₹ 30,000 into a shop and share a profit of ₹ 7,500 in the ratio of their money. Find the smaller share.", answer: "2 : 3, so 2 × 1500 = ₹ 3,000" },
        { prompt: "Rice and dal are mixed in the ratio 3 : 1 to make 24 kg. How much rice is there?", answer: "18 kg" },
        { prompt: "A's share and B's share are in the ratio 3 : 4. A gets ₹ 600. How much does B get?", answer: "One part is ₹ 200, so B gets ₹ 800" },
      ],
      pyqExampleId: "76fae969-feb4-443f-b605-12be7b0fc077",
      traps: [
        {
          title: "Dividing by one term instead of the total",
          body: "In the ratio 4 : 5 the amount is split into 4 + 5 = 9 parts. ₹ 1,800 ÷ 4 is not Amit's share; Amit gets 4 × (1800 ÷ 9) = ₹ 800.",
        },
        {
          title: "Sharing the wrong amount",
          body: "When the question says the profit is shared, share the profit, not the money that was put in. Work out the profit first if it is given as a percentage.",
        },
        {
          title: "Mixing up the order of the shares",
          body: "\"Ravi and Meena respectively in 2 : 7\" means Ravi gets the 2 parts and Meena the 7 parts. Give the shares in the order the question names them.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6rpra-proportion",
      name: "Equal ratios and proportion",
      intuition:
        "3 out of every 8 students come by bus. In 480 students there are 480 ÷ 8 = 60 groups of 8, and each group has 3 bus riders, so 180 come by bus. The ratio 3 : 8 and the ratio 180 : 480 are equal: that is a proportion.",
      definition:
        "- **a : b :: c : d** (read \"a is to b as c is to d\") means **a/b = c/d**.\n" +
        "- **Product of the outer terms = product of the inner terms**: **a × d = b × c**. Use it to find a missing term.\n" +
        "- **\"a out of every b\"**: count the groups of b in the whole, then multiply by a.\n" +
        "- **Adding the same number to both terms changes the ratio.** To find that number x, write (a + x)/(b + x) equal to the new ratio and cross-multiply.\n" +
        "- Check by putting the answer back and simplifying.",
      formula: {
        label: "Proportion",
        latex: "a : b :: c : d \\Rightarrow a \\times d = b \\times c",
        symbols: [
          { symbol: "a, d", meaning: "the outer terms" },
          { symbol: "b, c", meaning: "the inner terms" },
        ],
      },
      authoredExample: {
        prompt: "What number must be added to each term of the ratio 5 : 9 to make the ratio 2 : 3?",
        steps: [
          "Let the number be \\(x\\): \\(\\frac{5 + x}{9 + x} = \\frac{2}{3}\\).",
          "Cross-multiply: \\(3(5 + x) = 2(9 + x)\\), so \\(15 + 3x = 18 + 2x\\).",
          "\\(x = 3\\). Check: \\(8 : 12 = 2 : 3\\).",
        ],
        answer: "3",
      },
      selfCheckExample: {
        prompt: "Find x if 4 : 10 :: 6 : x.",
        steps: ["Outer times outer equals inner times inner: 4x = 10 × 6 = 60."],
        answer: "15",
      },
      practiceSet: [
        { prompt: "In a garden, 4 out of every 9 plants are roses. There are 270 plants. How many are roses?", answer: "30 groups of 9, so 30 × 4 = 120" },
        { prompt: "Find x if x : 12 :: 5 : 20.", answer: "20x = 60, so x = 3" },
        { prompt: "What number must be added to each term of the ratio 3 : 5 to make the ratio 2 : 3?", answer: "1 (4 : 6 = 2 : 3)" },
        { prompt: "Are 3, 7, 12 and 28 in proportion?", answer: "Yes: 3 × 28 = 84 and 7 × 12 = 84" },
      ],
      pyqExampleId: "8a5aecca-010f-4ee1-b8f5-5a5f08f5c791",
      traps: [
        {
          title: "Reading \"out of every\" as a ratio of two groups",
          body: "2 out of every 15 bulbs defective means 2 bad bulbs in each 15 bulbs. Bad to good is then 2 : 13, not 2 : 15.",
        },
        {
          title: "Thinking adding keeps the ratio",
          body: "Multiplying both terms by the same number keeps a ratio the same; adding the same number to both terms does not. 1 : 2 becomes 2 : 3 when 1 is added to each term.",
        },
        {
          title: "Multiplying the wrong pairs",
          body: "In a : b :: c : d, multiply the outer pair a and d and the inner pair b and c. For x : 12 :: 5 : 20 this gives 20x = 60.",
        },
      ],
    },
  ],
};
