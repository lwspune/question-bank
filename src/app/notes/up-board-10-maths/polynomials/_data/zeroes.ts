import type { SubtopicNote } from "@/app/notes/_types";

export const UT_MA_PO_ZEROES_NOTE: SubtopicNote = {
  subtopicName: "Zeroes and Coefficients of a Quadratic Polynomial",
  title: "Zeroes and Coefficients of a Quadratic Polynomial",
  oneLineDefinition:
    "For ax² + bx + c with zeroes α and β, the sum α + β is −b/a and the product αβ is c/a.",
  whyItMatters:
    "13 questions. The written ones ask you to find the zeroes and verify the relation with the coefficients, or to find an unknown from a given zero. The MCQs ask for the zeroes, their sum or their product.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utmpo-finding-zeroes",
      name: "Finding the zeroes by splitting the middle term",
      intuition:
        "A product is zero only when one factor is zero. So factorise the quadratic, set each factor to zero, and read off the two zeroes.",
      definition:
        "- First write the polynomial in **standard form** \\(ax^2 + bx + c\\).\n" +
        "- **Split the middle term:** find two numbers whose **product is ac** and whose **sum is b**.\n" +
        "- Group in pairs, take out the common factor, and write it as \\((px + q)(rx + s)\\).\n" +
        "- The zeroes are \\(x = -\\dfrac{q}{p}\\) and \\(x = -\\dfrac{s}{r}\\).\n" +
        "- With **no x term**, use \\(x^2 - k = (x - \\sqrt{k})(x + \\sqrt{k})\\): the zeroes are \\(\\pm\\sqrt{k}\\).",
      formula: {
        label: "Split b into two numbers with product ac",
        latex: "ax^2 + bx + c = (px + q)(rx + s) \\;\\Rightarrow\\; x = -\\frac{q}{p},\\; -\\frac{s}{r}",
      },
      authoredExample: {
        prompt: "Find the zeroes of \\(2x^2 - 5x + 3\\).",
        steps: [
          "\\(ac = 6\\) and \\(b = -5\\): the numbers are \\(-2\\) and \\(-3\\).",
          "\\(2x^2 - 2x - 3x + 3 = 2x(x - 1) - 3(x - 1) = (x - 1)(2x - 3)\\).",
          "\\(x - 1 = 0\\) or \\(2x - 3 = 0\\).",
        ],
        answer: "\\(1\\) and \\(\\dfrac{3}{2}\\)",
      },
      practiceSet: [
        { prompt: "Find the zeroes of \\(x^2 + x - 12\\).", answer: "3 and \\(-4\\)" },
        { prompt: "Find the zeroes of \\(4x^2 - 9\\).", answer: "\\(\\pm\\dfrac{3}{2}\\)" },
        { prompt: "Find the zeroes of \\(3x^2 + 5x + 2\\).", answer: "\\(-1\\) and \\(-\\dfrac{2}{3}\\)" },
      ],
      pyqExampleId: "7dd18504-c74e-4026-9a38-c1f4cdb0cf53",
      traps: [
        {
          title: "Not in standard form",
          body: "A polynomial written as 6x² − 3 − 7x has b = −7 and c = −3. Rearrange it to ax² + bx + c before you split the middle term.",
        },
        {
          title: "Sign of the zero",
          body: "The factor (x + 3) gives the zero −3, not 3. Set each factor to zero and solve, rather than reading the number off.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utmpo-sum-product",
      name: "Sum and product of the zeroes",
      intuition:
        "If α and β are the zeroes, the polynomial is a(x − α)(x − β) = a[x² − (α + β)x + αβ]. Matching this with ax² + bx + c gives the sum and the product straight from the coefficients.",
      definition:
        "- For \\(ax^2 + bx + c\\) with zeroes \\(\\alpha, \\beta\\):\n" +
        "- **Sum:** \\(\\alpha + \\beta = -\\dfrac{b}{a}\\) (minus the coefficient of x over the coefficient of \\(x^2\\)).\n" +
        "- **Product:** \\(\\alpha\\beta = \\dfrac{c}{a}\\) (constant term over the coefficient of \\(x^2\\)).\n" +
        "- **To verify the relation:** find the zeroes, add and multiply them, and show the answers equal \\(-\\dfrac{b}{a}\\) and \\(\\dfrac{c}{a}\\).\n" +
        "- A missing term has coefficient 0: in \\(x^2 - 5\\), \\(b = 0\\).",
      formula: {
        label: "Zeroes and coefficients",
        latex: "\\alpha + \\beta = -\\frac{b}{a}, \\qquad \\alpha\\beta = \\frac{c}{a}",
      },
      authoredExample: {
        prompt: "Find the zeroes of \\(x^2 - 2x - 8\\) and verify the relationship between the zeroes and the coefficients.",
        steps: [
          "\\(x^2 - 4x + 2x - 8 = (x - 4)(x + 2)\\), so \\(\\alpha = 4\\), \\(\\beta = -2\\).",
          "Here \\(a = 1\\), \\(b = -2\\), \\(c = -8\\).",
          "Sum \\(= 4 + (-2) = 2\\) and \\(-\\dfrac{b}{a} = -\\dfrac{-2}{1} = 2\\).",
          "Product \\(= 4 \\times (-2) = -8\\) and \\(\\dfrac{c}{a} = -8\\). Both agree, so the relation is verified.",
        ],
        answer: "Zeroes 4 and \\(-2\\); sum \\(2\\), product \\(-8\\)",
      },
      practiceSet: [
        { prompt: "Find the sum of the zeroes of \\(3x^2 + 6x - 1\\).", answer: "\\(-2\\)" },
        { prompt: "Find the product of the zeroes of \\(5x^2 - 2x + 10\\).", answer: "2" },
        { prompt: "Write a quadratic polynomial whose zeroes have sum 3 and product 2.", answer: "\\(x^2 - 3x + 2\\)" },
      ],
      pyqExampleId: "a7fc343e-460f-4c20-80f6-d6e809c38741",
      traps: [
        {
          title: "Dropping the minus in the sum",
          body: "The sum is −b/a. For x² − 2x + 5, b = −2, so the sum is +2, not −2.",
        },
        {
          title: "Dividing by the wrong coefficient",
          body: "Both the sum and the product are divided by a, the coefficient of x². For 4x² − 4x − 1 the product is −1/4, not −1.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utmpo-given-zero",
      name: "An unknown from a given zero",
      intuition:
        "Being a zero means the polynomial gives 0 there. Substitute the zero for x, set the result equal to 0, and you have an ordinary equation for the unknown.",
      definition:
        "- If \\(k\\) is a zero of \\(p(x)\\), then \\(p(k) = 0\\).\n" +
        "- Substitute \\(x = k\\) into every term, keeping brackets around a negative \\(k\\).\n" +
        "- Simplify and solve the equation for the unknown.\n" +
        "- If the zero itself contains the unknown (such as \\(-a\\)), substitute it the same way; terms often cancel.",
      formula: {
        label: "Condition for a zero",
        latex: "k \\text{ is a zero of } p(x) \\Leftrightarrow p(k) = 0",
      },
      authoredExample: {
        prompt: "If 3 is a zero of \\(x^2 + kx - 6\\), find \\(k\\).",
        steps: [
          "\\(p(3) = 0\\): \\(3^2 + 3k - 6 = 0\\).",
          "\\(9 + 3k - 6 = 0\\), so \\(3k = -3\\).",
        ],
        answer: "\\(k = -1\\)",
      },
      practiceSet: [
        { prompt: "If \\(-1\\) is a zero of \\(x^2 - 4x + k\\), find \\(k\\).", answer: "\\(k = -5\\)" },
        { prompt: "If 2 is a zero of \\(kx^2 - 3x - 2\\), find \\(k\\).", answer: "\\(k = 2\\)" },
        { prompt: "If 1 is a zero of \\(ax^2 + ax - 6\\), find \\(a\\).", answer: "\\(a = 3\\)" },
      ],
      pyqExampleId: "db8743e7-244b-4dab-8d55-e95c0884e38a",
      traps: [
        {
          title: "Squaring a negative without brackets",
          body: "For x = −3, (−3)² = 9, but −3² written carelessly becomes −9. Put a negative value in brackets before squaring.",
        },
      ],
    },
  ],
};
