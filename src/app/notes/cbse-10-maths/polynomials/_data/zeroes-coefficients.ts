import type { SubtopicNote } from "@/app/notes/_types";

export const CT_MA_PO_ZEROES_COEFFICIENTS_NOTE: SubtopicNote = {
  subtopicName: "Zeroes and Coefficients of a Quadratic Polynomial",
  title: "Zeroes and Coefficients",
  oneLineDefinition:
    "For ax² + bx + c with zeroes α and β, α + β = −b/a and αβ = c/a; these two facts give expressions such as 1/α + 1/β without finding α and β, and turn a condition on the zeroes into an equation for an unknown coefficient.",
  whyItMatters:
    "124 questions, one hundred and fifteen of them from the board papers, the bulk of the chapter. Every year from 2023 to 2026 the board asked for the sum and product of zeroes, for a value such as 1/α + 1/β or α² + β², and for an unknown coefficient found from a condition on the zeroes. Many are one-mark MCQs where a sign slip picks the wrong option.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctmpo-sum-product",
      name: "Sum and product of zeroes",
      intuition:
        "If α and β are the zeroes, the polynomial is a(x − α)(x − β). Multiply it out and compare with ax² + bx + c: the coefficients carry the sum and the product of the zeroes.",
      definition:
        "- For \\(p(x) = ax^2 + bx + c\\) (\\(a \\neq 0\\)) with zeroes \\(\\alpha, \\beta\\):\n" +
        "- **Sum** \\(\\alpha + \\beta = -\\dfrac{b}{a}\\) and **product** \\(\\alpha\\beta = \\dfrac{c}{a}\\).\n" +
        "- First write the polynomial in **standard order** \\(ax^2 + bx + c\\), so that \\(a\\), \\(b\\), \\(c\\) are read correctly. A missing term has coefficient 0.\n" +
        "- To **find the zeroes**, factorise by splitting the middle term, set each factor to 0, then **verify**: compare their sum with \\(-\\dfrac{b}{a}\\) and product with \\(\\dfrac{c}{a}\\).\n" +
        "- For a **cubic** \\(ax^3 + bx^2 + cx + d\\) with zeroes \\(\\alpha, \\beta, \\gamma\\): \\(\\alpha + \\beta + \\gamma = -\\dfrac{b}{a}\\), \\(\\alpha\\beta + \\beta\\gamma + \\gamma\\alpha = \\dfrac{c}{a}\\), \\(\\alpha\\beta\\gamma = -\\dfrac{d}{a}\\).",
      formula: {
        label: "Zeroes and coefficients",
        latex: "\\alpha + \\beta = -\\frac{b}{a}, \\qquad \\alpha\\beta = \\frac{c}{a}",
      },
      authoredExample: {
        prompt: "Find the zeroes of \\(6x^2 - x - 2\\) and verify the relationship between the zeroes and the coefficients.",
        steps: [
          "Split the middle term: \\(6x^2 - 4x + 3x - 2 = 2x(3x - 2) + 1(3x - 2) = (2x + 1)(3x - 2)\\).",
          "Zeroes: \\(-\\dfrac{1}{2}\\) and \\(\\dfrac{2}{3}\\).",
          "Sum \\(= -\\dfrac{1}{2} + \\dfrac{2}{3} = \\dfrac{1}{6}\\), and \\(-\\dfrac{b}{a} = -\\dfrac{-1}{6} = \\dfrac{1}{6}\\).",
          "Product \\(= -\\dfrac{1}{2} \\times \\dfrac{2}{3} = -\\dfrac{1}{3}\\), and \\(\\dfrac{c}{a} = \\dfrac{-2}{6} = -\\dfrac{1}{3}\\). Both agree.",
        ],
        answer: "Zeroes −1/2 and 2/3; sum 1/6 = −b/a, product −1/3 = c/a",
      },
      selfCheckExample: {
        prompt: "Find the sum and product of the zeroes of \\(3 - 2x - 5x^2\\).",
        steps: [
          "In standard order: \\(-5x^2 - 2x + 3\\), so \\(a = -5\\), \\(b = -2\\), \\(c = 3\\).",
          "Sum \\(= -\\dfrac{-2}{-5} = -\\dfrac{2}{5}\\); product \\(= \\dfrac{3}{-5} = -\\dfrac{3}{5}\\).",
        ],
        answer: "Sum −2/5, product −3/5",
      },
      practiceSet: [
        { prompt: "Find the zeroes of \\(x^2 - 2x - 15\\).", answer: "5 and −3" },
        { prompt: "Find the sum and product of the zeroes of \\(4x^2 - 9\\).", answer: "Sum 0, product −9/4" },
        { prompt: "Find the zeroes of \\(2x^2 + 7x + 3\\) and check their sum.", answer: "−1/2 and −3; sum −7/2 = −b/a" },
        { prompt: "Find the zeroes of \\(x^2 - 7\\).", answer: "√7 and −√7" },
      ],
      pyqExampleId: "13bf7af1-cb40-450e-af86-68a835622b73",
      traps: [
        {
          title: "Reading a, b, c before putting the terms in order",
          body: "In 5x − 7x² + 3 the coefficient of x² is −7, so the sum of zeroes is 5/7, not −7/5 (board 2025).",
        },
        {
          title: "Sum taken as b/a",
          body: "The sum is −b/a, with the minus sign; the product is c/a, with none.",
        },
        {
          title: "A missing x-term",
          body: "When there is no x-term, b = 0 and the sum of zeroes is 0, as for x² − 1 and √2x² − 17 (board 2023).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmpo-symmetric",
      name: "Values like 1/α + 1/β and α² + β²",
      intuition:
        "Do not solve for α and β. Rewrite the expression so that it uses only α + β and αβ, then put in −b/a and c/a.",
      definition:
        "- Write the expression in terms of \\(\\alpha + \\beta\\) and \\(\\alpha\\beta\\) only:\n" +
        "- \\(\\dfrac{1}{\\alpha} + \\dfrac{1}{\\beta} = \\dfrac{\\alpha + \\beta}{\\alpha\\beta}\\)\n" +
        "- \\(\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta\\)\n" +
        "- \\(\\dfrac{\\alpha}{\\beta} + \\dfrac{\\beta}{\\alpha} = \\dfrac{\\alpha^2 + \\beta^2}{\\alpha\\beta}\\) and \\(\\dfrac{1}{\\alpha^2} + \\dfrac{1}{\\beta^2} = \\dfrac{\\alpha^2 + \\beta^2}{(\\alpha\\beta)^2}\\)\n" +
        "- \\((\\alpha - \\beta)^2 = (\\alpha + \\beta)^2 - 4\\alpha\\beta\\)\n" +
        "- \\(\\alpha^3\\beta + \\alpha\\beta^3 = \\alpha\\beta(\\alpha^2 + \\beta^2)\\) and \\((1 - \\alpha)(1 - \\beta) = 1 - (\\alpha + \\beta) + \\alpha\\beta\\)",
      formula: {
        label: "The key rewrite",
        latex: "\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta",
      },
      authoredExample: {
        prompt: "If \\(\\alpha, \\beta\\) are the zeroes of \\(2x^2 - 7x + 3\\), find \\(\\alpha^2 + \\beta^2\\) and \\(\\dfrac{\\alpha}{\\beta} + \\dfrac{\\beta}{\\alpha}\\).",
        steps: [
          "\\(\\alpha + \\beta = \\dfrac{7}{2}\\), \\(\\alpha\\beta = \\dfrac{3}{2}\\).",
          "\\(\\alpha^2 + \\beta^2 = \\dfrac{49}{4} - 2 \\times \\dfrac{3}{2} = \\dfrac{49}{4} - 3 = \\dfrac{37}{4}\\).",
          "\\(\\dfrac{\\alpha}{\\beta} + \\dfrac{\\beta}{\\alpha} = \\dfrac{37/4}{3/2} = \\dfrac{37}{6}\\).",
        ],
        answer: "α² + β² = 37/4; α/β + β/α = 37/6",
      },
      selfCheckExample: {
        prompt: "If \\(\\alpha, \\beta\\) are the zeroes of \\(x^2 - 6x + 4\\), find \\(\\dfrac{1}{\\alpha} + \\dfrac{1}{\\beta}\\).",
        steps: [
          "\\(\\alpha + \\beta = 6\\), \\(\\alpha\\beta = 4\\).",
          "\\(\\dfrac{1}{\\alpha} + \\dfrac{1}{\\beta} = \\dfrac{6}{4} = \\dfrac{3}{2}\\).",
        ],
        answer: "3/2",
      },
      practiceSet: [
        { prompt: "For \\(x^2 - 5x + 6\\), find \\((1 - \\alpha)(1 - \\beta)\\).", answer: "1 − 5 + 6 = 2" },
        { prompt: "For \\(x^2 - 8x + 12\\) with \\(\\alpha > \\beta\\), find \\(\\alpha - \\beta\\).", answer: "(α − β)² = 64 − 48 = 16, so α − β = 4" },
        { prompt: "For \\(x^2 - 4x + 2\\), find \\(\\dfrac{1}{\\alpha^2} + \\dfrac{1}{\\beta^2}\\).", answer: "(16 − 4)/4 = 3" },
        { prompt: "For \\(x^2 - 3x + 2\\), find \\(\\alpha^3\\beta + \\alpha\\beta^3\\).", answer: "αβ(α² + β²) = 2 × 5 = 10" },
      ],
      pyqExampleId: "9178b8c4-e793-4fa6-a302-81ff01f62953",
      traps: [
        {
          title: "α² + β² taken as (α + β)²",
          body: "(α + β)² = α² + β² + 2αβ, so subtract 2αβ. Leaving it in gives a wrong option in the MCQs (board 2023 and 2024).",
        },
        {
          title: "Losing the sign of the product",
          body: "For x² − ax − b the product is −b, so α² + β² = a² + 2b, not a² − 2b (board 2023).",
        },
        {
          title: "Giving ± for α − β when α > β",
          body: "(α − β)² = 100 gives α − β = 10 when α > β is stated; ±10 is the wrong option (board 2024).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctmpo-find-k",
      name: "Finding an unknown coefficient",
      intuition:
        "Each condition on the zeroes is one equation. Translate the words into a statement about α + β, αβ or p(value) = 0, then solve for the unknown.",
      definition:
        "- **A given zero \\(r\\):** put \\(p(r) = 0\\).\n" +
        "- **Zeroes reciprocal of each other:** \\(\\alpha \\cdot \\dfrac{1}{\\alpha} = 1\\), so the product \\(\\dfrac{c}{a} = 1\\), that is \\(c = a\\).\n" +
        "- **One zero \\(m\\) times the other:** call them \\(\\alpha\\) and \\(m\\alpha\\); use \\(\\alpha + m\\alpha = -\\dfrac{b}{a}\\) and \\(m\\alpha^2 = \\dfrac{c}{a}\\).\n" +
        "- **Sum equal to product:** \\(-\\dfrac{b}{a} = \\dfrac{c}{a}\\), that is \\(-b = c\\).\n" +
        "- **What to subtract so that \\(r\\) is a zero:** subtract \\(p(r)\\). To make \\(r\\) a zero by **adding**, add \\(-p(r)\\).\n" +
        "- When the unknown sits in \\(a\\) as well, keep it there: for \\(kx^2 - 30x + 45k\\), the sum is \\(\\dfrac{30}{k}\\) but the product is \\(45\\).",
      formula: {
        label: "One zero m times the other",
        latex: "\\alpha + m\\alpha = -\\frac{b}{a}, \\qquad m\\alpha^2 = \\frac{c}{a}",
      },
      authoredExample: {
        prompt: "One zero of \\(x^2 - 9x + k\\) is twice the other. Find \\(k\\).",
        steps: [
          "Let the zeroes be \\(\\alpha\\) and \\(2\\alpha\\).",
          "Sum: \\(3\\alpha = 9\\), so \\(\\alpha = 3\\) and the zeroes are 3 and 6.",
          "Product: \\(k = 3 \\times 6 = 18\\).",
        ],
        answer: "k = 18",
      },
      selfCheckExample: {
        prompt: "If one zero of \\(5x^2 + 13x + k\\) is the reciprocal of the other, find \\(k\\).",
        steps: [
          "Reciprocal zeroes have product 1.",
          "\\(\\dfrac{k}{5} = 1\\), so \\(k = 5\\).",
        ],
        answer: "k = 5",
      },
      practiceSet: [
        { prompt: "If 3 is a zero of \\(x^2 - 2x + k\\), find \\(k\\).", answer: "9 − 6 + k = 0, so k = −3" },
        { prompt: "For \\(kx^2 - 8x + 2k\\), the sum of zeroes equals their product. Find \\(k\\).", answer: "8/k = 2, so k = 4" },
        { prompt: "What should be subtracted from \\(x^2 - 4x + 7\\) so that 1 is a zero?", answer: "p(1) = 4, so subtract 4" },
        { prompt: "The zeroes of \\(x^2 + px + q\\) are \\(-2\\) and 5. Find \\(p\\) and \\(q\\).", answer: "p = −3, q = −10" },
      ],
      pyqExampleId: "f256b046-9d85-45d2-adc0-2968332491cb",
      traps: [
        {
          title: "Dividing the constant term by the wrong a",
          body: "In kx² − 30x + 45k the product is 45k/k = 45, while the sum is 30/k. Treating a as 1 gives a wrong k (board 2024, 2025 and 2026 versions of this item).",
        },
        {
          title: "Add and subtract mixed up",
          body: "To make r a zero, subtract p(r), or add its negative. For x² − 5x + 4 and r = 3, p(3) = −2, so 2 must be added (board 2024).",
        },
        {
          title: "Reciprocal zeroes read as sum 1",
          body: "Zeroes that are reciprocals multiply to 1; it is the product c/a that equals 1, not the sum (board 2023 and 2025).",
        },
      ],
    },
  ],
};
