import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_PC_OF_NOTE: SubtopicNote = {
  subtopicName: "Percentage of a Number",
  title: "Percentage of a Number",
  oneLineDefinition:
    "Per cent means out of a hundred, so x% of a number is x hundredths of it; and when a percentage of a number is known, one per cent leads back to the whole number.",
  whyItMatters:
    "Seven of the 13 questions are on this page, four EASY and three MODERATE. Four find a percentage of a number, alone or inside a longer sum (25% of 1240 employees, 64% of 950 in an equation, 10% of 3.75 added to 15% of 7.25, two thirds of 70% of 600), and three find a number from its percentage, two of them then asking for a larger percentage of it.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais6pcof-of",
      name: "Finding a percentage of a number",
      intuition:
        "25% means 25 out of every 100. Out of 100 sweets, 25 are yours; out of 400 sweets, 100 are yours. That is the same as one quarter, so 25% of a number is just the number divided by 4.",
      definition:
        "- **x% of a number = x ÷ 100 × the number.** \"Of\" means multiply.\n" +
        "- Handy ones: **10% = one tenth**, **20% = one fifth**, **25% = one quarter**, **50% = one half**, **75% = three quarters**.\n" +
        "- 10% of a decimal moves the point one place left: 10% of 3.75 = 0.375.\n" +
        "- In a longer sum, **work out each percentage first**, then add or take away.\n" +
        "- For \"a fraction of a percentage of a number\", work from the inside: the percentage of the number first, then the fraction of that.",
      formula: {
        label: "Percentage of a number",
        latex: "x\\% \\text{ of } N = \\frac{x}{100} \\times N",
        symbols: [
          { symbol: "x", meaning: "the percentage" },
          { symbol: "N", meaning: "the number you take the percentage of" },
        ],
      },
      authoredExample: {
        prompt: "Find the value of A: \\(30\\% \\text{ of } 450 + 125 = 200 + A\\).",
        steps: [
          "\\(30\\% \\text{ of } 450 = \\frac{30}{100} \\times 450 = 135\\).",
          "Left side: \\(135 + 125 = 260\\).",
          "\\(260 = 200 + A\\), so \\(A = 60\\).",
        ],
        answer: "60",
      },
      selfCheckExample: {
        prompt: "Find 75% of 360.",
        steps: ["75% is three quarters: 360 ÷ 4 = 90, and 3 × 90."],
        answer: "270",
      },
      practiceSet: [
        { prompt: "Find 20% of 4.5.", answer: "0.9" },
        { prompt: "Find 12% of 250.", answer: "30" },
        { prompt: "Find \\(\\frac{3}{4}\\) of 40% of 500.", answer: "40% of 500 is 200, and three quarters of 200 is 150" },
        { prompt: "Find 10% of 6.4 + 20% of 3.5.", answer: "0.64 + 0.7 = 1.34" },
      ],
      pyqExampleId: "cadf2f2b-43f4-4039-b0df-796392f92876",
      traps: [
        {
          title: "Losing the decimal point",
          body: "15% of 7.25 is 1.0875, not 10.875. Multiply by 15 and divide by 100, then check the answer is smaller than 7.25.",
        },
        {
          title: "Adding before taking the percentage",
          body: "In 475 + 64% of 950, the 64% belongs to 950 alone. Find 64% of 950 = 608 first, then add 475.",
        },
        {
          title: "Reading a percentage as a number",
          body: "20% of 850 is 170, not 850 − 20. The percentage is a share of the number, found by multiplying.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6pcof-back",
      name: "The number from its percentage",
      intuition:
        "If 40% of a class is 18 children, then 10% is 18 ÷ 4 = 4.5 children's worth, and the whole class, 100%, is 45. Step down to a small percentage, then step up to the one you need.",
      definition:
        "- If **x% of a number is P**, then **1% = P ÷ x** and **the number (100%) = 1% × 100**.\n" +
        "- Any other percentage of the number: **y% = 1% × y**. You need not find the number itself.\n" +
        "- With a handy fraction: 20% is one fifth, so if 20% of a number is P, the number is 5 × P.\n" +
        "- After taking away x% of a number, **(100 − x)%** of it is left.\n" +
        "- Check: take the percentage of your answer; you should get back the amount you were given.",
      formula: {
        label: "Number from a percentage",
        latex: "N = \\frac{P}{x} \\times 100",
        symbols: [
          { symbol: "P", meaning: "the amount that is x% of the number" },
          { symbol: "x", meaning: "the given percentage" },
          { symbol: "N", meaning: "the whole number" },
        ],
      },
      authoredExample: {
        prompt: "If 32% of a number is 96, find 115% of the number.",
        steps: [
          "\\(1\\% = 96 \\div 32 = 3\\).",
          "The number is \\(3 \\times 100 = 300\\).",
          "\\(115\\% = 3 \\times 115 = 345\\).",
        ],
        answer: "345",
      },
      selfCheckExample: {
        prompt: "40% of a number is 18. Find the number.",
        steps: ["1% = 18 ÷ 40 = 0.45, so 100% = 45."],
        answer: "45",
      },
      practiceSet: [
        { prompt: "Find the number whose 25% is 30.", answer: "120" },
        { prompt: "If 15% of a number is 36, find the number.", answer: "1% = 2.4, so 240" },
        { prompt: "If 60% of a number is 84, find 150% of the number.", answer: "1% = 1.4, so 210" },
        { prompt: "When 30% of a number is taken away from it, 140 is left. Find the number.", answer: "70% is 140, so the number is 200" },
      ],
      pyqExampleId: "48897a79-48b9-4a39-8e97-06ef88dad177",
      traps: [
        {
          title: "Taking the percentage of the given amount",
          body: "If 20% of a number is 10, the number is 50, not 20% of 10 = 2. The 10 is the part, so the whole must be bigger.",
        },
        {
          title: "Stopping at the number",
          body: "When the question asks for 150% of the number, finding the number is only the middle step. Multiply 1% by 150.",
        },
        {
          title: "Dividing the wrong way",
          body: "1% is the amount divided by the percentage (96 ÷ 32 = 3), not the percentage divided by the amount.",
        },
      ],
    },
  ],
};
