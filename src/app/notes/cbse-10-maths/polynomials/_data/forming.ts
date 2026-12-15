import type { SubtopicNote } from "@/app/notes/_types";

export const CT_MA_PO_FORMING_NOTE: SubtopicNote = {
  subtopicName: "Forming a Quadratic Polynomial from its Zeroes",
  title: "Forming a Polynomial from its Zeroes",
  oneLineDefinition:
    "A quadratic polynomial with zeroes α and β is k[x² − (α + β)x + αβ] for any non-zero k, so infinitely many polynomials share the same zeroes; for new zeroes built from old ones, find their sum and product from the old sum and product.",
  whyItMatters:
    "29 questions, twenty-two of them from the board papers. A polynomial from given zeroes, or from their sum and product, was asked every year from 2023 to 2026. In 2025 nine questions asked for a polynomial whose zeroes are shifted, scaled or reciprocal versions of another polynomial's zeroes.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctmpo-form-polynomial",
      name: "Polynomial from the sum and product of zeroes",
      intuition:
        "Run the sum and product rule backwards. Knowing what the zeroes add to and multiply to fixes the polynomial, up to a constant multiple.",
      definition:
        "- If the zeroes have **sum \\(S\\)** and **product \\(P\\)**, a quadratic polynomial is \\(x^2 - Sx + P\\).\n" +
        "- Note the **minus** before \\(Sx\\) and the **plus** before \\(P\\).\n" +
        "- Any **non-zero multiple** \\(k(x^2 - Sx + P)\\) has the same zeroes, so there are **infinitely many** such polynomials. Multiply by a suitable \\(k\\) to clear fractions.\n" +
        "- From the zeroes themselves: \\(k(x - \\alpha)(x - \\beta)\\).\n" +
        "- For surd zeroes such as \\(a + \\sqrt{b}\\) and \\(a - \\sqrt{b}\\): sum \\(2a\\), product \\(a^2 - b\\), both rational.",
      formula: {
        label: "Quadratic from its zeroes",
        latex: "p(x) = k\\left[x^2 - (\\alpha + \\beta)x + \\alpha\\beta\\right], \\quad k \\neq 0",
      },
      authoredExample: {
        prompt: "Find a quadratic polynomial whose zeroes are \\(3 + \\sqrt{2}\\) and \\(3 - \\sqrt{2}\\).",
        steps: [
          "Sum \\(= (3 + \\sqrt{2}) + (3 - \\sqrt{2}) = 6\\).",
          "Product \\(= 3^2 - (\\sqrt{2})^2 = 9 - 2 = 7\\).",
          "Polynomial: \\(x^2 - 6x + 7\\).",
        ],
        answer: "\\(x^2 - 6x + 7\\) (or any non-zero multiple)",
      },
      selfCheckExample: {
        prompt: "Find a quadratic polynomial whose zeroes have sum \\(-\\dfrac{2}{3}\\) and product \\(-1\\).",
        steps: [
          "\\(x^2 - \\left(-\\dfrac{2}{3}\\right)x + (-1) = x^2 + \\dfrac{2}{3}x - 1\\).",
          "Multiply by 3 to clear the fraction: \\(3x^2 + 2x - 3\\).",
        ],
        answer: "\\(3x^2 + 2x - 3\\)",
      },
      practiceSet: [
        { prompt: "Find a quadratic polynomial with zeroes 4 and \\(-\\dfrac{1}{2}\\).", answer: "\\(2x^2 - 7x - 4\\)" },
        { prompt: "Find a quadratic polynomial whose zeroes have sum 0 and product \\(-7\\).", answer: "\\(x^2 - 7\\)" },
        { prompt: "How many quadratic polynomials have zeroes 1 and 6?", answer: "Infinitely many: k(x² − 7x + 6), k ≠ 0" },
        { prompt: "Find a quadratic polynomial whose zeroes are \\(1 + \\sqrt{3}\\) and \\(1 - \\sqrt{3}\\).", answer: "\\(x^2 - 2x - 2\\)" },
      ],
      pyqExampleId: "9f48aebd-51d8-4f1b-8fb0-be11728e33fe",
      traps: [
        {
          title: "A wrong sign on the middle term",
          body: "The middle term is −(sum)x. For sum −3 and product −2 the polynomial is x² + 3x − 2, or its negative −x² − 3x + 2 (board 2026).",
        },
        {
          title: "Thinking only one polynomial has these zeroes",
          body: "Every non-zero multiple has the same zeroes, so the number of polynomials with zeroes −1 and 2 is infinite (board 2023 MCQs).",
        },
        {
          title: "Rejecting an option because it is a multiple",
          body: "An option such as 5(9x² − 4) or −3x² − x − 6 can be the right answer: check its zeroes, or its sum and product, rather than its look (board 2023 and 2026).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmpo-new-zeroes",
      name: "New zeroes from old: shifted, scaled, reciprocal",
      intuition:
        "Find the old zeroes (or just their sum S and product P), change them as the question says, and form the polynomial from the new sum and product.",
      definition:
        "- If the old polynomial factorises easily, find its zeroes, change each one, then use \\(x^2 - (\\text{new sum})x + \\text{new product}\\).\n" +
        "- If the zeroes are letters or surds, work from \\(S = \\alpha + \\beta\\) and \\(P = \\alpha\\beta\\):\n" +
        "- **Shifted** \\(\\alpha + h, \\beta + h\\): sum \\(S + 2h\\), product \\(P + hS + h^2\\).\n" +
        "- **Scaled** \\(k\\alpha, k\\beta\\): sum \\(kS\\), product \\(k^2P\\).\n" +
        "- **Reciprocal** \\(\\dfrac{1}{\\alpha}, \\dfrac{1}{\\beta}\\): sum \\(\\dfrac{S}{P}\\), product \\(\\dfrac{1}{P}\\). For \\(ax^2 + bx + c\\) this is just \\(cx^2 + bx + a\\).\n" +
        "- **Squared** \\(\\alpha^2, \\beta^2\\): sum \\(S^2 - 2P\\), product \\(P^2\\).",
      formula: {
        label: "Shifted zeroes",
        latex: "(\\alpha + h) + (\\beta + h) = S + 2h, \\qquad (\\alpha + h)(\\beta + h) = P + hS + h^2",
      },
      authoredExample: {
        prompt: "Find the zeroes of \\(2x^2 + x - 6\\). Hence find a polynomial whose zeroes are each 1 more than those zeroes.",
        steps: [
          "\\(2x^2 + 4x - 3x - 6 = 2x(x + 2) - 3(x + 2) = (2x - 3)(x + 2)\\): zeroes \\(\\dfrac{3}{2}\\) and \\(-2\\).",
          "New zeroes: \\(\\dfrac{5}{2}\\) and \\(-1\\).",
          "New sum \\(= \\dfrac{3}{2}\\), new product \\(= -\\dfrac{5}{2}\\).",
          "Polynomial: \\(x^2 - \\dfrac{3}{2}x - \\dfrac{5}{2}\\), or \\(2x^2 - 3x - 5\\).",
        ],
        answer: "\\(2x^2 - 3x - 5\\)",
      },
      selfCheckExample: {
        prompt: "Write a polynomial whose zeroes are the reciprocals of the zeroes of \\(3x^2 - 7x + 2\\).",
        steps: [
          "Reverse the coefficients: \\(2x^2 - 7x + 3\\).",
          "Check: \\(3x^2 - 7x + 2\\) has zeroes 2 and \\(\\dfrac{1}{3}\\); \\(2x^2 - 7x + 3 = (2x - 1)(x - 3)\\) has zeroes \\(\\dfrac{1}{2}\\) and 3.",
        ],
        answer: "\\(2x^2 - 7x + 3\\)",
      },
      practiceSet: [
        { prompt: "The zeroes of \\(x^2 - x - 6\\) are 3 and \\(-2\\). Find a polynomial whose zeroes are twice these.", answer: "Zeroes 6 and −4: \\(x^2 - 2x - 24\\)" },
        { prompt: "If \\(\\alpha, \\beta\\) are the zeroes of \\(x^2 - 4x + 1\\), find a polynomial with zeroes \\(\\alpha^2\\) and \\(\\beta^2\\).", answer: "Sum 16 − 2 = 14, product 1: \\(x^2 - 14x + 1\\)" },
        { prompt: "If \\(\\alpha, \\beta\\) are the zeroes of \\(x^2 + 2x - 5\\), find a polynomial with zeroes \\(\\alpha - 1\\) and \\(\\beta - 1\\).", answer: "Sum −4, product −5 + 2 + 1 = −2: \\(x^2 + 4x - 2\\)" },
        { prompt: "Write a polynomial whose zeroes are the reciprocals of the zeroes of \\(4x^2 + 5x - 6\\).", answer: "\\(-6x^2 + 5x + 4\\)" },
      ],
      pyqExampleId: "856839f7-3f54-4211-bcf5-65fb750df079",
      traps: [
        {
          title: "Shifting the product by h alone",
          body: "Adding h to each zero changes the sum by 2h, and the product to P + hS + h², not P + h. When the zeroes are easy, shift them one by one and multiply (board 2025).",
        },
        {
          title: "Squaring only one zero, or using the old sum",
          body: "For zeroes α² and β², the new sum is (α + β)² − 2αβ, not (α + β)²; the new product is (αβ)² (board 2023).",
        },
      ],
    },
  ],
};
