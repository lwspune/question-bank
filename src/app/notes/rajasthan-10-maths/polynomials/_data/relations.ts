import type { SubtopicNote } from "@/app/notes/_types";

export const RT_MA_PO_RELATIONS_NOTE: SubtopicNote = {
  subtopicName: "Zeroes and Coefficients of a Quadratic Polynomial",
  title: "Zeroes by Factorising, and the Sum and Product Rules",
  oneLineDefinition:
    "Split the middle term to factorise a quadratic and read off its zeroes; for ax² + bx + c the zeroes α and β satisfy α + β = −b/a and αβ = c/a.",
  whyItMatters:
    "8 questions. Four are 2-mark answers: the zeroes of x² − x − 6 (2023), 2x² − x − 6 (2024) and x² − 6x + 8 (2026), and α + β and αβ for 3x² − 5x + 9 (2025). Four are one-mark parts: MCQs on the zeroes of x² − 2x − 8 (2024), on k when 3 is a zero (2025) and on the quadratic whose zeroes add to 5 and multiply to 6 (2025), and the two relations written out as a very short answer (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtmpo-middle-split",
      name: "Finding zeroes by splitting the middle term",
      intuition:
        "A product of two brackets is 0 only when one bracket is 0. So rewrite the quadratic as two brackets multiplied together; every bracket then gives one zero.",
      definition:
        "- Write the polynomial as \\(ax^2 + bx + c\\), the \\(x^2\\) term first.\n" +
        "- Multiply \\(a\\) by \\(c\\). Look for two numbers that **multiply to ac** and **add to b**.\n" +
        "- Break \\(bx\\) into those two terms. Take a common factor from the first pair and from the second pair, so the same bracket shows up twice.\n" +
        "- Take that bracket out: you get a product of two brackets.\n" +
        "- Set each bracket equal to 0 and solve for \\(x\\).\n" +
        "- **For 2 marks:** show the split, the two brackets and the two zeroes, each on its own line.",
      formula: {
        label: "The split",
        latex: "bx = px + qx, \\quad \\text{where } p + q = b \\text{ and } p \\times q = ac",
        symbols: [
          { symbol: "\\(p, q\\)", meaning: "the two numbers that replace the middle coefficient" },
        ],
      },
      authoredExample: {
        prompt: "Find the zeroes of the quadratic polynomial \\(3x^2 - 13x - 10\\).",
        steps: [
          "\\(a \\times c = 3 \\times (-10) = -30\\) and \\(b = -13\\). The numbers \\(-15\\) and \\(2\\) multiply to \\(-30\\) and add to \\(-13\\).",
          "\\(3x^2 - 13x - 10 = 3x^2 - 15x + 2x - 10\\)",
          "\\(= 3x(x - 5) + 2(x - 5)\\)",
          "\\(= (x - 5)(3x + 2)\\)",
          "\\(x - 5 = 0\\) gives \\(x = 5\\); \\(3x + 2 = 0\\) gives \\(x = -\\dfrac{2}{3}\\).",
        ],
        answer: "The zeroes are \\(5\\) and \\(-\\dfrac{2}{3}\\)",
      },
      selfCheckExample: {
        prompt: "Find the zeroes of \\(x^2 + 5x - 14\\).",
        steps: [
          "Two numbers with product \\(-14\\) and sum \\(5\\): \\(7\\) and \\(-2\\).",
          "\\(x^2 + 7x - 2x - 14 = x(x + 7) - 2(x + 7) = (x + 7)(x - 2)\\)",
          "\\(x + 7 = 0\\) gives \\(-7\\); \\(x - 2 = 0\\) gives \\(2\\).",
        ],
        answer: "\\(-7\\) and \\(2\\)",
      },
      practiceSet: [
        { prompt: "Find the zeroes of \\(x^2 - 11x + 28\\).", answer: "\\(4\\) and \\(7\\)" },
        { prompt: "Find the zeroes of \\(10x^2 - x - 3\\).", answer: "\\(\\dfrac{3}{5}\\) and \\(-\\dfrac{1}{2}\\)" },
        { prompt: "Find the zeroes of \\(25y^2 - 1\\).", answer: "\\(\\dfrac{1}{5}\\) and \\(-\\dfrac{1}{5}\\)" },
      ],
      pyqExampleId: "c08dc131-1822-43f8-b3b0-f5a3cb3ce07a",
      tricks: [
        {
          title: "Test the options in an MCQ",
          body: "When an MCQ lists pairs of zeroes, add and multiply each pair. Only the right pair gives both \\(-\\dfrac{b}{a}\\) and \\(\\dfrac{c}{a}\\), so you can pick it without factorising.",
        },
      ],
      traps: [
        {
          title: "Taking the sign straight from the bracket",
          body: "The bracket \\((x + 9)\\) gives the zero \\(-9\\), and \\((x - 9)\\) gives \\(9\\). Set the bracket equal to 0 before you write the zero.",
        },
        {
          title: "Choosing the pair with the wrong signs",
          body: "For \\(x^2 + 2x - 35\\) you need a product of \\(-35\\) and a sum of \\(+2\\). That is \\(7\\) and \\(-5\\). The pair \\(-7\\) and \\(5\\) adds to \\(-2\\).",
        },
        {
          title: "Checking only one zero in an MCQ",
          body: "Two options often share one zero. Check the second number as well, or test the sum and product of the whole pair.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmpo-sum-product-rule",
      name: "The sum and product of the zeroes",
      intuition:
        "You can know how the two zeroes add and multiply without finding them. The coefficients a, b and c already carry that information.",
      definition:
        "- Let \\(\\alpha\\) and \\(\\beta\\) be the zeroes of \\(p(x) = ax^2 + bx + c\\), \\(a \\ne 0\\).\n" +
        "- **Sum:** \\(\\alpha + \\beta = -\\dfrac{b}{a}\\), that is minus the coefficient of \\(x\\) over the coefficient of \\(x^2\\).\n" +
        "- **Product:** \\(\\alpha\\beta = \\dfrac{c}{a}\\), that is the constant term over the coefficient of \\(x^2\\).\n" +
        "- These come from writing \\(p(x) = a(x - \\alpha)(x - \\beta) = ax^2 - a(\\alpha + \\beta)x + a\\alpha\\beta\\) and matching the terms.\n" +
        "- If a term is missing, its coefficient is 0. For \\(x^2 - 49\\), \\(b = 0\\), so the zeroes add to 0.\n" +
        "- Use the two rules to **check** zeroes you found by factorising.",
      formula: {
        label: "Relations between zeroes and coefficients",
        latex: "\\alpha + \\beta = -\\frac{b}{a}, \\qquad \\alpha\\beta = \\frac{c}{a}",
        symbols: [
          { symbol: "\\(a\\)", meaning: "coefficient of x squared" },
          { symbol: "\\(b\\)", meaning: "coefficient of x" },
          { symbol: "\\(c\\)", meaning: "the constant term" },
        ],
      },
      authoredExample: {
        prompt: "If \\(\\alpha\\) and \\(\\beta\\) are the zeroes of \\(2x^2 + 7x - 4\\), find \\(\\alpha + \\beta\\) and \\(\\alpha\\beta\\). Then find the zeroes and check.",
        steps: [
          "Here \\(a = 2\\), \\(b = 7\\), \\(c = -4\\).",
          "\\(\\alpha + \\beta = -\\dfrac{b}{a} = -\\dfrac{7}{2}\\)",
          "\\(\\alpha\\beta = \\dfrac{c}{a} = \\dfrac{-4}{2} = -2\\)",
          "Check: \\(2x^2 + 8x - x - 4 = 2x(x + 4) - 1(x + 4) = (x + 4)(2x - 1)\\), so the zeroes are \\(-4\\) and \\(\\dfrac{1}{2}\\).",
          "\\(-4 + \\dfrac{1}{2} = -\\dfrac{7}{2}\\) and \\(-4 \\times \\dfrac{1}{2} = -2\\). Both match.",
        ],
        answer: "\\(\\alpha + \\beta = -\\dfrac{7}{2}\\), \\(\\alpha\\beta = -2\\)",
      },
      selfCheckExample: {
        prompt: "Find the sum and the product of the zeroes of \\(7x^2 - 14x + 1\\).",
        steps: [
          "\\(a = 7\\), \\(b = -14\\), \\(c = 1\\).",
          "Sum \\(= -\\dfrac{-14}{7} = 2\\)",
          "Product \\(= \\dfrac{1}{7}\\)",
        ],
        answer: "Sum \\(2\\), product \\(\\dfrac{1}{7}\\)",
      },
      practiceSet: [
        { prompt: "Find the sum of the zeroes of \\(4x^2 - 24x + 11\\).", answer: "\\(6\\)" },
        { prompt: "Find the product of the zeroes of \\(6x^2 + x - 12\\).", answer: "\\(-2\\)" },
        { prompt: "Find the sum and the product of the zeroes of \\(x^2 - 16\\).", answer: "Sum \\(0\\), product \\(-16\\)" },
      ],
      pyqExampleId: "d4eca793-32fd-457c-b328-612a6f25839d",
      traps: [
        {
          title: "Dropping the minus sign in the sum",
          body: "For \\(2x^2 - 14x + 1\\), \\(b = -14\\), so the sum is \\(-\\dfrac{-14}{2} = 7\\), not \\(-7\\).",
        },
        {
          title: "Not dividing by a",
          body: "For \\(7x^2 + 2x - 14\\) the product of the zeroes is \\(\\dfrac{-14}{7} = -2\\). Writing \\(-14\\) forgets the leading coefficient.",
        },
        {
          title: "Swapping the two rules",
          body: "The sum uses \\(b\\) and carries a minus sign; the product uses \\(c\\) and has none. Learn them as a pair so you do not mix them up.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmpo-build-from-zeroes",
      name: "Writing a quadratic from the sum and product",
      intuition:
        "The rules also run backwards. If you know how the zeroes add and multiply, you can write the quadratic straight away.",
      definition:
        "- A quadratic whose zeroes have sum \\(S\\) and product \\(P\\) is \\(k\\left[x^2 - Sx + P\\right]\\), for any real \\(k \\ne 0\\).\n" +
        "- Take \\(k = 1\\) when the answer has whole numbers. When \\(S\\) or \\(P\\) is a fraction, choose \\(k\\) to clear the fractions.\n" +
        "- The **sum** goes in the \\(x\\) term **with a minus sign**. The **product** is the constant term.",
      formula: {
        label: "Quadratic from sum and product",
        latex: "p(x) = k\\left[x^2 - (\\alpha + \\beta)x + \\alpha\\beta\\right], \\quad k \\ne 0",
      },
      authoredExample: {
        prompt: "Find a quadratic polynomial whose zeroes have sum \\(-4\\) and product \\(-21\\).",
        steps: [
          "\\(p(x) = x^2 - (\\text{sum})x + \\text{product}\\)",
          "\\(= x^2 - (-4)x + (-21) = x^2 + 4x - 21\\)",
          "Check: \\(x^2 + 4x - 21 = (x + 7)(x - 3)\\); zeroes \\(-7\\) and \\(3\\), sum \\(-4\\), product \\(-21\\).",
        ],
        answer: "\\(x^2 + 4x - 21\\)",
      },
      selfCheckExample: {
        prompt: "Find a quadratic polynomial whose zeroes have sum \\(\\dfrac{1}{4}\\) and product \\(-\\dfrac{1}{4}\\).",
        steps: [
          "\\(x^2 - \\dfrac{1}{4}x - \\dfrac{1}{4}\\)",
          "Take \\(k = 4\\) to clear the fractions: \\(4\\left[x^2 - \\dfrac{1}{4}x - \\dfrac{1}{4}\\right] = 4x^2 - x - 1\\).",
        ],
        answer: "\\(4x^2 - x - 1\\)",
      },
      practiceSet: [
        { prompt: "Find a quadratic polynomial whose zeroes add to 7 and multiply to 12.", answer: "\\(x^2 - 7x + 12\\)" },
        { prompt: "Find a quadratic polynomial whose zeroes have sum 0 and product \\(-11\\).", answer: "\\(x^2 - 11\\)" },
        { prompt: "Find a quadratic polynomial whose zeroes have sum \\(-2\\) and product \\(\\dfrac{1}{3}\\).", answer: "\\(3x^2 + 6x + 1\\)" },
      ],
      pyqExampleId: "d639b96f-4516-4703-b9c3-d25c083fbe34",
      traps: [
        {
          title: "Writing plus the sum",
          body: "The \\(x\\) term is minus the sum. The 2025 MCQ put the polynomial with plus the sum as option A; its zeroes add to the negative of what was asked.",
        },
        {
          title: "Putting the sum in the constant place",
          body: "The constant term is the product. An option that swaps sum and product has zeroes with the wrong product, so test both before you tick.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmpo-unknown-coefficient",
      name: "Finding an unknown coefficient from a given zero",
      intuition:
        "Being told a number is a zero hands you an equation: the polynomial must be 0 at that number. Solve that equation for the unknown.",
      definition:
        "- If \\(r\\) is a zero of \\(p(x)\\), then \\(p(r) = 0\\).\n" +
        "- Put \\(x = r\\) into every term, keep the unknown letter as it is, and set the whole result equal to 0.\n" +
        "- Solve the equation for the unknown.\n" +
        "- If the other zero is asked, use the sum or the product rule on the completed polynomial.",
      formula: {
        label: "A given zero gives an equation",
        latex: "r \\text{ is a zero of } p(x) \\;\\Rightarrow\\; p(r) = 0",
      },
      authoredExample: {
        prompt: "If \\(-4\\) is a zero of \\(x^2 + kx - 20\\), find \\(k\\) and the other zero.",
        steps: [
          "\\(p(-4) = 0\\): \\((-4)^2 + k(-4) - 20 = 0\\)",
          "\\(16 - 4k - 20 = 0\\), so \\(-4k = 4\\) and \\(k = -1\\).",
          "The polynomial is \\(x^2 - x - 20\\). Product of zeroes \\(= -20\\), so the other zero is \\(\\dfrac{-20}{-4} = 5\\).",
        ],
        answer: "\\(k = -1\\); the other zero is \\(5\\)",
      },
      selfCheckExample: {
        prompt: "If \\(-1\\) is a zero of \\(kx^2 + 8x + 1\\), find \\(k\\).",
        steps: [
          "\\(k(-1)^2 + 8(-1) + 1 = 0\\)",
          "\\(k - 8 + 1 = 0\\), so \\(k = 7\\).",
        ],
        answer: "\\(k = 7\\)",
      },
      practiceSet: [
        { prompt: "Is 5 a zero of \\(x^2 - 7x + 10\\)?", answer: "Yes: \\(25 - 35 + 10 = 0\\)" },
        { prompt: "One zero of \\(x^2 - 8x + 15\\) is 5. Use the sum of zeroes to find the other.", answer: "\\(8 - 5 = 3\\)" },
        { prompt: "If 0 is a zero of \\(x^2 + 4x + k\\), find \\(k\\).", answer: "\\(k = 0\\)" },
      ],
      pyqExampleId: "388d78fb-2e82-4e10-8167-369b1c2fddeb",
      traps: [
        {
          title: "Squaring a negative zero wrongly",
          body: "With \\(x = -4\\), \\(x^2 = 16\\), not \\(-16\\). Put a negative zero inside brackets before you square it.",
        },
        {
          title: "Setting the result equal to the zero",
          body: "After you substitute, the whole expression must equal 0. Equating it to the given zero, say \\(-4\\), gives a wrong \\(k\\).",
        },
      ],
    },
  ],
};
