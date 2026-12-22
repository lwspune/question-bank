import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_PP_BASICS_NOTE: SubtopicNote = {
  subtopicName: "Percentage Basics",
  title: "Percentage Basics",
  oneLineDefinition:
    "A percentage is a number out of 100, and every percentage question asks which quantity it is taken of: that quantity is the base.",
  whyItMatters:
    "Thirteen questions in the bank, all EASY: six find a number from the gap between two equal percentages, five turn a salary that is more than another into one that is less, and two read a ratio from a chain of percentages. At about 54 seconds a question these should take you 20 seconds each, which buys time for the harder rows.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbppba-of",
      name: "Percentage of a number and finding the number",
      intuition:
        "Per cent means per hundred. To take a percentage of a number you scale the number down; to find the number from a percentage of it you scale back up. Knowing the common percentages as fractions turns most of this into one mental step.",
      definition:
        "- **Percentage of a number:** \\(r\\%\\) of \\(N\\) is \\(\\frac{r}{100} \\times N\\).\n" +
        "- **The number from a part:** if \\(r\\%\\) of a number is \\(V\\), the number is \\(V \\times \\frac{100}{r}\\).\n" +
        "- **Fractions to know by heart:** \\(10\\% = \\frac{1}{10}\\), \\(12.5\\% = \\frac{1}{8}\\), \\(20\\% = \\frac{1}{5}\\), \\(25\\% = \\frac{1}{4}\\), \\(33\\frac{1}{3}\\% = \\frac{1}{3}\\), \\(37.5\\% = \\frac{3}{8}\\), \\(50\\% = \\frac{1}{2}\\), \\(62.5\\% = \\frac{5}{8}\\), \\(75\\% = \\frac{3}{4}\\).\n" +
        "- **Fast route for a gap:** if \\(r\\%\\) of \\(x\\) is more than \\(r\\%\\) of \\(y\\) by \\(D\\), then \\(r\\%\\) of \\((x - y) = D\\), so \\(x = y + D \\times \\frac{100}{r}\\). It is safe only when the SAME percentage is taken on both sides.",
      formula: {
        label: "Part, whole and the gap rule",
        latex: "\\frac{r}{100} \\times N \\qquad N = V \\times \\frac{100}{r} \\qquad x = y + D \\times \\frac{100}{r}",
        symbols: [
          { symbol: "\\(r\\)", meaning: "the percentage" },
          { symbol: "\\(N\\)", meaning: "the whole number" },
          { symbol: "\\(V\\)", meaning: "a known part of the number" },
          { symbol: "\\(D\\)", meaning: "the gap between the two equal percentages" },
        ],
      },
      authoredExample: {
        prompt: "25% of a number exceeds 25% of 480 by 45. Find the number.",
        steps: [
          "Full method: 25% of 480 is \\(120\\), so 25% of the number is \\(120 + 45 = 165\\).",
          "The number is \\(165 \\times 4 = 660\\), since 25% is a quarter.",
          "Fast route: the 25% parts differ by 45, so the numbers differ by \\(45 \\times 4 = 180\\), and \\(480 + 180 = 660\\).",
        ],
        answer: "660",
      },
      selfCheckExample: {
        prompt: "40% of a number is 92. What is 15% of the same number?",
        steps: [
          "The number is \\(92 \\times \\frac{100}{40} = 230\\).",
          "15% of 230 is \\(\\frac{15}{100} \\times 230 = 34.5\\).",
        ],
        answer: "34.5",
      },
      practiceSet: [
        { prompt: "What is 12.5% of 640?", answer: "80", method: "12.5% is \\(\\frac{1}{8}\\), and \\(640 \\div 8 = 80\\)." },
        { prompt: "30% of a number is 54. Find the number.", answer: "180", method: "\\(54 \\times \\frac{100}{30} = 180\\)." },
        {
          prompt: "10% of a number is more than 10% of 350 by 18. Find the number.",
          answer: "530",
          method: "\\(350 + 18 \\times 10 = 530\\).",
        },
        { prompt: "Write 37.5% as a fraction in its lowest terms.", answer: "\\(\\frac{3}{8}\\)" },
      ],
      pyqExampleId: "882c9c00-a3b9-459d-9dc6-a92c59021755",
      traps: [
        {
          title: "Adding the gap straight to the second number",
          body:
            "When 20% of one number is more than 20% of another by \\(D\\), the gap \\(D\\) is between the 20% parts. The numbers themselves differ by \\(D \\times 5\\), so the answer is the second number plus \\(5D\\), not plus \\(D\\).",
        },
        {
          title: "Multiplying by the percentage instead of dividing by it",
          body:
            "If 30% of a number is 54, the number is bigger than 54: multiply by \\(\\frac{100}{30}\\). Taking 30% of 54 gives a smaller number and a wrong option that is often printed.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbppba-base",
      name: "More than and less than: the base changes",
      intuition:
        "\"A is more than B by some percent\" measures the gap against B. \"B is less than A by some percent\" measures the same gap against A, which is the bigger number. The gap has not changed, but the base has, so the second percentage is always smaller.",
      definition:
        "- **Percentage change** \\(= \\frac{\\text{change}}{\\text{base}} \\times 100\\). The base is the number after the word \"than\".\n" +
        "- If A is \\(r\\%\\) more than B, then B is less than A by \\(\\frac{r}{100 + r} \\times 100\\%\\).\n" +
        "- If A is \\(r\\%\\) less than B, then B is more than A by \\(\\frac{r}{100 - r} \\times 100\\%\\).\n" +
        "- **Fast route by 100:** call B 100. If A is 60% more, A is 160, and B is \\(\\frac{60}{160} = 37.5\\%\\) less than A.\n" +
        "- **Fast route by fractions:** if A is \\(\\frac{a}{b}\\) more than B, B is \\(\\frac{a}{a + b}\\) less than A. So 25% more \\((\\frac{1}{4})\\) means 20% less \\((\\frac{1}{5})\\), and 50% more means \\(33\\frac{1}{3}\\%\\) less.\n" +
        "- \"126% more than B\" means \\(226\\%\\) of B. \"126% of B\" is a different statement.",
      formula: {
        label: "Switching the base",
        latex: "\\text{less} = \\frac{r}{100 + r} \\times 100\\% \\qquad \\text{more} = \\frac{r}{100 - r} \\times 100\\%",
        symbols: [{ symbol: "\\(r\\)", meaning: "the percentage by which one number is more (or less) than the other" }],
      },
      authoredExample: {
        prompt: "Ravi's salary is 60% more than Sunil's. By what percent is Sunil's salary less than Ravi's?",
        steps: [
          "Call Sunil's salary 100. Then Ravi's is 160.",
          "The gap is 60, and the base is now Ravi's 160: \\(\\frac{60}{160} \\times 100 = 37.5\\%\\).",
          "Fast route: 60% is \\(\\frac{3}{5}\\) more, so it is \\(\\frac{3}{3 + 5} = \\frac{3}{8} = 37.5\\%\\) less.",
        ],
        answer: "37.5%",
      },
      selfCheckExample: {
        prompt: "The price of rice is 20% less than the price of wheat. By what percent is the price of wheat more than the price of rice?",
        steps: [
          "Call the wheat price 100. Rice is 80.",
          "Wheat is more by 20 on a base of 80: \\(\\frac{20}{80} \\times 100 = 25\\%\\).",
        ],
        answer: "25%",
      },
      practiceSet: [
        {
          prompt: "A is 40% more than B. By what percent is B less than A? Give the answer to two decimal places.",
          answer: "28.57%",
          method: "\\(\\frac{40}{140} \\times 100 = 28.57\\%\\).",
        },
        { prompt: "X is 50% more than Y. By what percent is Y less than X?", answer: "\\(33\\frac{1}{3}\\%\\)" },
        {
          prompt: "P is 10% less than Q. By what percent is Q more than P? Give the answer to two decimal places.",
          answer: "11.11%",
          method: "\\(\\frac{10}{90} \\times 100 = 11.11\\%\\).",
        },
        {
          prompt: "A is 200% more than B. By what percent is B less than A? Give the answer to two decimal places.",
          answer: "66.67%",
          method: "A is 300 when B is 100, and \\(\\frac{200}{300} = 66.67\\%\\).",
        },
      ],
      pyqExampleId: "0685a0f1-c186-4aed-8a01-79ceb1527ede",
      traps: [
        {
          title: "Using the same percentage both ways",
          body:
            "If A is 30% more than B, B is not 30% less than A. The base changes to A, so B is \\(\\frac{30}{130} \\times 100 = 23.08\\%\\) less.",
        },
        {
          title: "Reading \"more than\" as \"of\"",
          body:
            "A salary 126% more than B's is \\(2.26\\) times B's, not \\(1.26\\) times. Take B as 100 and write A as \\(100 + 126 = 226\\) before you divide.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbppba-chain",
      name: "Equal percentage chains give a ratio",
      intuition:
        "When a percentage of one number equals a percentage of another, neither number needs to be found. Each side is just a multiplier times a number, and two equal products give the ratio straight away.",
      definition:
        "- Turn every phrase into a multiplier: \"increased by 25%\" is \\(\\times 1.25\\), \"20% less\" is \\(\\times 0.8\\), \"160% of 75% of\" is \\(\\times 1.6 \\times 0.75 = \\times 1.2\\).\n" +
        "- If \\(pA = qB\\), then \\(A : B = q : p\\). The number with the smaller multiplier is the bigger number.\n" +
        "- Then \"how much more\" is \\(\\frac{A - B}{B} \\times 100\\).\n" +
        "- **Fast route:** write the multipliers as fractions, \\(1.25 = \\frac{5}{4}\\) and \\(0.8 = \\frac{4}{5}\\), and cross-multiply.",
      formula: {
        label: "Equal products",
        latex: "pA = qB \\;\\Rightarrow\\; A : B = q : p",
        symbols: [
          { symbol: "\\(p\\), \\(q\\)", meaning: "the multipliers on each side" },
          { symbol: "\\(A\\), \\(B\\)", meaning: "the two numbers" },
        ],
      },
      authoredExample: {
        prompt: "40% of A equals 60% of B. Find A : B, and say by what percent A is more than B.",
        steps: [
          "\\(0.4A = 0.6B\\), so \\(A : B = 0.6 : 0.4 = 3 : 2\\).",
          "Take B as 2 and A as 3: A is more by 1 on a base of 2, which is 50%.",
        ],
        answer: "3 : 2; A is 50% more than B",
      },
      selfCheckExample: {
        prompt: "When a number P is increased by 50%, it equals a number Q decreased by 25%. Find P : Q.",
        steps: [
          "\\(1.5P = 0.75Q\\).",
          "\\(\\frac{P}{Q} = \\frac{0.75}{1.5} = \\frac{1}{2}\\), so \\(P : Q = 1 : 2\\).",
        ],
        answer: "1 : 2",
      },
      practiceSet: [
        { prompt: "30% of X equals 45% of Y. Find X : Y.", answer: "3 : 2" },
        { prompt: "25% of A equals 20% of B. Find A : B.", answer: "4 : 5" },
        {
          prompt: "120% of 50% of M equals 3 times 40% of N. By what percent is M more than N?",
          answer: "100%",
          method: "\\(0.6M = 1.2N\\), so \\(M = 2N\\), which is 100% more.",
        },
      ],
      pyqExampleId: "1614cfaf-d55d-4658-8071-1b8df27dc734",
      traps: [
        {
          title: "Writing the ratio the wrong way round",
          body:
            "From \\(1.2A = 3B\\), the ratio \\(A : B\\) is \\(3 : 1.2 = 5 : 2\\), not \\(1.2 : 3\\). Each number takes the OTHER side's multiplier.",
        },
        {
          title: "Calling 2.5 times \"250% more\"",
          body:
            "If \\(A = 2.5B\\), A is 250% OF B but only 150% MORE than B. Subtract the 100% that B already is.",
        },
      ],
    },
  ],
};
