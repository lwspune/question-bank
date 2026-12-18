import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_CD_IMPLICIT_NOTE: SubtopicNote = {
  subtopicName: "Derivatives of Implicit and Inverse Trigonometric Functions",
  title: "Implicit and Inverse Trigonometric Functions",
  oneLineDefinition:
    "An equation in x and y is differentiated term by term, with dy/dx attached to every y term; an inverse trigonometric function is differentiated by its formula, or after a substitution simplifies it.",
  whyItMatters:
    "14 questions: 2 in 2023, 6 in 2024, 4 in 2025 and 2 in 2026. Two implicit proofs dominate: cos y = x cos(a + y) gives dy/dx = cos²(a + y)/sin a (four times, 2024 to 2026), and x√(1 + y) + y√(1 + x) = 0 gives −1/(1 + x)² (four times, 2024 and 2025). The inverse trigonometric ones are MCQs on cos⁻¹(eˣ) and sin⁻¹(e⁻ˣ), and three that simplify first: tan⁻¹ of (3x − x³)/(1 − 3x²) and of sin x/(1 + cos x), and tan⁻¹(2x/(1 − x²)) with respect to cos⁻¹((1 − x²)/(1 + x²)).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmcd-implicit",
      name: "Implicit differentiation",
      intuition:
        "When y is tangled with x and cannot easily be made the subject, differentiate both sides as they stand, treating y as a function of x. Every time you differentiate something with y in it, the chain rule hands you a dy/dx; then collect those terms and solve. Sometimes it is easier to make x the subject and find dx/dy instead.",
      definition:
        "- Differentiate each term with respect to x; \\(\\dfrac{d}{dx}y^2 = 2y\\dfrac{dy}{dx}\\), \\(\\dfrac{d}{dx}\\cos y = -\\sin y\\dfrac{dy}{dx}\\).\n" +
        "- Collect the \\(\\dfrac{dy}{dx}\\) terms on one side and divide.\n" +
        "- **Isolate x when you can:** \\(\\cos y = x\\cos(a + y)\\) gives \\(x = \\dfrac{\\cos y}{\\cos(a + y)}\\); find \\(\\dfrac{dx}{dy}\\) and invert.\n" +
        "- **Square-root equations:** from \\(x\\sqrt{1 + y} = -y\\sqrt{1 + x}\\), squaring and factorising gives y in terms of x directly, then differentiate.\n" +
        "- A linear relation such as \\(x - y = k\\) gives \\(\\dfrac{dy}{dx} = 1\\).",
      formula: {
        label: "Two ways round",
        latex: "\\frac{dy}{dx} = \\frac{1}{dx/dy}, \\qquad \\frac{d}{dx}\\,g(y) = g'(y)\\,\\frac{dy}{dx}",
      },
      authoredExample: {
        prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(x^2 + xy + y^2 = 7\\).",
        steps: [
          "\\(2x + y + x\\dfrac{dy}{dx} + 2y\\dfrac{dy}{dx} = 0\\).",
          "\\(\\dfrac{dy}{dx}(x + 2y) = -(2x + y)\\).",
        ],
        answer: "dy/dx = −(2x + y)/(x + 2y)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(\\sin y = x\\sin(a + y)\\).",
        steps: [
          "\\(x = \\dfrac{\\sin y}{\\sin(a + y)}\\); \\(\\dfrac{dx}{dy} = \\dfrac{\\cos y\\sin(a + y) - \\sin y\\cos(a + y)}{\\sin^2(a + y)} = \\dfrac{\\sin a}{\\sin^2(a + y)}\\).",
        ],
        answer: "dy/dx = sin²(a + y)/sin a",
      },
      practiceSet: [
        { prompt: "Find dy/dx if xy = 4.", answer: "−y/x" },
        { prompt: "Find dy/dx if x + y = 5.", answer: "−1" },
      ],
      pyqExampleId: "c52ef23b-3258-4279-bb65-245a5c902a0c",
      traps: [
        {
          title: "Forgetting dy/dx on a y term",
          body: "d/dx(y²) is 2y·dy/dx, not 2y. Every y term picks up the factor dy/dx.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmcd-inversetrig",
      name: "Derivatives of inverse trigonometric functions",
      intuition:
        "Each inverse function has a standard derivative, with a chain-rule factor when the inside is not just x. But when the inside looks like a double- or triple-angle formula, substitute first: the expression collapses to a multiple of tan⁻¹x and the derivative is immediate.",
      definition:
        "- \\(\\dfrac{d}{dx}\\sin^{-1}x = \\dfrac{1}{\\sqrt{1 - x^2}}\\), \\(\\dfrac{d}{dx}\\cos^{-1}x = -\\dfrac{1}{\\sqrt{1 - x^2}}\\), \\(\\dfrac{d}{dx}\\tan^{-1}x = \\dfrac{1}{1 + x^2}\\).\n" +
        "- With a function u inside: \\(\\dfrac{d}{dx}\\sin^{-1}u = \\dfrac{u'}{\\sqrt{1 - u^2}}\\), and so on.\n" +
        "- **Simplify first:** \\(x = \\tan\\theta\\) turns \\(\\dfrac{3x - x^3}{1 - 3x^2}\\) into \\(\\tan 3\\theta\\); \\(\\dfrac{\\sin x}{1 + \\cos x} = \\tan\\dfrac{x}{2}\\).\n" +
        "- **One function with respect to another:** find both derivatives with respect to x and divide, \\(\\dfrac{du}{dv} = \\dfrac{du/dx}{dv/dx}\\).",
      formula: {
        label: "Standard derivatives",
        latex: "\\frac{d}{dx}\\sin^{-1}x = \\frac{1}{\\sqrt{1 - x^{2}}}, \\quad \\frac{d}{dx}\\cos^{-1}x = \\frac{-1}{\\sqrt{1 - x^{2}}}, \\quad \\frac{d}{dx}\\tan^{-1}x = \\frac{1}{1 + x^{2}}",
      },
      authoredExample: {
        prompt: "Differentiate \\(\\tan^{-1}\\dfrac{2x}{1 - x^2}\\), \\(|x| < 1\\).",
        steps: [
          "With \\(x = \\tan\\theta\\) the expression is \\(\\tan^{-1}(\\tan 2\\theta) = 2\\tan^{-1}x\\).",
          "Derivative: \\(\\dfrac{2}{1 + x^2}\\).",
        ],
        answer: "2/(1 + x²)",
      },
      selfCheckExample: {
        prompt: "Differentiate \\(\\sin^{-1}(2x)\\).",
        steps: ["\\(\\dfrac{2}{\\sqrt{1 - 4x^2}}\\)."],
        answer: "2/√(1 − 4x²)",
      },
      practiceSet: [
        { prompt: "Differentiate tan⁻¹(eˣ).", answer: "eˣ/(1 + e²ˣ)" },
        { prompt: "Differentiate tan⁻¹((1 − cos x)/sin x), 0 < x < π.", answer: "½ (it equals x/2)" },
      ],
      pyqExampleId: "46f00f5c-2bc0-469e-b5eb-f9bf4f09b9f7",
      traps: [
        {
          title: "Simplifying outside the stated interval",
          body: "tan⁻¹(tan 2θ) = 2θ only while 2θ stays between −π/2 and π/2. That is why the question gives an interval for x; quote it when you simplify.",
        },
      ],
    },
  ],
};
