import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_IT_PROPERTIES_NOTE: SubtopicNote = {
  subtopicName: "Properties of Inverse Trigonometric Functions",
  title: "Properties of Inverse Trigonometric Functions",
  oneLineDefinition:
    "Inverse trigonometric expressions are simplified by a substitution that turns the inside into a single ratio, by the right-triangle conversions, and by the tan⁻¹ addition formula.",
  whyItMatters:
    "19 questions: 1 in 2023, 2 in 2024, 5 in 2025 and 11 in 2026. Seven ask for the simplest form by a substitution: 3 sin⁻¹ x in 2024, 3 cos⁻¹ x in 2026, the √(1 + sin x) form for cot⁻¹ in 2025 and 2026, the √(1 + x) and √(1 − x) form for tan⁻¹ in 2025, and (cos x − sin x)/(cos x + sin x) and the a³ form in 2026. Six convert one inverse function into another, such as cot⁻¹(1/√(x² − 1)) in 2025 and 2026. Three add tan⁻¹ values, all in 2026, including four terms summing to π/4.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmit-substitution",
      name: "Simplest form by a substitution",
      intuition:
        "Inside many of these expressions is a disguised trigonometric formula. Put x equal to a ratio of θ, let the inside collapse to tan, sin or cos of a single angle, and the inverse function cancels it, as long as that angle lies in the branch.",
      definition:
        "- **Pick the substitution from the shape:** \\(\\sqrt{a^2 - x^2}\\): \\(x = a\\sin\\theta\\); \\(3x - 4x^3\\): \\(x = \\sin\\theta\\); \\(4x^3 - 3x\\): \\(x = \\cos\\theta\\); \\(3a^2x - x^3\\) over \\(a^3 - 3ax^2\\): \\(x = a\\tan\\theta\\).\n" +
        "- **Quotients of cos and sin:** divide by \\(\\cos x\\): \\(\\dfrac{\\cos x - \\sin x}{\\cos x + \\sin x} = \\dfrac{1 - \\tan x}{1 + \\tan x} = \\tan\\left(\\dfrac{\\pi}{4} - x\\right)\\).\n" +
        "- **Square roots of 1 ± sin x or 1 ± cos x:** write \\(1 \\pm \\sin x = \\left(\\cos\\dfrac{x}{2} \\pm \\sin\\dfrac{x}{2}\\right)^2\\) and \\(1 + \\cos x = 2\\cos^2\\dfrac{x}{2}\\), \\(1 - \\cos x = 2\\sin^2\\dfrac{x}{2}\\).\n" +
        "- Then cancel, \\(\\tan^{-1}(\\tan\\phi) = \\phi\\), **only** after checking φ lies in the branch for the given x.\n" +
        "- Triple angles: \\(3\\sin^{-1}x = \\sin^{-1}(3x - 4x^3)\\) for \\(|x| \\le \\tfrac{1}{2}\\); \\(3\\cos^{-1}x = \\cos^{-1}(4x^3 - 3x)\\) for \\(\\tfrac{1}{2} \\le x \\le 1\\).",
      formula: {
        label: "Common substitutions",
        latex: "\\tan^{-1}\\frac{2x}{1 - x^{2}} = 2\\tan^{-1}x\\ (|x| < 1), \\qquad 3\\sin^{-1}x = \\sin^{-1}(3x - 4x^{3})\\ (|x| \\le \\tfrac{1}{2})",
      },
      authoredExample: {
        prompt: "Write \\(\\tan^{-1}\\dfrac{2x}{1 - x^2}\\), \\(|x| < 1\\), in simplest form.",
        steps: [
          "Put \\(x = \\tan\\theta\\), \\(\\theta \\in \\left(-\\dfrac{\\pi}{4}, \\dfrac{\\pi}{4}\\right)\\).",
          "\\(\\dfrac{2\\tan\\theta}{1 - \\tan^2\\theta} = \\tan 2\\theta\\), and \\(2\\theta \\in \\left(-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right)\\).",
          "So the expression is \\(2\\theta = 2\\tan^{-1}x\\).",
        ],
        answer: "2 tan⁻¹ x",
      },
      selfCheckExample: {
        prompt: "Simplify \\(\\tan^{-1}\\left(\\dfrac{\\cos x + \\sin x}{\\cos x - \\sin x}\\right)\\), \\(-\\dfrac{3\\pi}{4} < x < \\dfrac{\\pi}{4}\\).",
        steps: ["Divide by \\(\\cos x\\): \\(\\dfrac{1 + \\tan x}{1 - \\tan x} = \\tan\\left(\\dfrac{\\pi}{4} + x\\right)\\), and \\(\\dfrac{\\pi}{4} + x\\) lies in \\(\\left(-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right)\\)."],
        answer: "π/4 + x",
      },
      practiceSet: [
        { prompt: "Simplify tan⁻¹(√(1 + x²) − 1)/x, x ≠ 0, with x = tan θ.", answer: "½ tan⁻¹ x" },
        { prompt: "Simplify tan⁻¹ √((1 − cos x)/(1 + cos x)), 0 < x < π.", answer: "x/2" },
      ],
      pyqExampleId: "636f65c2-7c8e-4fd7-8733-66abea755ff4",
      traps: [
        {
          title: "Cancelling outside the branch",
          body: "tan⁻¹(tan φ) = φ only for φ in (−π/2, π/2). The interval given with x is there to make this true; use it to justify the cancellation.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmit-convert",
      name: "Converting one inverse function into another",
      intuition:
        "Every inverse value is an angle in a right triangle. Once you have the triangle for one function, the same angle can be named by any other ratio. So sin⁻¹x, tan⁻¹ of something and cos⁻¹ of something can all be the same angle.",
      definition:
        "- Put \\(\\theta = \\sin^{-1}x\\): opposite x, hypotenuse 1, adjacent \\(\\sqrt{1 - x^2}\\). So \\(\\theta = \\tan^{-1}\\dfrac{x}{\\sqrt{1 - x^2}} = \\cos^{-1}\\sqrt{1 - x^2}\\) (for \\(0 \\le x < 1\\) in the cos⁻¹ form).\n" +
        "- Put \\(\\theta = \\sec^{-1}x\\): \\(\\cos\\theta = \\dfrac{1}{x}\\), so \\(\\cos(\\sec^{-1}x) = \\dfrac{1}{x}\\).\n" +
        "- \\(\\cot^{-1}\\dfrac{1}{\\sqrt{x^2 - 1}}\\), \\(x > 1\\): put \\(x = \\sec\\theta\\), then \\(\\sqrt{x^2 - 1} = \\tan\\theta\\) and the expression is \\(\\cot^{-1}(\\cot\\theta) = \\theta = \\sec^{-1}x\\).\n" +
        "- \\(\\tan^{-1}\\dfrac{x}{\\sqrt{a^2 - x^2}}\\), \\(|x| < a\\): put \\(x = a\\sin\\theta\\), giving \\(\\sin^{-1}\\dfrac{x}{a}\\).",
      formula: {
        label: "Triangle conversions",
        latex: "\\sin^{-1}x = \\tan^{-1}\\frac{x}{\\sqrt{1 - x^{2}}}, \\qquad \\cot^{-1}\\frac{1}{\\sqrt{x^{2} - 1}} = \\sec^{-1}x\\ (x > 1)",
      },
      authoredExample: {
        prompt: "Write \\(\\tan^{-1}\\dfrac{\\sqrt{1 - x^2}}{x}\\), \\(0 < x < 1\\), as an inverse cosine.",
        steps: [
          "Put \\(x = \\cos\\theta\\), \\(\\theta \\in \\left(0, \\dfrac{\\pi}{2}\\right)\\): \\(\\sqrt{1 - x^2} = \\sin\\theta\\).",
          "\\(\\tan^{-1}(\\tan\\theta) = \\theta = \\cos^{-1}x\\).",
        ],
        answer: "cos⁻¹ x",
      },
      selfCheckExample: {
        prompt: "Write \\(\\sec^{-1}\\sqrt{1 + x^2}\\), \\(x > 0\\), as an inverse tangent.",
        steps: ["Put \\(x = \\tan\\theta\\): \\(\\sqrt{1 + x^2} = \\sec\\theta\\), so the value is θ."],
        answer: "tan⁻¹ x",
      },
      practiceSet: [
        { prompt: "Find sin(sec⁻¹ 2).", answer: "√3/2" },
        { prompt: "Write cos⁻¹ x as a sin⁻¹ for 0 ≤ x ≤ 1.", answer: "sin⁻¹ √(1 − x²)" },
      ],
      pyqExampleId: "adc8c437-0a42-47d8-9950-873255f1c993",
      traps: [
        {
          title: "Dropping the condition on x",
          body: "cos⁻¹√(1 − x²) is never negative, but sin⁻¹x is for x < 0. Conversions hold on the interval the question gives; write it in the answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmit-tansum",
      name: "Adding inverse tangents",
      intuition:
        "Tangents add by the formula tan(A + B) = (tan A + tan B)/(1 − tan A tan B), so inverse tangents do too. To add sin⁻¹, cos⁻¹ and tan⁻¹ values, first turn each into a tan⁻¹ with a triangle, then combine two at a time.",
      definition:
        "- \\(\\tan^{-1}x + \\tan^{-1}y = \\tan^{-1}\\dfrac{x + y}{1 - xy}\\) when \\(xy < 1\\).\n" +
        "- When \\(x, y > 0\\) and \\(xy > 1\\), add π: \\(\\tan^{-1}x + \\tan^{-1}y = \\pi + \\tan^{-1}\\dfrac{x + y}{1 - xy}\\).\n" +
        "- \\(\\tan^{-1}x - \\tan^{-1}y = \\tan^{-1}\\dfrac{x - y}{1 + xy}\\) when \\(xy > -1\\).\n" +
        "- Four terms: pair them, combine each pair, then combine the results.\n" +
        "- Mixed functions: \\(\\sin^{-1}\\dfrac{a}{c}\\) with sides a, b, c is \\(\\tan^{-1}\\dfrac{a}{b}\\); \\(\\cos^{-1}\\dfrac{b}{c}\\) is \\(\\tan^{-1}\\dfrac{a}{b}\\) too.",
      formula: {
        label: "Sum of inverse tangents",
        latex: "\\tan^{-1}x + \\tan^{-1}y = \\tan^{-1}\\frac{x + y}{1 - xy}\\quad (xy < 1)",
      },
      authoredExample: {
        prompt: "Show that \\(\\tan^{-1}\\dfrac{1}{2} + \\tan^{-1}\\dfrac{1}{3} = \\dfrac{\\pi}{4}\\).",
        steps: [
          "\\(xy = \\dfrac{1}{6} < 1\\).",
          "\\(\\dfrac{\\frac{1}{2} + \\frac{1}{3}}{1 - \\frac{1}{6}} = \\dfrac{5/6}{5/6} = 1\\), and \\(\\tan^{-1}1 = \\dfrac{\\pi}{4}\\).",
        ],
        answer: "π/4",
      },
      selfCheckExample: {
        prompt: "Find \\(\\tan^{-1}2 + \\tan^{-1}3\\).",
        steps: ["\\(xy = 6 > 1\\) with both positive: \\(\\pi + \\tan^{-1}\\dfrac{5}{-5} = \\pi - \\dfrac{\\pi}{4}\\)."],
        answer: "3π/4",
      },
      practiceSet: [
        { prompt: "Write sin⁻¹(3/5) as an inverse tangent.", answer: "tan⁻¹(3/4)" },
        { prompt: "Find tan⁻¹(1/4) + tan⁻¹(3/5).", answer: "π/4" },
      ],
      pyqExampleId: "62830b94-9342-4b26-b48c-97cd8907b89f",
      traps: [
        {
          title: "Forgetting π when xy > 1",
          body: "tan⁻¹2 + tan⁻¹3 is more than π/2, so it cannot equal tan⁻¹(−1) = −π/4. When xy > 1 with positive x and y, add π.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmit-identities",
      name: "Complementary pairs and undoing a ratio",
      intuition:
        "sin⁻¹x and cos⁻¹x are the two acute angles of one right triangle, so they add to π/2; the same holds for tan⁻¹ with cot⁻¹ and sec⁻¹ with cosec⁻¹. And sin⁻¹(sin θ) gives θ back only when θ is already in the branch; otherwise it gives the angle in the branch with the same sine.",
      definition:
        "- \\(\\sin^{-1}x + \\cos^{-1}x = \\dfrac{\\pi}{2}\\), \\(\\tan^{-1}x + \\cot^{-1}x = \\dfrac{\\pi}{2}\\), \\(\\sec^{-1}x + \\operatorname{cosec}^{-1}x = \\dfrac{\\pi}{2}\\) (on their domains).\n" +
        "- \\(\\sin^{-1}(\\sin\\theta) = \\theta\\) only for \\(\\theta \\in \\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right]\\). Otherwise find the angle in that interval with the same sine: \\(\\sin(\\pi - \\theta) = \\sin\\theta\\), \\(\\sin(\\theta - 2\\pi) = \\sin\\theta\\).\n" +
        "- \\(\\cos^{-1}(\\cos\\theta) = \\theta\\) only for \\(\\theta \\in [0, \\pi]\\); use \\(\\cos(2\\pi - \\theta) = \\cos\\theta\\).\n" +
        "- **Equations:** use a complementary pair to turn two functions into one, then take sin or cos of both sides; check every root in the original equation.",
      formula: {
        label: "Complementary pairs",
        latex: "\\sin^{-1}x + \\cos^{-1}x = \\tan^{-1}x + \\cot^{-1}x = \\sec^{-1}x + \\operatorname{cosec}^{-1}x = \\frac{\\pi}{2}",
      },
      authoredExample: {
        prompt: "Find \\(\\sin^{-1}\\left(\\sin\\dfrac{5\\pi}{6}\\right)\\).",
        steps: [
          "\\(\\dfrac{5\\pi}{6}\\) is outside \\(\\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right]\\).",
          "\\(\\sin\\dfrac{5\\pi}{6} = \\sin\\left(\\pi - \\dfrac{5\\pi}{6}\\right) = \\sin\\dfrac{\\pi}{6}\\), and π/6 is in the branch.",
        ],
        answer: "π/6",
      },
      selfCheckExample: {
        prompt: "Solve \\(\\sin^{-1}x = \\cos^{-1}x\\).",
        steps: ["Adding \\(\\sin^{-1}x\\) to both sides: \\(2\\sin^{-1}x = \\dfrac{\\pi}{2}\\), so \\(\\sin^{-1}x = \\dfrac{\\pi}{4}\\)."],
        answer: "x = 1/√2",
      },
      practiceSet: [
        { prompt: "Find cos⁻¹(cos 7π/6).", answer: "5π/6" },
        { prompt: "Find sin(tan⁻¹ x + cot⁻¹ x).", answer: "1" },
      ],
      pyqExampleId: "912b58e0-3f5f-4643-a6f4-5c1ed7f320a0",
      traps: [
        {
          title: "sin⁻¹(sin θ) = θ every time",
          body: "It holds only inside [−π/2, π/2]. For 7π/4 or 5π/6 move the angle into the branch first, keeping the same sine.",
        },
      ],
    },
  ],
};
