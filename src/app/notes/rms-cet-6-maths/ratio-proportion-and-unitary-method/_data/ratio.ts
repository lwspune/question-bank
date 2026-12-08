import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_RP_RATIO_NOTE: SubtopicNote = {
  subtopicName: "Ratio and Proportion",
  title: "Ratio and Proportion",
  oneLineDefinition:
    "A ratio compares two quantities of the same kind by division; a proportion says two ratios are equal, so the product of the outer terms equals the product of the inner terms.",
  whyItMatters:
    "Nine of the thirteen questions are on this page, eight EASY and one MODERATE. Two write a ratio (girls to boys, pencils to erasers), five divide an amount in a ratio (Rs 1000 in 3 : 2, Rs 720 in 2 : 3 : 4, two numbers with a given sum, and a sum of 84 that cannot be in 3 : 2), and two find a missing term of a proportion.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rms6rpra-simplest",
      name: "Writing a ratio in its simplest form",
      intuition:
        "A class has 18 girls and 12 boys. For every 3 girls there are 2 boys, because both numbers can be shared into 6 equal groups. So the ratio 18 : 12 is the same as 3 : 2.",
      definition:
        "- The **ratio** of a to b is written **a : b** and means a ÷ b.\n" +
        "- Both quantities must be in the **same unit**.\n" +
        "- **Simplest form**: divide both terms by their **HCF**: 18 : 12 = 3 : 2.\n" +
        "- **Order matters**: girls to boys (3 : 2) is not boys to girls (2 : 3).\n" +
        "- If the ratio is a : b and you know one quantity, the other is found from the same number of groups.",
      formula: {
        label: "Simplest form",
        latex: "a : b = \\frac{a}{h} : \\frac{b}{h} \\quad (h = \\text{HCF of } a \\text{ and } b)",
        symbols: [
          { symbol: "h", meaning: "the HCF of the two terms" },
        ],
      },
      authoredExample: {
        prompt: "A basket has 24 mangoes and 16 oranges. Find the ratio of oranges to mangoes in its simplest form.",
        steps: [
          "Oranges to mangoes = 16 : 24 (oranges first, as asked).",
          "The HCF of 16 and 24 is 8: \\(16 \\div 8 : 24 \\div 8 = 2 : 3\\).",
        ],
        answer: "2 : 3",
      },
      selfCheckExample: {
        prompt: "Write 25 : 40 in its simplest form.",
        steps: ["Divide both by 5."],
        answer: "5 : 8",
      },
      practiceSet: [
        { prompt: "Find the ratio of 50 paise to Rs 2.", answer: "50 : 200 = 1 : 4" },
        { prompt: "The ratio of cups to plates is 3 : 1. There are 15 cups. How many plates?", answer: "5" },
        { prompt: "A team won 12 matches and lost 8. Find the ratio of wins to losses.", answer: "3 : 2" },
        { prompt: "Write 45 minutes to 1 hour as a ratio in simplest form.", answer: "45 : 60 = 3 : 4" },
      ],
      pyqExampleId: "24873dd7-5604-4520-839e-0be22f2f4c59",
      traps: [
        {
          title: "Reversing the order",
          body: "\"Girls to boys\" puts the girls first: 18 : 12 = 3 : 2. 2 : 3 would be boys to girls.",
        },
        {
          title: "Comparing different units",
          body: "Change to the same unit first: 50 paise to Rs 2 is 50 : 200, not 50 : 2.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms6rpra-divide",
      name: "Dividing an amount in a ratio",
      intuition:
        "Share Rs 1000 between A and B in the ratio 3 : 2. Think of it as 5 equal parts (3 for A, 2 for B). One part is 1000 ÷ 5 = Rs 200, so A gets 3 parts, Rs 600, and B gets 2 parts, Rs 400.",
      definition:
        "- **Add the terms** of the ratio to get the total number of parts.\n" +
        "- **One part = total amount ÷ total parts.**\n" +
        "- Each share = its own number of parts × one part.\n" +
        "- The same works for three people: 2 : 3 : 4 is 9 parts.\n" +
        "- For whole-number shares, the **total parts must divide the amount**: 84 cannot be split in 3 : 2, because 5 does not divide 84.",
      formula: {
        label: "Share in a ratio",
        latex: "\\text{share of } A = \\frac{a}{a + b} \\times \\text{total} \\qquad (A : B = a : b)",
        symbols: [
          { symbol: "a, b", meaning: "the terms of the ratio" },
          { symbol: "total", meaning: "the amount being divided" },
        ],
      },
      authoredExample: {
        prompt: "Rs 900 is divided among P, Q and R in the ratio 1 : 3 : 5. Find R's share.",
        steps: [
          "Total parts \\(= 1 + 3 + 5 = 9\\). One part \\(= 900 \\div 9 = 100\\).",
          "R gets 5 parts: \\(5 \\times 100 = 500\\).",
        ],
        answer: "Rs 500",
      },
      selfCheckExample: {
        prompt: "Two numbers are in the ratio 4 : 5 and their sum is 45. Find the larger number.",
        steps: ["9 parts make 45, so one part is 5; the larger is 5 parts."],
        answer: "25",
      },
      practiceSet: [
        { prompt: "Divide Rs 600 between X and Y in the ratio 1 : 2. What does Y get?", answer: "Rs 400" },
        { prompt: "Two numbers are in the ratio 5 : 3 and their sum is 64. Find the smaller.", answer: "24" },
        { prompt: "Rs 1200 is shared among three children in the ratio 3 : 4 : 5. Find the smallest share.", answer: "Rs 300" },
        { prompt: "Can two whole numbers adding up to 50 be in the ratio 2 : 5?", answer: "No, 7 does not divide 50" },
      ],
      pyqExampleId: "a97142cd-14e4-41e3-a1c4-fb6daba78874",
      traps: [
        {
          title: "Dividing by one term instead of the total",
          body: "In 3 : 2 the amount is split into 3 + 2 = 5 parts. Rs 1000 ÷ 3 is not A's share; A gets 3 × (1000 ÷ 5) = Rs 600.",
        },
        {
          title: "Giving the larger share when the smaller is asked",
          body: "In 3 : 7 with sum 70, the numbers are 21 and 49. Read which one the question asks for.",
        },
        {
          title: "Forgetting the third term",
          body: "For 2 : 3 : 4 the parts are 2 + 3 + 4 = 9, not 2 + 3 = 5.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms6rpra-proportion",
      name: "Proportion and the missing term",
      intuition:
        "1 : 5 and 12 : 60 are the same comparison: in each, the second is five times the first. When two ratios are equal like this, the four numbers are in proportion, and any one missing number can be found.",
      definition:
        "- **a : b :: c : d** (read \"a is to b as c is to d\") means **a/b = c/d**.\n" +
        "- a and d are the **extremes**; b and c are the **means**.\n" +
        "- **Product of extremes = product of means**: **a × d = b × c**.\n" +
        "- To find a missing term, cross-multiply and divide.",
      formula: {
        label: "Proportion",
        latex: "a : b :: c : d \\Rightarrow a \\times d = b \\times c",
        symbols: [
          { symbol: "a, d", meaning: "extremes (outer terms)" },
          { symbol: "b, c", meaning: "means (inner terms)" },
        ],
      },
      authoredExample: {
        prompt: "Find x if \\(6 : x :: 9 : 15\\).",
        steps: [
          "Extremes × means: \\(6 \\times 15 = 9 \\times x\\), so \\(90 = 9x\\).",
          "\\(x = 10\\).",
        ],
        answer: "10",
      },
      selfCheckExample: {
        prompt: "Are 2, 3, 8, 12 in proportion?",
        steps: ["2 × 12 = 24 and 3 × 8 = 24: equal."],
        answer: "Yes",
      },
      practiceSet: [
        { prompt: "Find x if \\(x : 4 :: 15 : 20\\).", answer: "3" },
        { prompt: "Find the missing number: 7 : 21 :: ___ : 36.", answer: "12" },
        { prompt: "Find x if \\(5 : 8 :: x : 24\\).", answer: "15" },
        { prompt: "Find x if \\(x : 6 :: 27 : 12\\).", answer: "13.5" },
      ],
      pyqExampleId: "fb82b4b5-f8c4-49a8-92f8-dd6a41b8bdac",
      traps: [
        {
          title: "Multiplying the wrong pairs",
          body: "Multiply the OUTER pair and the INNER pair: in x : 8 :: 54 : 32, 32x = 8 × 54, so x = 13.5.",
        },
        {
          title: "Expecting a whole-number answer",
          body: "A missing term can be a decimal: x : 8 :: 54 : 32 gives 13.5. Do not round to 13 or 14.",
        },
      ],
    },
  ],
};
