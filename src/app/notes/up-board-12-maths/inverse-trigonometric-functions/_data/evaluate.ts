import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_IT_EVALUATE_NOTE: SubtopicNote = {
  subtopicName: "Evaluating Inverse Trigonometric Expressions",
  title: "Evaluating Inverse Trigonometric Expressions",
  oneLineDefinition:
    "Find each principal value separately and then combine them; for a ratio of an inverse value, draw the right triangle the inverse value describes.",
  whyItMatters:
    "12 questions: 3 in 2023, 3 in 2024, 1 in 2025 and 5 in 2026. One expression, tan⁻¹√3 − sec⁻¹(−2), was set in every one of the four years, and tan⁻¹√3 − cot⁻¹(−√3) in 2023, 2024 and 2026, as MCQs and as 2-mark questions. sin⁻¹(1/2) = tan⁻¹ x came in 2023 and 2024, sin(tan⁻¹ x) twice in 2026, and cos⁻¹(1/2) + 2 sin⁻¹(1/2) once in 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmit-combine",
      name: "Adding and subtracting principal values",
      intuition:
        "An expression like tan⁻¹a − sec⁻¹b is two separate lookups and one subtraction. The danger is all in the lookups: each value must come from its own branch, and a negative input to sec⁻¹ or cot⁻¹ lands in the second quadrant.",
      definition:
        "- Find each term's principal value on its own, using its branch.\n" +
        "- For a negative input, use \\(\\cos^{-1}, \\sec^{-1}, \\cot^{-1}(-x) = \\pi - (\\text{value at } x)\\) and \\(\\sin^{-1}, \\tan^{-1}, \\operatorname{cosec}^{-1}(-x) = -(\\text{value at } x)\\).\n" +
        "- Then add or subtract the angles with a common denominator.\n" +
        "- Standard values: \\(\\tan^{-1}\\sqrt{3} = \\dfrac{\\pi}{3}\\), \\(\\tan^{-1}1 = \\dfrac{\\pi}{4}\\), \\(\\sin^{-1}\\dfrac{1}{2} = \\dfrac{\\pi}{6}\\), \\(\\cos^{-1}\\dfrac{1}{2} = \\dfrac{\\pi}{3}\\), \\(\\sec^{-1}2 = \\dfrac{\\pi}{3}\\), \\(\\cot^{-1}\\sqrt{3} = \\dfrac{\\pi}{6}\\).",
      formula: {
        label: "Combine after looking up",
        latex: "\\tan^{-1}a \\pm \\sec^{-1}b = (\\text{value in } (-\\tfrac{\\pi}{2}, \\tfrac{\\pi}{2})) \\pm (\\text{value in } [0, \\pi])",
      },
      authoredExample: {
        prompt: "Find \\(\\cos^{-1}\\left(-\\dfrac{1}{2}\\right) - \\tan^{-1}(-1)\\).",
        steps: [
          "\\(\\cos^{-1}\\left(-\\dfrac{1}{2}\\right) = \\pi - \\dfrac{\\pi}{3} = \\dfrac{2\\pi}{3}\\).",
          "\\(\\tan^{-1}(-1) = -\\dfrac{\\pi}{4}\\).",
          "\\(\\dfrac{2\\pi}{3} + \\dfrac{\\pi}{4} = \\dfrac{11\\pi}{12}\\).",
        ],
        answer: "11π/12",
      },
      selfCheckExample: {
        prompt: "Find \\(\\sin^{-1}\\left(-\\dfrac{1}{2}\\right) + \\cos^{-1}\\dfrac{1}{2}\\).",
        steps: ["\\(-\\dfrac{\\pi}{6} + \\dfrac{\\pi}{3}\\)."],
        answer: "π/6",
      },
      practiceSet: [
        { prompt: "Find tan⁻¹(1) + cot⁻¹(−1).", answer: "π/4 + 3π/4 = π" },
        { prompt: "Find sec⁻¹(2) − cosec⁻¹(−2).", answer: "π/3 + π/6 = π/2" },
      ],
      pyqExampleId: "c1311dfa-85af-4111-aef9-8904ea1c1ee9",
      traps: [
        {
          title: "sec⁻¹(−2) taken as −π/3",
          body: "sec⁻¹ never gives a negative angle. sec⁻¹(−2) = π − π/3 = 2π/3, so tan⁻¹√3 − sec⁻¹(−2) is negative overall.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmit-ratio",
      name: "A trigonometric ratio of an inverse value",
      intuition:
        "tan⁻¹x is an angle whose tangent is x: draw a right triangle with opposite side x and adjacent side 1. Every other ratio of that angle is then read off the triangle, with the hypotenuse from Pythagoras.",
      definition:
        "- Let \\(\\theta = \\tan^{-1}x\\), so \\(\\tan\\theta = x\\): opposite x, adjacent 1, hypotenuse \\(\\sqrt{1 + x^2}\\).\n" +
        "- Then \\(\\sin\\theta = \\dfrac{x}{\\sqrt{1 + x^2}}\\), \\(\\cos\\theta = \\dfrac{1}{\\sqrt{1 + x^2}}\\).\n" +
        "- Likewise \\(\\theta = \\sin^{-1}x\\): opposite x, hypotenuse 1, adjacent \\(\\sqrt{1 - x^2}\\).\n" +
        "- To solve \\(\\sin^{-1}a = \\tan^{-1}x\\): find the angle on the left, then take its tangent.",
      formula: {
        label: "Ratios of tan⁻¹ x",
        latex: "\\sin(\\tan^{-1}x) = \\frac{x}{\\sqrt{1 + x^{2}}}, \\qquad \\cos(\\tan^{-1}x) = \\frac{1}{\\sqrt{1 + x^{2}}}",
      },
      authoredExample: {
        prompt: "Find \\(\\tan(\\cos^{-1}x)\\) for \\(0 < x \\le 1\\).",
        steps: [
          "\\(\\theta = \\cos^{-1}x\\): adjacent x, hypotenuse 1, opposite \\(\\sqrt{1 - x^2}\\).",
          "\\(\\tan\\theta = \\dfrac{\\sqrt{1 - x^2}}{x}\\).",
        ],
        answer: "√(1 − x²)/x",
      },
      selfCheckExample: {
        prompt: "If \\(\\cos^{-1}\\dfrac{1}{2} = \\tan^{-1}y\\), find y.",
        steps: ["\\(\\cos^{-1}\\dfrac{1}{2} = \\dfrac{\\pi}{3}\\), so \\(y = \\tan\\dfrac{\\pi}{3}\\)."],
        answer: "√3",
      },
      practiceSet: [
        { prompt: "Find cos(sin⁻¹ x) for |x| ≤ 1.", answer: "√(1 − x²)" },
        { prompt: "Find sin(cos⁻¹(3/5)).", answer: "4/5" },
      ],
      pyqExampleId: "483135ad-bad8-4837-9366-173eef54e6e8",
      traps: [
        {
          title: "Putting x on the wrong side",
          body: "tan θ = x means opposite/adjacent = x/1. Writing x as the hypotenuse gives 1/√(1 − x²)-type answers, which are among the wrong options.",
        },
      ],
    },
  ],
};
