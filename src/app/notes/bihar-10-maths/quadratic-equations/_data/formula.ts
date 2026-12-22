import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_QE_FORMULA_NOTE: SubtopicNote = {
  subtopicName: "Quadratic Formula",
  title: "The Quadratic Formula: Using It and Proving It",
  oneLineDefinition:
    "For ax² + bx + c = 0 with a ≠ 0 and b² − 4ac ≥ 0, the roots are x = (−b ± √(b² − 4ac)) / 2a; the formula comes from completing the square.",
  whyItMatters:
    "4 questions, one every year. In 2024 Bihar asked an MCQ on the roots of px² − qx + r = 0 and a written answer that first clears a fraction; in 2025 a written answer by the formula with a surd coefficient; in 2026 the proof of the formula itself.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmqe-apply-formula",
      name: "Finding roots with the formula",
      intuition:
        "Not every quadratic splits into neat brackets. The formula works on all of them: put in \\(a\\), \\(b\\) and \\(c\\), and the two roots come out, one with the plus sign and one with the minus.",
      definition:
        "- Bring the equation to \\(ax^2 + bx + c = 0\\). If it has \\(\\dfrac{1}{x}\\), multiply through by \\(x\\) first.\n" +
        "- Write \\(a\\), \\(b\\), \\(c\\) with their signs on the first line.\n" +
        "- Work out \\(D = b^2 - 4ac\\) on its own line. If \\(D < 0\\) there are no real roots: stop and say so.\n" +
        "- Put the values in \\(x = \\dfrac{-b \\pm \\sqrt{D}}{2a}\\). The whole top line is divided by \\(2a\\).\n" +
        "- Simplify the surd (\\(\\sqrt{40} = 2\\sqrt{10}\\)) and cancel a common factor from the top and the bottom.\n" +
        "- If the letters are different, match them: in \\(px^2 - qx + r = 0\\), \\(a = p\\), \\(b = -q\\), \\(c = r\\).",
      formula: {
        label: "Quadratic formula",
        latex: "x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}",
        symbols: [
          { symbol: "\\(a\\)", meaning: "number with x squared" },
          { symbol: "\\(b\\)", meaning: "number with x, sign included" },
          { symbol: "\\(c\\)", meaning: "number on its own, sign included" },
        ],
      },
      authoredExample: {
        prompt: "Find the roots of \\(3x^2 - 4x - 2 = 0\\) by the quadratic formula.",
        steps: [
          "\\(a = 3\\), \\(b = -4\\), \\(c = -2\\).",
          "\\(D = (-4)^2 - 4(3)(-2) = 16 + 24 = 40\\), and \\(\\sqrt{40} = 2\\sqrt{10}\\).",
          "\\(x = \\dfrac{4 \\pm 2\\sqrt{10}}{6}\\).",
          "Take 2 out of the top: \\(x = \\dfrac{2 \\pm \\sqrt{10}}{3}\\).",
        ],
        answer: "\\(x = \\dfrac{2 + \\sqrt{10}}{3}\\) or \\(x = \\dfrac{2 - \\sqrt{10}}{3}\\)",
      },
      selfCheckExample: {
        prompt: "Find the roots of \\(x^2 + 4x + 1 = 0\\) by the quadratic formula.",
        steps: [
          "\\(a = 1\\), \\(b = 4\\), \\(c = 1\\).",
          "\\(D = 16 - 4 = 12\\), and \\(\\sqrt{12} = 2\\sqrt{3}\\).",
          "\\(x = \\dfrac{-4 \\pm 2\\sqrt{3}}{2}\\).",
        ],
        answer: "\\(x = -2 + \\sqrt{3}\\) or \\(x = -2 - \\sqrt{3}\\)",
      },
      practiceSet: [
        { prompt: "Find the roots of \\(2x^2 - 3x - 1 = 0\\) by the quadratic formula.", answer: "\\(D = 17\\), so \\(x = \\dfrac{3 \\pm \\sqrt{17}}{4}\\)" },
        { prompt: "Find the roots of \\(x - \\dfrac{1}{x} = 2\\), \\(x \\neq 0\\).", answer: "\\(x^2 - 2x - 1 = 0\\), \\(D = 8\\), so \\(x = 1 \\pm \\sqrt{2}\\)" },
        { prompt: "Write the roots of \\(mx^2 + nx - k = 0\\), \\(m \\neq 0\\), by the formula.", answer: "\\(x = \\dfrac{-n \\pm \\sqrt{n^2 + 4mk}}{2m}\\)" },
      ],
      pyqExampleId: "6fa49790-f91b-42d3-bd4b-2a2bcf7bf0bd",
      traps: [
        {
          title: "Minus b when b is negative",
          body: "The formula starts with \\(-b\\). When \\(b = -4\\), \\(-b = +4\\). In \\(px^2 - qx + r = 0\\), \\(b = -q\\), so the top starts with \\(+q\\).",
        },
        {
          title: "Minus 4ac when c is negative",
          body: "With \\(c = -2\\), \\(-4ac\\) turns positive: \\(-4(3)(-2) = +24\\). Keep the formula as \\(b^2 - 4ac\\) and let the signs of the numbers do the work; do not change the minus in the formula itself.",
        },
        {
          title: "Dividing only the root by 2a",
          body: "\\(2a\\) divides the whole of \\(-b \\pm \\sqrt{D}\\). Draw one long fraction bar under the full top line.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmqe-prove-formula",
      name: "Proving the formula by completing the square",
      intuition:
        "The idea is to make the left side a perfect square, \\((x + \\text{something})^2\\). Then a square root undoes it, and \\(x\\) is left alone. The present NCERT book gives the formula without this proof, but Bihar asked the proof in 2026, so learn its steps.",
      definition:
        "- **Step 1.** \\(a \\neq 0\\), so divide by \\(a\\): \\(x^2 + \\dfrac{b}{a}x + \\dfrac{c}{a} = 0\\).\n" +
        "- **Step 2.** Add and subtract the square of half the coefficient of \\(x\\), that is \\(\\left(\\dfrac{b}{2a}\\right)^2\\).\n" +
        "- **Step 3.** The first three terms form a square: \\(\\left(x + \\dfrac{b}{2a}\\right)^2 = \\dfrac{b^2}{4a^2} - \\dfrac{c}{a}\\).\n" +
        "- **Step 4.** Put the right side over \\(4a^2\\): \\(\\left(x + \\dfrac{b}{2a}\\right)^2 = \\dfrac{b^2 - 4ac}{4a^2}\\).\n" +
        "- **Step 5.** If \\(b^2 - 4ac \\geq 0\\), take square roots: \\(x + \\dfrac{b}{2a} = \\pm \\dfrac{\\sqrt{b^2 - 4ac}}{2a}\\).\n" +
        "- **Step 6.** Move \\(\\dfrac{b}{2a}\\) across: \\(x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}\\).",
      formula: {
        label: "The perfect square at the heart of the proof",
        latex: "\\left(x + \\dfrac{b}{2a}\\right)^2 = \\dfrac{b^2 - 4ac}{4a^2}",
      },
      authoredExample: {
        prompt: "Solve \\(x^2 + 6x - 7 = 0\\) by completing the square.",
        steps: [
          "Half of 6 is 3, so add and subtract \\(3^2 = 9\\): \\(x^2 + 6x + 9 - 9 - 7 = 0\\).",
          "\\((x + 3)^2 = 16\\).",
          "\\(x + 3 = \\pm 4\\).",
          "\\(x = -3 + 4\\) or \\(x = -3 - 4\\).",
        ],
        answer: "\\(x = 1\\) or \\(x = -7\\)",
      },
      selfCheckExample: {
        prompt: "Solve \\(x^2 - 4x - 5 = 0\\) by completing the square.",
        steps: [
          "Add and subtract \\(2^2 = 4\\): \\((x - 2)^2 - 4 - 5 = 0\\).",
          "\\((x - 2)^2 = 9\\), so \\(x - 2 = \\pm 3\\).",
        ],
        answer: "\\(x = 5\\) or \\(x = -1\\)",
      },
      practiceSet: [
        { prompt: "What must be added to \\(x^2 + 10x\\) to make it a perfect square?", answer: "\\(5^2 = 25\\), giving \\((x + 5)^2\\)" },
        { prompt: "What must be added to \\(x^2 - \\dfrac{3}{2}x\\) to make it a perfect square?", answer: "\\(\\left(\\dfrac{3}{4}\\right)^2 = \\dfrac{9}{16}\\)" },
        { prompt: "In the proof of the quadratic formula, why must \\(b^2 - 4ac \\geq 0\\) before taking the square root?", answer: "A negative number has no real square root" },
      ],
      pyqExampleId: "2181e46d-41e8-4f74-ad4e-cf7fd3158f85",
      traps: [
        {
          title: "Skipping the division by a",
          body: "Completing the square needs the \\(x^2\\) term to have coefficient 1. Divide the whole equation by \\(a\\) first, and say that you can because \\(a \\neq 0\\).",
        },
        {
          title: "Adding the square on one side only",
          body: "Add \\(\\left(\\dfrac{b}{2a}\\right)^2\\) and subtract it again on the same side, or add it to both sides. Adding it once changes the equation.",
        },
        {
          title: "Dropping the ± at the square root",
          body: "\\((x + 3)^2 = 16\\) gives \\(x + 3 = 4\\) and \\(x + 3 = -4\\). Without \\(\\pm\\) the proof ends with one root, and the final line will not match the formula.",
        },
      ],
    },
  ],
};
