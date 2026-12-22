import type { SubtopicNote } from "@/app/notes/_types";

export const MT_MA_PO_BUILDING_NOTE: SubtopicNote = {
  subtopicName: "Forming a Quadratic Polynomial from its Zeroes",
  title: "Building a Quadratic from its Zeroes",
  oneLineDefinition:
    "If the zeroes of a quadratic have sum S and product P, then x² − Sx + P is such a polynomial, and so is every non-zero multiple k(x² − Sx + P).",
  whyItMatters:
    "4 questions, one in every paper from 2023 to 2026, each the OR choice of a 2-mark question: write a quadratic polynomial from the sum and product of its zeroes. The sum and product given were −1 and √5 (2023), 4 and 1 (2024), −1/4 and 1/4 (2025), and √2 and 1/3 (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtmpo-sum-product-build",
      name: "A quadratic from the sum and product of its zeroes",
      intuition:
        "The sum and product rule also works backwards. Once you know what the two zeroes add up to and multiply to, you can write the polynomial straight away.",
      definition:
        "- If the zeroes have **sum S** and **product P**, a quadratic polynomial is \\(x^2 - Sx + P\\).\n" +
        "- Watch the signs: a **minus** goes before the sum, a **plus** before the product.\n" +
        "- Every non-zero multiple \\(k(x^2 - Sx + P)\\) has the same zeroes, so there are infinitely many answers. Any one of them earns the marks.\n" +
        "- If S or P is a fraction, choose \\(k\\) to clear it, and multiply **every** term by \\(k\\).\n" +
        "- If the two zeroes \\(\\alpha\\) and \\(\\beta\\) are given instead, first find \\(S = \\alpha + \\beta\\) and \\(P = \\alpha\\beta\\).\n" +
        "- A surd in S or P stays as it is: the polynomial may then have an irrational coefficient.",
      formula: {
        label: "Quadratic from sum S and product P",
        latex: "p(x) = k\\left(x^2 - Sx + P\\right), \\quad k \\ne 0",
        symbols: [
          { symbol: "\\(S\\)", meaning: "sum of the zeroes" },
          { symbol: "\\(P\\)", meaning: "product of the zeroes" },
          { symbol: "\\(k\\)", meaning: "any non-zero real number" },
        ],
      },
      authoredExample: {
        prompt: "Find a quadratic polynomial, the sum and product of whose zeroes are \\(\\dfrac{3}{4}\\) and \\(-5\\) respectively.",
        steps: [
          "A quadratic polynomial with sum \\(S\\) and product \\(P\\) is \\(k\\left(x^2 - Sx + P\\right)\\).",
          "\\(x^2 - \\dfrac{3}{4}x + (-5) = x^2 - \\dfrac{3}{4}x - 5\\).",
          "Take \\(k = 4\\) to clear the fraction: \\(4x^2 - 3x - 20\\).",
        ],
        answer: "\\(4x^2 - 3x - 20\\) (or any non-zero multiple of it)",
      },
      selfCheckExample: {
        prompt: "Find a quadratic polynomial whose zeroes are \\(-4\\) and \\(\\dfrac{1}{5}\\).",
        steps: [
          "\\(S = -4 + \\dfrac{1}{5} = -\\dfrac{19}{5}\\) and \\(P = -4 \\times \\dfrac{1}{5} = -\\dfrac{4}{5}\\).",
          "\\(x^2 - \\left(-\\dfrac{19}{5}\\right)x + \\left(-\\dfrac{4}{5}\\right) = x^2 + \\dfrac{19}{5}x - \\dfrac{4}{5}\\).",
          "Take \\(k = 5\\): \\(5x^2 + 19x - 4\\).",
        ],
        answer: "\\(5x^2 + 19x - 4\\)",
      },
      practiceSet: [
        { prompt: "Find a quadratic polynomial whose zeroes have sum \\(-6\\) and product \\(8\\).", answer: "\\(x^2 + 6x + 8\\)" },
        { prompt: "Find a quadratic polynomial whose zeroes have sum \\(\\dfrac{1}{2}\\) and product \\(-3\\).", answer: "\\(2x^2 - x - 6\\)" },
        { prompt: "Find a quadratic polynomial whose zeroes are \\(4\\) and \\(-4\\).", answer: "\\(x^2 - 16\\)" },
        { prompt: "How many quadratic polynomials have zeroes whose sum is 5 and product is 6?", answer: "Infinitely many: \\(k(x^2 - 5x + 6)\\), \\(k \\ne 0\\)" },
      ],
      pyqExampleId: "d479a066-b63f-4b4d-b08b-964821f1f697",
      traps: [
        {
          title: "Copying the sum with its own sign",
          body: "The middle term is \\(-Sx\\). For sum \\(-5\\) and product 2 the polynomial is \\(x^2 + 5x + 2\\), not \\(x^2 - 5x + 2\\).",
        },
        {
          title: "Clearing a fraction in one term only",
          body: "For sum \\(\\dfrac{1}{5}\\) and product \\(-\\dfrac{2}{5}\\), multiplying by 5 gives \\(5x^2 - x - 2\\). The \\(x^2\\) term is multiplied by 5 as well.",
        },
        {
          title: "Changing the sign of the product",
          body: "The constant term is \\(+P\\) exactly as given. For product \\(-7\\) the constant term is \\(-7\\), and for product 7 it is \\(+7\\).",
        },
      ],
    },
  ],
};
