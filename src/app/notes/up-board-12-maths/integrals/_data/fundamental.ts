import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_IN_FUNDAMENTAL_NOTE: SubtopicNote = {
  subtopicName: "Definite Integrals and the Fundamental Theorem",
  title: "Definite Integrals and the Fundamental Theorem",
  oneLineDefinition:
    "If F′(x) = f(x), the integral of f from a to b is F(b) − F(a): find any antiderivative and subtract its values at the limits.",
  whyItMatters:
    "8 questions: 1 each in 2023 and 2024, 2 in 2025 and 4 in 2026. Five are tan⁻¹ MCQs: dx/(1 + x²) from 1 to √3 in 2023 and 2025 and from 1/√3 to √3 in 2024, and dx/(4 + 9x²) and dx/(4 + x²) in 2026. The others: (x + 1) from −1 to 1 and 1/x from 2 to 3 (both 2026), and √((1 + cos 4x)/2) on [0, π/2] in 2025, which needs a modulus.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmin-ftc",
      name: "Evaluating with an antiderivative",
      intuition:
        "A definite integral is a number, the net area. Any antiderivative will do, because the constant C cancels in F(b) − F(a).",
      definition:
        "- \\(\\int_a^b f(x)\\,dx = \\left[F(x)\\right]_a^b = F(b) - F(a)\\).\n" +
        "- There is no + C in a definite integral.\n" +
        "- The square root of a square is a modulus: \\(\\sqrt{\\dfrac{1 - \\cos 2\\theta}{2}} = |\\sin\\theta|\\). Split the interval where the inside changes sign.",
      formula: {
        label: "The fundamental theorem",
        latex: "\\int_a^b f(x)\\,dx = F(b) - F(a), \\qquad F'(x) = f(x)",
      },
      authoredExample: {
        prompt: "Find \\(\\int_0^{2\\pi} \\sqrt{\\dfrac{1 - \\cos 2x}{2}}\\,dx\\).",
        steps: [
          "The integrand is \\(|\\sin x|\\): \\(\\sin x\\) on \\([0, \\pi]\\), \\(-\\sin x\\) on \\([\\pi, 2\\pi]\\).",
          "\\(\\left[-\\cos x\\right]_0^{\\pi} + \\left[\\cos x\\right]_{\\pi}^{2\\pi} = 2 + 2\\).",
        ],
        answer: "4",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int_1^e \\dfrac{dx}{x}\\).",
        steps: ["\\(\\log e - \\log 1\\)."],
        answer: "1",
      },
      practiceSet: [
        { prompt: "Find ∫ (2x + 3) dx from 0 to 1.", answer: "4" },
        { prompt: "Find ∫ sec²x dx from 0 to π/4.", answer: "1" },
      ],
      pyqExampleId: "8ba8a582-0174-4a76-8cd7-08b007f753fa",
      traps: [
        {
          title: "Subtracting the wrong way",
          body: "It is F(upper) − F(lower). Reversing them flips the sign.",
        },
        {
          title: "Ignoring the modulus",
          body: "√(cos²θ) = |cos θ|. Where cos θ is negative, integrate −cos θ.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmin-arctan",
      name: "Definite integrals of 1/(a² + x²)",
      intuition:
        "These MCQs reduce to the difference of two familiar tan⁻¹ values, so the values of tan⁻¹ at 1/√3, 1 and √3 must be instant.",
      definition:
        "- \\(\\int \\dfrac{dx}{a^2 + x^2} = \\dfrac{1}{a}\\tan^{-1}\\dfrac{x}{a}\\).\n" +
        "- For \\(a^2 + b^2x^2\\), take \\(b^2\\) out first: \\(\\dfrac{1}{b^2}\\cdot\\dfrac{1}{(a/b)^2 + x^2}\\).\n" +
        "- \\(\\tan^{-1}0 = 0\\), \\(\\tan^{-1}\\dfrac{1}{\\sqrt{3}} = \\dfrac{\\pi}{6}\\), \\(\\tan^{-1}1 = \\dfrac{\\pi}{4}\\), \\(\\tan^{-1}\\sqrt{3} = \\dfrac{\\pi}{3}\\).",
      formula: {
        label: "The tan⁻¹ form with limits",
        latex: "\\int_p^q \\frac{dx}{a^2 + x^2} = \\frac{1}{a}\\left[\\tan^{-1}\\frac{q}{a} - \\tan^{-1}\\frac{p}{a}\\right]",
      },
      authoredExample: {
        prompt: "Find \\(\\int_0^{\\sqrt{3}} \\dfrac{dx}{1 + x^2}\\).",
        steps: ["\\(\\tan^{-1}\\sqrt{3} - \\tan^{-1}0\\)."],
        answer: "π/3",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int_0^2 \\dfrac{dx}{4 + x^2}\\).",
        steps: ["\\(\\dfrac{1}{2}\\left[\\tan^{-1}1 - \\tan^{-1}0\\right]\\)."],
        answer: "π/8",
      },
      practiceSet: [
        { prompt: "Find ∫ dx/(1 + x²) from −1 to 1.", answer: "π/2" },
        { prompt: "Find ∫ dx/(3 + x²) from 1 to √3.", answer: "π/(12√3)" },
      ],
      pyqExampleId: "418c027b-2183-483d-b70b-f3d16bd7b6b1",
      traps: [
        {
          title: "Missing the 1/a",
          body: "∫dx/(4 + x²) has ½ in front. Dropping it doubles the answer, and both values are usually among the options.",
        },
        {
          title: "Lower limit taken as zero",
          body: "Subtract tan⁻¹ at the lower limit even when it is not 0: from 1 to √3 the answer is π/3 − π/4.",
        },
      ],
    },
  ],
};
