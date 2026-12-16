import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_FD_CALCULATION_NOTE: SubtopicNote = {
  subtopicName: "Operations on Decimals",
  title: "Operations on Decimals",
  oneLineDefinition:
    "Decimals are added and taken away with their points in a line; to divide by a decimal, move the point in both numbers until the divisor is a whole number.",
  whyItMatters:
    "Eight questions, all EASY. Five add or take away decimals (sand that reached a site, what must be added to reach a number, a chain of sums), and three divide a decimal by a whole number or a number by a decimal.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais6fdca-addsub",
      name: "Adding and subtracting decimals",
      intuition:
        "Adding decimals is like adding money: rupees under rupees, paise under paise. Line up the decimal points, fill empty places with zeros so every number has the same number of places, and add or take away as with whole numbers.",
      definition:
        "- Write the numbers with their **decimal points in one column**.\n" +
        "- Fill empty places with **zeros**: 7 = 7.000, 2.4 = 2.400.\n" +
        "- A whole number has its point at the **end**: 30 = 30.00.\n" +
        "- **What must be added** to A to get B: B − A.\n" +
        "- In a chain of + and −, work from **left to right**; brackets first.",
      formula: {
        label: "Missing part",
        latex: "\\text{what must be added} = \\text{target} - \\text{what you have}",
        symbols: [{ symbol: "target", meaning: "the number you want to reach" }],
      },
      authoredExample: {
        prompt: "Subtract the sum of 12.75 and 3.4 from 30.",
        steps: [
          "Sum: \\(12.75 + 3.40 = 16.15\\).",
          "From 30: \\(30.00 - 16.15 = 13.85\\).",
          "Check: \\(16.15 + 13.85 = 30.00\\).",
        ],
        answer: "13.85",
      },
      selfCheckExample: {
        prompt: "Find 5 − 1.36.",
        steps: ["Write 5 as 5.00, then take away 1.36."],
        answer: "3.64",
      },
      practiceSet: [
        { prompt: "Find 0.05 + 5.5 + 0.505.", answer: "0.050 + 5.500 + 0.505 = 6.055" },
        { prompt: "What must be added to 3.857 to get 7.2?", answer: "7.200 − 3.857 = 3.343" },
        { prompt: "A rope is 15 m long. A piece 6.75 m long is cut off. How much rope is left?", answer: "15.00 − 6.75 = 8.25 m" },
        { prompt: "Find (6.48 − 2.9) + 1.025.", answer: "3.58 + 1.025 = 4.605" },
      ],
      pyqExampleId: "d5cb4810-11ad-4bb5-a1a0-cc2f569b3b27",
      traps: [
        {
          title: "Lining up the last digits instead of the points",
          body: "In 5.5 + 0.505 the 5 tenths go under the 5 tenths, not under the 5 thousandths. Line up the points: 5.500 + 0.505 = 6.005.",
        },
        {
          title: "Forgetting the point of a whole number",
          body: "15 − 6.75 is 15.00 − 6.75 = 8.25. The point of a whole number sits at its end.",
        },
        {
          title: "Taking away the wrong way round",
          body: "\"Subtract A from B\" means B − A. Subtracting 16.15 from 30 is 30 − 16.15, not 16.15 − 30.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6fdca-divide",
      name: "Dividing decimals",
      intuition:
        "Dividing a decimal by a whole number is ordinary long division: put the point in the answer straight above the point in the number. Dividing by a decimal is easier if you first make the divisor a whole number: 6 ÷ 0.3 is the same as 60 ÷ 3, because both numbers were made 10 times bigger.",
      definition:
        "- **Decimal ÷ whole number**: divide as usual and put the point in the quotient **above the point** in the dividend.\n" +
        "- Keep a **0** in the quotient each time a step does not divide: \\(8.024 \\div 4 = 2.006\\).\n" +
        "- **Number ÷ decimal**: move the point the **same number of places** to the right in both numbers until the divisor is whole.\n" +
        "- Dividing by a number smaller than 1 gives an answer **bigger** than the number you started with.\n" +
        "- Check by multiplying: quotient × divisor = dividend.",
      formula: {
        label: "Dividing by a decimal",
        latex: "a \\div 0.1 = a \\times 10, \\quad a \\div 0.01 = a \\times 100, \\quad a \\div 0.001 = a \\times 1000",
        symbols: [{ symbol: "a", meaning: "the number being divided" }],
      },
      authoredExample: {
        prompt: "Find \\(31.248 \\div 12\\).",
        steps: [
          "\\(31 \\div 12 = 2\\) remainder 7. Put the point after the 2.",
          "Bring down 2: \\(72 \\div 12 = 6\\). Bring down 4: 4 does not divide by 12, so write 0. Bring down 8: \\(48 \\div 12 = 4\\).",
          "Quotient 2.604. Check: \\(12 \\times 2.604 = 31.248\\).",
        ],
        answer: "2.604",
      },
      selfCheckExample: {
        prompt: "Find 4.8 ÷ 0.06.",
        steps: ["Move both points two places: 480 ÷ 6."],
        answer: "80",
      },
      practiceSet: [
        { prompt: "Find 7.56 ÷ 6.", answer: "1.26" },
        { prompt: "Find 25 ÷ 0.05.", answer: "2500 ÷ 5 = 500" },
        { prompt: "Find 0.84 ÷ 0.4.", answer: "8.4 ÷ 4 = 2.1" },
        { prompt: "Find 45.09 ÷ 9.", answer: "5.01" },
      ],
      pyqExampleId: "840587a3-4766-4604-b626-893fa767219d",
      traps: [
        {
          title: "Leaving out a zero in the quotient",
          body: "\\(8.024 \\div 4 = 2.006\\), not 2.06. When a step does not divide, a 0 must go in the quotient.",
        },
        {
          title: "Moving the point in one number only",
          body: "6 ÷ 0.3 becomes 60 ÷ 3 = 20. Moving the point in 0.3 alone and dividing 6 ÷ 3 gives the wrong answer 2.",
        },
        {
          title: "Expecting a smaller answer when dividing by a decimal",
          body: "Dividing by 0.05 means asking how many 5 paise coins make the amount, so the answer is bigger: 2 ÷ 0.05 = 40.",
        },
      ],
    },
  ],
};
