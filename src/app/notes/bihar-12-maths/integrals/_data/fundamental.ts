import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_IN_FUNDAMENTAL_NOTE: SubtopicNote = {
  subtopicName: "Definite Integrals and the Fundamental Theorem",
  title: "Definite Integrals and the Fundamental Theorem",
  oneLineDefinition:
    "A definite integral is the antiderivative's value at the upper limit minus its value at the lower limit: a number, with no constant C.",
  whyItMatters:
    "17 questions: 1 in 2023, 4 in 2024, 7 in 2025 and 5 in 2026, all MCQs except one 2-mark answer. Eleven are a power, eˣ or 1/(1 + x²) between simple limits, with 1/√x set four times (4 to 9, 1 to 9, 1 to 4 and 0 to a). The other six need a trigonometric step first: cos 2x, cos x cos 2x, cos²x and cos³x, √(a² − x²) from 0 to a, and x cos x by parts (2024, written).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmin-ftc",
      name: "Evaluating with an antiderivative",
      intuition:
        "Find any antiderivative F, put in the upper limit, put in the lower limit and subtract. The constant C cancels, so it is never written.",
      definition:
        "- \\(\\int_a^b f(x)\\,dx = \\left[F(x)\\right]_a^b = F(b) - F(a)\\), where \\(F'(x) = f(x)\\).\n" +
        "- Tidy the integrand first: collect like terms, write roots as powers.\n" +
        "- A number in front multiplies the whole value: \\(k\\int_a^b f\\,dx\\).\n" +
        "- Values worth knowing: \\(\\int_a^b \\dfrac{dx}{\\sqrt{x}} = 2(\\sqrt{b} - \\sqrt{a})\\); \\(\\tan^{-1}0 = 0\\), \\(\\tan^{-1}\\dfrac{1}{\\sqrt{3}} = \\dfrac{\\pi}{6}\\), \\(\\tan^{-1}1 = \\dfrac{\\pi}{4}\\), \\(\\tan^{-1}\\sqrt{3} = \\dfrac{\\pi}{3}\\); \\(e^0 = 1\\).",
      formula: {
        label: "The second fundamental theorem",
        latex: "\\int_a^b f(x)\\,dx = F(b) - F(a), \\qquad F'(x) = f(x)",
      },
      authoredExample: {
        prompt: "Find \\(\\int_1^4 (3\\sqrt{x} + 2)\\,dx\\).",
        steps: [
          "\\(\\int (3x^{1/2} + 2)\\,dx = 2x^{3/2} + 2x\\).",
          "\\((2 \\cdot 8 + 8) - (2 + 2) = 24 - 4\\).",
        ],
        answer: "20",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int_0^{\\log 3} e^x\\,dx\\).",
        steps: ["\\(e^{\\log 3} - e^0 = 3 - 1\\)."],
        answer: "2",
      },
      practiceSet: [
        { prompt: "Find \\(\\int_0^{\\sqrt{3}} \\dfrac{dx}{1 + x^2}\\).", answer: "\\(\\dfrac{\\pi}{3}\\)" },
        { prompt: "Find \\(\\int_{-1}^{2} (2x + 1)\\,dx\\).", answer: "6" },
      ],
      pyqExampleId: "89cb0be7-9eb0-4648-848f-935b78c586f8",
      traps: [
        {
          title: "Subtracting the wrong way round",
          body: "It is F(upper) minus F(lower). Reversing them gives the negative of the answer, and that option is often printed.",
        },
        {
          title: "A multiplier forgotten",
          body: "In \\(50\\int_0^1 x^{49}\\,dx\\) the integral is \\(\\dfrac{1}{50}\\), so the value is 1. Stopping at \\(\\dfrac{1}{50}\\) picks the trap.",
        },
        {
          title: "Taking the lower limit as zero",
          body: "\\(\\int_1^9 \\dfrac{dx}{\\sqrt{x}} = 2(3 - 1) = 4\\), not \\(2 \\cdot 3\\). Always subtract the lower value, even when it is not 0.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmin-trigdef",
      name: "Definite integrals that need a trigonometric step",
      intuition:
        "A power or product of sines and cosines must be rewritten before the limits go in. After that, the exact values at 0, π/6, π/4, π/3 and π/2 finish it.",
      definition:
        "- Reduce first: \\(\\cos^2 x = \\dfrac{1 + \\cos 2x}{2}\\), \\(\\sin^3 x = \\sin x(1 - \\cos^2 x)\\), \\(\\cos A\\cos B = \\dfrac{1}{2}[\\cos(A + B) + \\cos(A - B)]\\).\n" +
        "- \\(\\sin\\) is 0, \\(\\dfrac{1}{2}\\), \\(\\dfrac{1}{\\sqrt{2}}\\), \\(\\dfrac{\\sqrt{3}}{2}\\), 1 at 0, \\(\\dfrac{\\pi}{6}\\), \\(\\dfrac{\\pi}{4}\\), \\(\\dfrac{\\pi}{3}\\), \\(\\dfrac{\\pi}{2}\\); \\(\\cos\\) runs the other way.\n" +
        "- \\(\\int_0^a \\sqrt{a^2 - x^2}\\,dx = \\dfrac{\\pi a^2}{4}\\), the area of a quarter circle of radius a.\n" +
        "- By parts with limits: \\(\\left[u\\int v\\right]_a^b - \\int_a^b u'\\left(\\int v\\right)dx\\).",
      formula: {
        label: "Quarter circle",
        latex: "\\int_0^a \\sqrt{a^2 - x^2}\\,dx = \\frac{\\pi a^2}{4}",
      },
      authoredExample: {
        prompt: "Find \\(\\int_0^{\\pi/2} \\sin^3 x\\,dx\\).",
        steps: [
          "\\(\\sin^3 x = (1 - \\cos^2 x)\\sin x\\), so \\(\\int \\sin^3 x\\,dx = -\\cos x + \\dfrac{\\cos^3 x}{3}\\).",
          "At \\(\\dfrac{\\pi}{2}\\): 0. At 0: \\(-1 + \\dfrac{1}{3} = -\\dfrac{2}{3}\\).",
          "\\(0 - \\left(-\\dfrac{2}{3}\\right)\\).",
        ],
        answer: "\\(\\dfrac{2}{3}\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int_0^{\\pi/4} \\cos x\\cos 3x\\,dx\\).",
        steps: ["\\(\\dfrac{1}{2}\\left[\\dfrac{\\sin 4x}{4} + \\dfrac{\\sin 2x}{2}\\right]_0^{\\pi/4} = \\dfrac{1}{2}\\left(0 + \\dfrac{1}{2}\\right)\\)."],
        answer: "\\(\\dfrac{1}{4}\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\int_0^{\\pi/6} \\sin 3x\\,dx\\).", answer: "\\(\\dfrac{1}{3}\\)" },
        { prompt: "Find \\(\\int_0^3 \\sqrt{9 - x^2}\\,dx\\).", answer: "\\(\\dfrac{9\\pi}{4}\\)" },
      ],
      pyqExampleId: "737bb0f1-681a-45ca-a254-c2c667ad4c3f",
      traps: [
        {
          title: "cos³x is not cos 3x",
          body: "\\(\\cos^3 x\\) is the cube of \\(\\cos x\\); integrate it through \\((1 - \\sin^2 x)\\cos x\\). \\(\\int \\cos 3x\\,dx = \\dfrac{\\sin 3x}{3}\\) is a different integral.",
        },
        {
          title: "Limits in degrees",
          body: "The limits are radians: \\(\\dfrac{\\pi}{2}\\), never 90. The x/2 term of a power reduction needs the radian value.",
        },
        {
          title: "Dropping the x term",
          body: "\\(\\int \\sin^2 x\\,dx = \\dfrac{x}{2} - \\dfrac{\\sin 2x}{4}\\). Forgetting \\(\\dfrac{x}{2}\\) makes every such integral over \\([0, \\pi]\\) come out 0.",
        },
      ],
    },
  ],
};
