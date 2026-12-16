import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_RP_RATIO_NOTE: SubtopicNote = {
  subtopicName: "Working with Ratios",
  title: "Working with Ratios",
  oneLineDefinition:
    "A ratio a : b says the two quantities are a parts and b parts of the same size, so they can be written as ak and bk for one unknown number k.",
  whyItMatters:
    "All six questions of the chapter are on this page. Three find numbers from a ratio with one more fact (a difference, ages 8 years apart, income and saving), and three find a ratio from an equation or work out a value from a given ratio.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9rpra-parts",
      name: "Numbers from a ratio: the k method",
      intuition:
        "If two numbers are in the ratio 5 : 3, the first is 5 equal parts and the second 3 of the same parts. Call one part k. Then the numbers are 5k and 3k, and any one more fact (their sum, their difference) tells you k.",
      definition:
        "- If x : y = a : b, write **x = ak** and **y = bk**.\n" +
        "- **Sum** given: (a + b)k = sum. **Difference** given: (a − b)k = difference.\n" +
        "- **Ages**: everyone gets older by the same number of years. If the ages n years ago were ak and bk, now they are ak + n and bk + n, and the **difference** of the two ages never changes.\n" +
        "- **Income and saving**: saving = income − expenditure. Give income and expenditure their own letters, like 5x, 4x and 4y, 3y.\n" +
        "- \"More by 20%\" means 1.2 times, or \\(\\frac{6}{5}\\) times. \"More by \\(16\\frac{2}{3}\\%\\)\" means \\(\\frac{7}{6}\\) times.",
      formula: {
        label: "The k method",
        latex: "x = ak, \\quad y = bk, \\qquad (a + b)k = \\text{sum}, \\quad (a - b)k = \\text{difference}",
        symbols: [
          { symbol: "a : b", meaning: "the given ratio" },
          { symbol: "k", meaning: "the size of one part" },
        ],
      },
      authoredExample: {
        prompt: "The ratio of the ages of a father and his son 4 years ago was 9 : 2. The father is now 35 years older than the son. Find their present ages.",
        steps: [
          "Four years ago the ages were \\(9k\\) and \\(2k\\). The difference of ages never changes, so \\(9k - 2k = 35\\), giving \\(k = 5\\).",
          "Four years ago: 45 and 10 years.",
          "Now: \\(45 + 4 = 49\\) years and \\(10 + 4 = 14\\) years.",
        ],
        answer: "49 years and 14 years",
      },
      selfCheckExample: {
        prompt: "Two numbers are in the ratio 7 : 3 and their sum is 150. Find the numbers.",
        steps: ["10 parts make 150, so one part is 15: 7 × 15 and 3 × 15."],
        answer: "105 and 45",
      },
      practiceSet: [
        { prompt: "Two numbers are in the ratio 4 : 1 and their difference is 45. Find the numbers.", answer: "3k = 45, k = 15: 60 and 15" },
        { prompt: "₹ 720 is shared between A and B in the ratio 5 : 7. How much does B get?", answer: "₹ 420" },
        { prompt: "The ages of two sisters are in the ratio 3 : 4 and the elder is 6 years older. Find their ages.", answer: "18 and 24 years" },
        { prompt: "The incomes of R and S are in the ratio 3 : 2 and each saves ₹ 2,000. If their expenditures are in the ratio 5 : 3, find R's income.", answer: "3x − 5y = 2,000 and 2x − 3y = 2,000 give y = 2,000, x = 4,000: ₹ 12,000" },
      ],
      pyqExampleId: "c9034d25-f90c-4cc3-ac4c-b1e119623dfa",
      traps: [
        {
          title: "Taking the ratio numbers as the answer",
          body: "A ratio 5 : 2 does not mean the numbers are 5 and 2. They are 5k and 2k; find k from the extra fact.",
        },
        {
          title: "Adding years to only one age",
          body: "After some years both people are older by the same amount. Add the years to both ages, which adds twice the years to their sum.",
        },
        {
          title: "Using one letter for income and expenditure",
          body: "Two different ratios need two different letters. Incomes 5x and 4x, expenditures 4y and 3y; using x for both is wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9rpra-values",
      name: "Ratios from equations, and values from a ratio",
      intuition:
        "A ratio only fixes the sizes compared with each other, so you may give the letters any values in that ratio. If a : b = 2 : 3, take a = 2 and b = 3; an expression in which every term has the same power gives the same answer for any choice.",
      definition:
        "- To find **A : B from an equation**, collect the A terms on one side and the B terms on the other, then divide: 0.6A = 0.4B gives A : B = 0.4 : 0.6 = 2 : 3.\n" +
        "- A ratio with **fractions**: multiply every term by the LCM of the denominators. \\(\\frac{1}{2} : \\frac{1}{3} = 3 : 2\\).\n" +
        "- To find a value like \\(\\frac{a^2 + b^2}{b^2 + c^2}\\), put in the ratio numbers themselves as a, b, c.\n" +
        "- A **proportion** a : b = c : d means \\(\\frac{a}{b} = \\frac{c}{d}\\), so **ad = bc** (product of the outer terms = product of the middle terms).\n" +
        "- Write a ratio in its **simplest form** by dividing both terms by their HCF.",
      formula: {
        label: "Proportion",
        latex: "\\frac{a}{b} = \\frac{c}{d} \\quad \\text{so} \\quad ad = bc",
        symbols: [
          { symbol: "a, d", meaning: "the outer terms (extremes)" },
          { symbol: "b, c", meaning: "the middle terms (means)" },
        ],
      },
      authoredExample: {
        prompt: "If \\(a : b : c = \\frac{1}{2} : \\frac{1}{3} : \\frac{1}{4}\\), find the value of \\(\\frac{a + b}{b + c}\\).",
        steps: [
          "The LCM of 2, 3 and 4 is 12. Multiply each term by 12: \\(a : b : c = 6 : 4 : 3\\).",
          "Take \\(a = 6, b = 4, c = 3\\).",
          "\\(\\frac{a + b}{b + c} = \\frac{10}{7}\\).",
        ],
        answer: "10/7",
      },
      selfCheckExample: {
        prompt: "If 40% of P equals 60% of Q, find P : Q.",
        steps: ["0.4P = 0.6Q, so P ÷ Q = 0.6 ÷ 0.4."],
        answer: "3 : 2",
      },
      practiceSet: [
        { prompt: "Find x if 4 : 6 = x : 15.", answer: "6x = 60, x = 10" },
        { prompt: "If a : b = 3 : 4, find the value of (a + 2b) ÷ (b − a).", answer: "(3 + 8) ÷ 1 = 11" },
        { prompt: "Write the ratio 1/5 : 1/2 in whole numbers.", answer: "Multiply by 10: 2 : 5" },
        { prompt: "If 3A = 5B, find A : B.", answer: "5 : 3" },
      ],
      pyqExampleId: "80b3a07f-7ab1-404c-929c-e1e9e2a94edd",
      traps: [
        {
          title: "Turning a ratio of fractions upside down",
          body: "Multiply every term by the LCM; do not flip the fractions. 1/2 : 1/3 is 3 : 2, not 2 : 3.",
        },
        {
          title: "Reading 3A = 5B as A : B = 3 : 5",
          body: "If 3A = 5B, then A ÷ B = 5 ÷ 3. The number beside A goes under A in the ratio: A : B = 5 : 3.",
        },
        {
          title: "Forgetting to square",
          body: "When an expression has a², put in the square of the ratio number. With a = 3, a² is 9, not 3.",
        },
      ],
    },
  ],
};
