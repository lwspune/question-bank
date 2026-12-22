import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_PO_FORMING_NOTE: SubtopicNote = {
  subtopicName: "Forming a Quadratic Polynomial from its Zeroes",
  title: "Forming a Quadratic from its Zeroes",
  oneLineDefinition:
    "A quadratic with zeroes α and β is (x − α)(x − β) = x² − (α + β)x + αβ; with sum S and product P it is x² − Sx + P, or any non-zero multiple of it.",
  whyItMatters:
    "6 questions, all Section A MCQs. Four give two zeroes and ask which polynomial has them: 4 and −2 (2024), 2 and −2, and 3 and −10 (both 2025), and −3 and 2 (2026). One gives the sum 3 and the product −2 (2025), and one gives the zeroes −2 and −3 of x² + (a + 1)x + b and asks for a and b (2024).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmpo-from-two-zeroes",
      name: "A quadratic from its two zeroes",
      intuition:
        "Each zero gives a bracket. Multiply the two brackets and you have the polynomial. In an MCQ, checking the sum and the product against the options is even quicker.",
      definition:
        "- If \\(\\alpha\\) and \\(\\beta\\) are the zeroes, a quadratic is \\((x - \\alpha)(x - \\beta) = x^2 - (\\alpha + \\beta)x + \\alpha\\beta\\).\n" +
        "- So the x term carries **minus the sum**, and the constant term is **plus the product**.\n" +
        "- Every non-zero multiple \\(k(x - \\alpha)(x - \\beta)\\) has the same zeroes.\n" +
        "- **In an MCQ:** find the sum and the product first. The coefficient of x must be minus the sum and the constant must be the product. That rules out the wrong options at once.\n" +
        "- A pair \\(m\\) and \\(-m\\) has sum 0, so the polynomial is \\(x^2 - m^2\\), with no x term.",
      formula: {
        label: "Quadratic from two zeroes",
        latex: "p(x) = (x - \\alpha)(x - \\beta) = x^2 - (\\alpha + \\beta)x + \\alpha\\beta",
        symbols: [
          { symbol: "\\(\\alpha, \\beta\\)", meaning: "the two zeroes" },
        ],
      },
      authoredExample: {
        prompt: "Find a quadratic polynomial whose zeroes are \\(5\\) and \\(-8\\).",
        steps: [
          "Sum \\(= 5 + (-8) = -3\\) and product \\(= 5 \\times (-8) = -40\\).",
          "\\(x^2 - (\\text{sum})x + \\text{product} = x^2 - (-3)x + (-40)\\)",
          "\\(= x^2 + 3x - 40\\). Check: \\((x - 5)(x + 8) = x^2 + 3x - 40\\).",
        ],
        answer: "\\(x^2 + 3x - 40\\)",
      },
      selfCheckExample: {
        prompt: "Which of these has zeroes \\(-6\\) and \\(-1\\): \\(x^2 - 7x + 6\\), \\(x^2 + 7x + 6\\) or \\(x^2 + 5x - 6\\)?",
        steps: [
          "Sum \\(= -6 + (-1) = -7\\), so the x term is \\(+7x\\).",
          "Product \\(= (-6)(-1) = 6\\), so the constant term is \\(+6\\).",
        ],
        answer: "\\(x^2 + 7x + 6\\)",
      },
      practiceSet: [
        { prompt: "Find a quadratic polynomial whose zeroes are \\(7\\) and \\(-7\\).", answer: "\\(x^2 - 49\\)" },
        { prompt: "Find a quadratic polynomial whose zeroes are \\(\\dfrac{1}{3}\\) and \\(2\\).", answer: "\\(3x^2 - 7x + 2\\)" },
        { prompt: "Find a quadratic polynomial whose zeroes are \\(-4\\) and \\(9\\).", answer: "\\(x^2 - 5x - 36\\)" },
      ],
      pyqExampleId: "71c75886-176f-408a-8f80-80e8c451e562",
      traps: [
        {
          title: "Putting the sum in with its own sign",
          body: "For zeroes 6 and \\(-2\\) the sum is 4, so the x term is \\(-4x\\): \\(x^2 - 4x - 12\\), not \\(x^2 + 4x - 12\\).",
        },
        {
          title: "Writing the bracket with the zero's own sign",
          body: "The zero \\(-9\\) gives the bracket \\((x + 9)\\), not \\((x - 9)\\).",
        },
        {
          title: "Writing a plus between the squares",
          body: "Zeroes 5 and \\(-5\\) give \\(x^2 - 25\\). The polynomial \\(x^2 + 25\\) has no real zeroes at all.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmpo-sum-product-given",
      name: "From the sum and product, and finding hidden coefficients",
      intuition:
        "Sometimes the paper gives the sum and the product instead of the zeroes. Sometimes it gives the zeroes and hides the coefficients. Both use the same rule, in two directions.",
      definition:
        "- **Sum S and product P given:** a quadratic is \\(k(x^2 - Sx + P)\\), with \\(k \\ne 0\\). If S or P is a fraction, choose \\(k\\) to clear it and multiply **every** term.\n" +
        "- **Zeroes given, coefficients unknown:** find the sum and the product of the zeroes, then set them equal to \\(-\\dfrac{b}{a}\\) and \\(\\dfrac{c}{a}\\) of the printed polynomial.\n" +
        "- In \\(x^2 + (m + 2)x + n\\), the sum of the zeroes is \\(-(m + 2)\\) and the product is \\(n\\).\n" +
        "- **Quick check:** put each given zero into your answer. The value must be 0.",
      formula: {
        label: "Quadratic from sum S and product P",
        latex: "k\\,(x^2 - Sx + P), \\quad k \\neq 0",
        symbols: [
          { symbol: "\\(S\\)", meaning: "sum of the zeroes" },
          { symbol: "\\(P\\)", meaning: "product of the zeroes" },
        ],
      },
      authoredExample: {
        prompt: "If \\(1\\) and \\(-6\\) are the zeroes of \\(x^2 + (p - 3)x + q\\), find \\(p\\) and \\(q\\).",
        steps: [
          "Sum of the zeroes \\(= 1 + (-6) = -5\\); product \\(= 1 \\times (-6) = -6\\).",
          "Sum \\(= -\\dfrac{b}{a} = -(p - 3)\\). So \\(-(p - 3) = -5\\), giving \\(p - 3 = 5\\) and \\(p = 8\\).",
          "Product \\(= \\dfrac{c}{a} = q\\), so \\(q = -6\\).",
          "Check: \\(x^2 + 5x - 6 = (x - 1)(x + 6)\\).",
        ],
        answer: "\\(p = 8\\), \\(q = -6\\)",
      },
      selfCheckExample: {
        prompt: "Find a quadratic polynomial whose zeroes have sum \\(-\\dfrac{4}{5}\\) and product \\(-1\\).",
        steps: [
          "\\(x^2 - \\left(-\\dfrac{4}{5}\\right)x + (-1) = x^2 + \\dfrac{4}{5}x - 1\\).",
          "Take \\(k = 5\\) and multiply every term: \\(5x^2 + 4x - 5\\).",
        ],
        answer: "\\(5x^2 + 4x - 5\\)",
      },
      practiceSet: [
        { prompt: "Find a quadratic polynomial whose zeroes have sum \\(6\\) and product \\(-7\\).", answer: "\\(x^2 - 6x - 7\\)" },
        { prompt: "Find a quadratic polynomial whose zeroes have sum \\(0\\) and product \\(-\\dfrac{4}{9}\\).", answer: "\\(9x^2 - 4\\)" },
        { prompt: "If \\(2\\) and \\(5\\) are the zeroes of \\(x^2 - (m + 1)x + n\\), find \\(m\\) and \\(n\\).", answer: "\\(m = 6\\), \\(n = 10\\)" },
      ],
      pyqExampleId: "19c585d3-4486-4598-a730-54bbf79d7086",
      traps: [
        {
          title: "Clearing a fraction in one term only",
          body: "For sum \\(\\dfrac{5}{6}\\) and product \\(-1\\), multiply every term by 6: \\(6x^2 - 5x - 6\\). Writing \\(x^2 - 5x - 6\\) changes the zeroes.",
        },
        {
          title: "Leaving out the minus when matching the sum",
          body: "In \\(x^2 + (m + 2)x + n\\) the sum of the zeroes is \\(-(m + 2)\\). Setting \\(m + 2\\) itself equal to the sum gives a wrong value of m.",
        },
        {
          title: "Changing the sign of the product",
          body: "The constant term is the product exactly as given. A product of \\(-11\\) means the constant term is \\(-11\\), not \\(+11\\).",
        },
      ],
    },
  ],
};
