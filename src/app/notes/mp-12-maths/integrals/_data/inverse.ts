import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_IN_INVERSE_NOTE: SubtopicNote = {
  subtopicName: "Integration as the Inverse of Differentiation",
  title: "Antiderivatives and the Standard Formulae",
  oneLineDefinition:
    "An integral of f(x) is any function whose derivative is f(x), plus a constant C: the standard formulae are the derivative table read backwards.",
  whyItMatters:
    "1 question here, a fill-in-the-blank of 2023: the integral of sin⁻¹x + cos⁻¹x. It looks hard and is one line once you know the sum is a constant. The same standard formulae are what the match-the-column questions on the next pages test, one mark a pair.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmin-antideriv",
      name: "Antiderivatives: the derivative table read backwards",
      intuition:
        "To integrate, ask which function has this derivative. Every standard formula is a derivative you already know, turned round. Before you use the table, tidy the integrand: expand a product, cancel a factor, or use an identity that makes it simpler.",
      definition:
        "- If \\(\\dfrac{d}{dx}F(x) = f(x)\\), then \\(\\int f(x)\\,dx = F(x) + C\\), where C is any constant.\n" +
        "- \\(\\int x^n\\,dx = \\dfrac{x^{n+1}}{n+1} + C\\) for \\(n \\neq -1\\); \\(\\int \\dfrac{dx}{x} = \\log|x| + C\\); \\(\\int e^x\\,dx = e^x + C\\); \\(\\int a^x\\,dx = \\dfrac{a^x}{\\log a} + C\\).\n" +
        "- \\(\\int \\cos x\\,dx = \\sin x + C\\), \\(\\int \\sin x\\,dx = -\\cos x + C\\), \\(\\int \\sec^2 x\\,dx = \\tan x + C\\), \\(\\int \\sec x\\tan x\\,dx = \\sec x + C\\).\n" +
        "- \\(\\int \\dfrac{dx}{\\sqrt{1 - x^2}} = \\sin^{-1}x + C\\), and the table also gives it as \\(-\\cos^{-1}x + C\\); \\(\\int \\dfrac{dx}{1 + x^2} = \\tan^{-1}x + C\\).\n" +
        "- Those two answers differ by a constant: \\(\\sin^{-1}x + \\cos^{-1}x\\) has derivative 0, and at \\(x = 0\\) it equals \\(0 + \\dfrac{\\pi}{2}\\). So \\(\\sin^{-1}x + \\cos^{-1}x = \\dfrac{\\pi}{2}\\) for \\(-1 \\le x \\le 1\\).\n" +
        "- A constant factor comes outside the integral, and a sum is integrated term by term.",
      formula: {
        label: "Integral as an antiderivative",
        latex: "\\frac{d}{dx}F(x) = f(x) \\;\\Rightarrow\\; \\int f(x)\\,dx = F(x) + C",
      },
      authoredExample: {
        prompt: "Find \\(\\int \\left(\\sqrt{x} + \\dfrac{1}{\\sqrt{x}}\\right)^2 dx\\) for \\(x > 0\\).",
        steps: [
          "Expand first: \\(\\left(\\sqrt{x} + \\dfrac{1}{\\sqrt{x}}\\right)^2 = x + 2 + \\dfrac{1}{x}\\).",
          "Integrate term by term: \\(\\int x\\,dx = \\dfrac{x^2}{2}\\), \\(\\int 2\\,dx = 2x\\) and \\(\\int \\dfrac{dx}{x} = \\log x\\), since \\(x > 0\\).",
          "Write one constant at the end.",
        ],
        answer: "\\(\\dfrac{x^2}{2} + 2x + \\log x + C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int \\dfrac{x^3 - 8}{x - 2}\\,dx\\).",
        steps: ["\\(x^3 - 8 = (x - 2)(x^2 + 2x + 4)\\), so the integrand is \\(x^2 + 2x + 4\\)."],
        answer: "\\(\\dfrac{x^3}{3} + x^2 + 4x + C\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\int \\sec x(\\sec x - \\tan x)\\,dx\\).", answer: "\\(\\tan x - \\sec x + C\\)" },
        {
          prompt: "Find \\(f(x)\\) if \\(f'(x) = 2e^x - 3\\) and \\(f(0) = 4\\).",
          answer: "\\(f(x) = 2e^x - 3x + 2\\)",
        },
      ],
      pyqExampleId: "7351833a-a0e1-4534-9ec5-8e08b8452a02",
      traps: [
        {
          title: "The sum of the two inverse functions",
          body: "\\(\\sin^{-1}x + \\cos^{-1}x\\) is the constant \\(\\dfrac{\\pi}{2}\\), not 1 and not x. Integrating a constant k gives \\(kx + C\\).",
        },
        {
          title: "A blank without C",
          body: "An indefinite integral is a family of functions. A blank that asks for \\(\\int f(x)\\,dx\\) wants \\(F(x) + C\\); leaving out C makes the answer incomplete.",
        },
        {
          title: "The power rule at n = −1",
          body: "\\(\\int x^{-1}\\,dx = \\log|x| + C\\). The power rule would put 0 in the denominator, so it does not apply.",
        },
        {
          title: "The sign of the sine integral",
          body: "\\(\\int \\sin x\\,dx = -\\cos x + C\\), because the derivative of \\(\\cos x\\) is \\(-\\sin x\\). The cosine integral \\(\\sin x + C\\) has no minus sign.",
        },
      ],
    },
  ],
};
