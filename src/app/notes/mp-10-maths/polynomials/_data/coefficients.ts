import type { SubtopicNote } from "@/app/notes/_types";

export const MT_MA_PO_COEFFICIENTS_NOTE: SubtopicNote = {
  subtopicName: "Zeroes and Coefficients of a Quadratic Polynomial",
  title: "Finding Zeroes and the Sum and Product Rule",
  oneLineDefinition:
    "Factorise a quadratic to find its zeroes; for ax² + bx + c with zeroes α and β, the sum α + β is −b/a and the product αβ is c/a.",
  whyItMatters:
    "7 questions. Five are 2-mark written answers: the zeroes of 4u² + 8u (2023), 3x² − x − 4 (2024), x² − 3x − 10 (2025) and 6x² − 3 − 7x (2026), and the sum of the zeroes of x² − 3 (2023). The other two are one-mark parts: the formula for the product of zeroes (2024) and an MCQ on α + β (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtmpo-factor-zeroes",
      name: "Zeroes by splitting the middle term",
      intuition:
        "If two numbers multiply to give zero, one of them must be zero. So write the quadratic as a product of two brackets, then make each bracket zero.",
      definition:
        "- First put the polynomial in **standard form** \\(ax^2 + bx + c\\), highest power first.\n" +
        "- Find two numbers whose **product is ac** and whose **sum is b**. Split \\(bx\\) into those two terms.\n" +
        "- Group the four terms in pairs, take the common factor out of each pair, and write the product of two brackets.\n" +
        "- Put each bracket equal to 0 and solve. The two answers are the zeroes.\n" +
        "- **No constant term** (\\(c = 0\\)): take out the common factor, as in \\(2y^2 - 6y = 2y(y - 3)\\). One zero is always 0.\n" +
        "- **No x term** (\\(b = 0\\)): use \\(x^2 - m = (x - \\sqrt{m})(x + \\sqrt{m})\\), so the zeroes are \\(\\sqrt{m}\\) and \\(-\\sqrt{m}\\).",
      formula: {
        label: "Splitting the middle term",
        latex: "ax^2 + bx + c:\\quad \\text{find } p, q \\text{ with } p + q = b \\text{ and } pq = ac",
      },
      authoredExample: {
        prompt: "Find the zeroes of the quadratic polynomial \\(4x^2 - 4x - 15\\).",
        steps: [
          "\\(ac = 4 \\times (-15) = -60\\) and \\(b = -4\\). Two numbers with product \\(-60\\) and sum \\(-4\\) are \\(-10\\) and \\(6\\).",
          "\\(4x^2 - 4x - 15 = 4x^2 - 10x + 6x - 15\\)",
          "\\(= 2x(2x - 5) + 3(2x - 5) = (2x - 5)(2x + 3)\\)",
          "\\(2x - 5 = 0\\) gives \\(x = \\dfrac{5}{2}\\), and \\(2x + 3 = 0\\) gives \\(x = -\\dfrac{3}{2}\\).",
        ],
        answer: "\\(\\dfrac{5}{2}\\) and \\(-\\dfrac{3}{2}\\)",
      },
      selfCheckExample: {
        prompt: "Find the zeroes of \\(5t^2 + 20t\\).",
        steps: [
          "There is no constant term, so take out the common factor: \\(5t^2 + 20t = 5t(t + 4)\\).",
          "\\(5t = 0\\) gives \\(t = 0\\), and \\(t + 4 = 0\\) gives \\(t = -4\\).",
        ],
        answer: "\\(0\\) and \\(-4\\)",
      },
      practiceSet: [
        { prompt: "Find the zeroes of \\(x^2 + 2x - 24\\).", answer: "\\(-6\\) and \\(4\\)" },
        { prompt: "Find the zeroes of \\(9y^2 - 16\\).", answer: "\\(\\dfrac{4}{3}\\) and \\(-\\dfrac{4}{3}\\)" },
        { prompt: "Find the zeroes of \\(3x^2 + 10x + 8\\).", answer: "\\(-2\\) and \\(-\\dfrac{4}{3}\\)" },
      ],
      pyqExampleId: "f86c7a42-4fbd-4c83-be07-c2a4f5424e7c",
      traps: [
        {
          title: "Splitting before putting the terms in order",
          body: "Rearrange first. In \\(9 + 4x - 5x^2\\) the standard form is \\(-5x^2 + 4x + 9\\), so \\(a = -5\\), \\(b = 4\\), \\(c = 9\\), not \\(a = 9\\).",
        },
        {
          title: "Reading the sign of a zero off the bracket",
          body: "The bracket \\((x + 4)\\) gives the zero \\(-4\\), not 4. Put each bracket equal to 0 and solve it.",
        },
        {
          title: "Dividing out the variable",
          body: "In \\(9y^2 - 12y = 3y(3y - 4)\\) the zeroes are 0 and \\(\\dfrac{4}{3}\\). Dividing both terms by \\(y\\) throws away the zero 0.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtmpo-alpha-beta",
      name: "Sum and product of the zeroes",
      intuition:
        "If α and β are the zeroes, the polynomial can be written as a(x − α)(x − β). Opening the brackets puts the sum and the product of the zeroes inside the coefficients, so you can read them off without finding the zeroes.",
      definition:
        "- For \\(ax^2 + bx + c\\) (\\(a \\ne 0\\)) with zeroes \\(\\alpha\\) and \\(\\beta\\):\n" +
        "- **Sum of zeroes:** \\(\\alpha + \\beta = -\\dfrac{b}{a} = -\\dfrac{\\text{coefficient of } x}{\\text{coefficient of } x^2}\\)\n" +
        "- **Product of zeroes:** \\(\\alpha\\beta = \\dfrac{c}{a} = \\dfrac{\\text{constant term}}{\\text{coefficient of } x^2}\\)\n" +
        "- **Why it works:** \\(ax^2 + bx + c = a(x - \\alpha)(x - \\beta) = ax^2 - a(\\alpha + \\beta)x + a\\alpha\\beta\\). Compare the coefficients of \\(x\\) and the constant terms.\n" +
        "- A missing term has coefficient 0. In \\(5x^2 - 20\\), \\(b = 0\\), so the sum of the zeroes is 0.\n" +
        "- **To check your zeroes:** add them and multiply them. The answers must equal \\(-\\dfrac{b}{a}\\) and \\(\\dfrac{c}{a}\\).",
      formula: {
        label: "Sum and product of zeroes",
        latex: "\\alpha + \\beta = -\\frac{b}{a}, \\qquad \\alpha\\beta = \\frac{c}{a}",
        symbols: [
          { symbol: "\\(a\\)", meaning: "coefficient of x squared" },
          { symbol: "\\(b\\)", meaning: "coefficient of x" },
          { symbol: "\\(c\\)", meaning: "constant term" },
        ],
      },
      authoredExample: {
        prompt: "Find the zeroes of \\(3x^2 - 5x - 2\\) and check their sum and product against the coefficients.",
        steps: [
          "\\(3x^2 - 6x + x - 2 = 3x(x - 2) + 1(x - 2) = (x - 2)(3x + 1)\\), so the zeroes are \\(2\\) and \\(-\\dfrac{1}{3}\\).",
          "Here \\(a = 3\\), \\(b = -5\\), \\(c = -2\\).",
          "Sum \\(= 2 + \\left(-\\dfrac{1}{3}\\right) = \\dfrac{5}{3}\\), and \\(-\\dfrac{b}{a} = -\\dfrac{-5}{3} = \\dfrac{5}{3}\\).",
          "Product \\(= 2 \\times \\left(-\\dfrac{1}{3}\\right) = -\\dfrac{2}{3}\\), and \\(\\dfrac{c}{a} = -\\dfrac{2}{3}\\). Both agree.",
        ],
        answer: "Zeroes \\(2\\) and \\(-\\dfrac{1}{3}\\); sum \\(\\dfrac{5}{3}\\), product \\(-\\dfrac{2}{3}\\)",
      },
      selfCheckExample: {
        prompt: "If \\(\\alpha\\) and \\(\\beta\\) are the zeroes of \\(4x^2 + 8x - 5\\), find \\(\\alpha + \\beta\\) and \\(\\alpha\\beta\\).",
        steps: [
          "Here \\(a = 4\\), \\(b = 8\\), \\(c = -5\\).",
          "\\(\\alpha + \\beta = -\\dfrac{8}{4} = -2\\).",
          "\\(\\alpha\\beta = \\dfrac{-5}{4} = -\\dfrac{5}{4}\\).",
        ],
        answer: "\\(\\alpha + \\beta = -2\\), \\(\\alpha\\beta = -\\dfrac{5}{4}\\)",
      },
      practiceSet: [
        { prompt: "Find the sum of the zeroes of \\(5x^2 - 10x + 1\\).", answer: "\\(2\\)" },
        { prompt: "Find the product of the zeroes of \\(2x^2 + x - 6\\).", answer: "\\(-3\\)" },
        { prompt: "The zeroes of \\(x^2 + px + 12\\) add up to 7. Find \\(p\\).", answer: "\\(p = -7\\)" },
      ],
      pyqExampleId: "54765173-6e7d-4551-aad5-87c2c0463610",
      traps: [
        {
          title: "Losing the minus in the sum",
          body: "For \\(2x^2 - 8x + 1\\), \\(b = -8\\), so the sum is \\(-\\dfrac{-8}{2} = 4\\), not \\(-4\\).",
        },
        {
          title: "Forgetting to divide by a",
          body: "Both results are divided by \\(a\\). For \\(5x^2 + x - 10\\) the product is \\(\\dfrac{-10}{5} = -2\\), not \\(-10\\).",
        },
        {
          title: "Taking the constant as b",
          body: "In \\(4x^2 - 9\\) there is no \\(x\\) term, so \\(b = 0\\) and the sum of the zeroes is 0. The \\(-9\\) is \\(c\\), and it gives the product \\(-\\dfrac{9}{4}\\).",
        },
        {
          title: "Picking c/a for the sum",
          body: "The 2026 MCQ offered \\(\\dfrac{c}{a}\\) and \\(\\dfrac{b}{c}\\) beside \\(-\\dfrac{b}{a}\\). The sum is \\(-\\dfrac{b}{a}\\); \\(\\dfrac{c}{a}\\) is the product.",
        },
      ],
    },
  ],
};
