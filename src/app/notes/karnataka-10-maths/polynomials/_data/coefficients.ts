import type { SubtopicNote } from "@/app/notes/_types";

export const KT_MA_PO_COEFFICIENTS_NOTE: SubtopicNote = {
  subtopicName: "Zeroes and Coefficients of a Quadratic Polynomial",
  title: "Zeroes and Coefficients of a Quadratic Polynomial",
  oneLineDefinition:
    "For ax² + bx + c, the two zeroes add up to −b/a and multiply to c/a, so the coefficients tell you the sum and product of the zeroes without finding them.",
  whyItMatters:
    "4 questions. A three-mark question in 2023 (as the OR), 2025 and 2026 asked you to find the zeroes of a quadratic and verify the relationship between zeroes and coefficients; 2023 and 2025 printed the same polynomial. The 2024 paper set a one-mark MCQ on the product of the zeroes.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktmpo-sum-product",
      name: "Sum and product of the zeroes",
      intuition:
        "If α and β are the zeroes, the polynomial is a(x − α)(x − β). Multiply it out and compare with ax² + bx + c: the x term gives the sum of the zeroes and the constant term gives their product.",
      definition:
        "- If α and β are the zeroes of \\(ax^2 + bx + c\\): \\(\\alpha + \\beta = -\\dfrac{b}{a}\\) and \\(\\alpha\\beta = \\dfrac{c}{a}\\).\n" +
        "- The sum carries a minus sign; the product does not.\n" +
        "- A missing term has coefficient 0: in \\(3x^2 - 12\\), \\(b = 0\\), so the sum of the zeroes is 0.\n" +
        "- **Forming a quadratic** from the sum S and product P of its zeroes: \\(x^2 - Sx + P\\), or any non-zero multiple of it.",
      formula: {
        label: "Sum and product of the zeroes",
        latex: "\\alpha + \\beta = -\\frac{b}{a}, \\quad \\alpha\\beta = \\frac{c}{a}",
      },
      authoredExample: {
        prompt: "Find a quadratic polynomial the sum of whose zeroes is \\(-3\\) and the product is 2.",
        steps: [
          "Use \\(x^2 - (\\text{sum})x + \\text{product}\\).",
          "\\(x^2 - (-3)x + 2 = x^2 + 3x + 2\\).",
          "Check: sum \\(= -\\dfrac{3}{1} = -3\\), product \\(= \\dfrac{2}{1} = 2\\).",
        ],
        answer: "\\(x^2 + 3x + 2\\)",
      },
      selfCheckExample: {
        prompt: "If α and β are the zeroes of \\(2x^2 - 5x + 3\\), find \\(\\alpha + \\beta\\) and \\(\\alpha\\beta\\).",
        steps: [
          "\\(a = 2\\), \\(b = -5\\), \\(c = 3\\).",
          "\\(\\alpha + \\beta = -\\dfrac{-5}{2} = \\dfrac{5}{2}\\) and \\(\\alpha\\beta = \\dfrac{3}{2}\\).",
        ],
        answer: "\\(\\dfrac{5}{2}\\) and \\(\\dfrac{3}{2}\\)",
      },
      practiceSet: [
        { prompt: "Find the sum and product of the zeroes of \\(3x^2 - 12\\).", answer: "Sum \\(= -\\dfrac{0}{3} = 0\\), product \\(= \\dfrac{-12}{3} = -4\\)" },
        { prompt: "Find a quadratic polynomial whose zeroes are 3 and \\(-1\\).", answer: "Sum 2, product \\(-3\\): \\(x^2 - 2x - 3\\)" },
      ],
      pyqExampleId: "d13fb0d0-2e02-4451-9840-b2464936fce2",
      traps: [
        {
          title: "Losing the minus in the sum",
          body: "The sum is −b/a. For x² − 6x + 5 the sum of the zeroes is 6, not −6, because b itself is −6.",
        },
        {
          title: "Swapping sum and product",
          body: "b goes with the sum and c with the product. A quick test: for (x − 1)(x − 2) = x² − 3x + 2, the zeroes 1 and 2 add to 3 and multiply to 2.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktmpo-find-verify",
      name: "Finding the zeroes and verifying the relationship",
      intuition:
        "Factorise the quadratic by splitting the middle term, set each factor to zero, and you have the zeroes. Then add them and multiply them, and show that the answers match −b/a and c/a worked out from the coefficients.",
      definition:
        "- **Split the middle term:** find two numbers whose product is \\(ac\\) and whose sum is \\(b\\).\n" +
        "- Group and factorise into two brackets; set each bracket to 0 for the zeroes.\n" +
        "- **Verify the sum:** add the zeroes, then work out \\(-\\dfrac{b}{a}\\) on its own and show they are equal.\n" +
        "- **Verify the product:** multiply the zeroes, then work out \\(\\dfrac{c}{a}\\) and show they are equal.\n" +
        "- A three-mark answer needs the factors, both zeroes and BOTH checks.",
      formula: {
        label: "Splitting the middle term",
        latex: "ax^2 + bx + c: \\quad pq = ac, \\quad p + q = b",
      },
      authoredExample: {
        prompt: "Find the zeroes of \\(6x^2 - 7x - 3\\) and verify the relationship between the zeroes and the coefficients.",
        steps: [
          "\\(ac = -18\\). The numbers \\(-9\\) and \\(2\\) multiply to \\(-18\\) and add to \\(-7\\).",
          "\\(6x^2 - 9x + 2x - 3 = 3x(2x - 3) + 1(2x - 3) = (2x - 3)(3x + 1)\\).",
          "Zeroes: \\(\\dfrac{3}{2}\\) and \\(-\\dfrac{1}{3}\\).",
          "Sum \\(= \\dfrac{3}{2} - \\dfrac{1}{3} = \\dfrac{7}{6}\\), and \\(-\\dfrac{b}{a} = -\\dfrac{-7}{6} = \\dfrac{7}{6}\\).",
          "Product \\(= \\dfrac{3}{2} \\times \\left(-\\dfrac{1}{3}\\right) = -\\dfrac{1}{2}\\), and \\(\\dfrac{c}{a} = \\dfrac{-3}{6} = -\\dfrac{1}{2}\\).",
        ],
        answer: "Zeroes \\(\\dfrac{3}{2}\\) and \\(-\\dfrac{1}{3}\\); both relationships hold.",
      },
      selfCheckExample: {
        prompt: "Find the zeroes of \\(x^2 + 9x + 20\\) and verify the relationship between the zeroes and the coefficients.",
        steps: [
          "\\(x^2 + 9x + 20 = (x + 4)(x + 5)\\), so the zeroes are \\(-4\\) and \\(-5\\).",
          "Sum \\(= -9 = -\\dfrac{9}{1}\\). Product \\(= 20 = \\dfrac{20}{1}\\).",
        ],
        answer: "Zeroes \\(-4\\) and \\(-5\\); both relationships hold.",
      },
      practiceSet: [
        { prompt: "Find the zeroes of \\(x^2 - 25\\) and verify the relationship.", answer: "Zeroes 5 and \\(-5\\): sum \\(0 = -\\dfrac{0}{1}\\), product \\(-25 = \\dfrac{-25}{1}\\)" },
        { prompt: "Find the zeroes of \\(4x^2 - 4x + 1\\) and verify the relationship.", answer: "\\((2x - 1)^2\\): both zeroes are \\(\\dfrac{1}{2}\\). Sum \\(1 = -\\dfrac{-4}{4}\\), product \\(\\dfrac{1}{4} = \\dfrac{1}{4}\\)" },
      ],
      pyqExampleId: "ad15be08-ead6-4a86-ade3-8f270c667b85",
      traps: [
        {
          title: "Sign of a zero",
          body: "The factor (x + 4) gives the zero −4, not 4. Set the bracket equal to 0 and solve; do not just copy the number.",
        },
        {
          title: "Checking only one relationship",
          body: "\"Verify the relationship\" means both the sum and the product. Showing only one loses a mark.",
        },
        {
          title: "Splitting with the wrong pair",
          body: "The two numbers must multiply to ac, not to c alone, whenever a is not 1. For 6x² − 7x − 3, look for a product of −18, not −3.",
        },
      ],
    },
  ],
};
