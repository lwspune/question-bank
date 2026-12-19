import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_IN_PARTS_NOTE: SubtopicNote = {
  subtopicName: "Integration by Parts",
  title: "Integration by Parts",
  oneLineDefinition:
    "For a product of two functions, integrate one and differentiate the other: ∫u v dx = u∫v dx − ∫(u′∫v dx) dx.",
  whyItMatters:
    "7 questions: 1 in 2024, 2 in 2025 and 4 in 2026, all MCQs but one. The integrals are x eˣ (twice, once from 0 to 1), log x, log x², x sin x hidden as e^(log(x sin x)) in a 2-mark answer, cos √x, and eˣ(tan⁻¹x + 1/(1 + x²)).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmin-ilate",
      name: "The by-parts formula and the choice of u",
      intuition:
        "By parts trades the integral you have for one that is easier. That happens only if u gets simpler when differentiated, so choose u with care.",
      definition:
        "- \\(\\int u\\,v\\,dx = u\\int v\\,dx - \\int \\left(\\dfrac{du}{dx}\\int v\\,dx\\right)dx\\).\n" +
        "- Choose u, the first function, in the order **ILATE**: Inverse trigonometric, Logarithmic, Algebraic, Trigonometric, Exponential.\n" +
        "- For \\(\\log x\\) or \\(\\tan^{-1}x\\) alone, take 1 as the second function.\n" +
        "- With limits: \\(\\int_a^b u\\,v\\,dx = \\left[u\\int v\\,dx\\right]_a^b - \\int_a^b \\left(u'\\int v\\,dx\\right)dx\\).",
      formula: {
        label: "Integration by parts",
        latex: "\\int u\\,v\\,dx = u\\int v\\,dx - \\int \\left(u'\\int v\\,dx\\right)dx",
      },
      authoredExample: {
        prompt: "Find \\(\\int x\\cos 2x\\,dx\\).",
        steps: [
          "u = x (algebraic), v = \\(\\cos 2x\\), \\(\\int v\\,dx = \\dfrac{\\sin 2x}{2}\\).",
          "\\(\\dfrac{x\\sin 2x}{2} - \\int \\dfrac{\\sin 2x}{2}\\,dx = \\dfrac{x\\sin 2x}{2} + \\dfrac{\\cos 2x}{4} + C\\).",
        ],
        answer: "\\(\\dfrac{x\\sin 2x}{2} + \\dfrac{\\cos 2x}{4} + C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int x\\log x\\,dx\\).",
        steps: ["u = \\(\\log x\\) (L before A): \\(\\dfrac{x^2}{2}\\log x - \\int \\dfrac{x^2}{2}\\cdot\\dfrac{1}{x}\\,dx\\)."],
        answer: "\\(\\dfrac{x^2}{2}\\log x - \\dfrac{x^2}{4} + C\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\int \\tan^{-1}x\\,dx\\).", answer: "\\(x\\tan^{-1}x - \\dfrac{1}{2}\\log(1 + x^2) + C\\)" },
        { prompt: "Find \\(\\int_0^{\\pi/2} x\\sin x\\,dx\\).", answer: "1" },
      ],
      pyqExampleId: "fba9bb44-c852-431d-8768-140e347260fd",
      traps: [
        {
          title: "The wrong first function",
          body: "In \\(\\int x e^{2x}\\,dx\\), taking \\(e^{2x}\\) as u gives \\(\\int x^2 e^{2x}\\), which is harder. x is algebraic and comes first.",
        },
        {
          title: "The minus sign of the second term",
          body: "The formula subtracts the second integral. When that integral is \\(\\int(-\\cos x)\\,dx\\), the two minus signs make a plus.",
        },
        {
          title: "log of a power",
          body: "\\(\\log x^3 = 3\\log x\\) for \\(x > 0\\), so \\(\\int \\log x^3\\,dx = 3(x\\log x - x) + C\\). Pull the power out before integrating.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmin-twostep",
      name: "Simplify or substitute, then by parts",
      intuition:
        "Some integrands are a product only after a first step: e^(log u) turns into u, and t = √x turns cos √x into 2t cos t. Then by parts finishes the job.",
      definition:
        "- First simplify: \\(e^{\\log u} = u\\), so \\(e^{\\log(x\\cos x)} = x\\cos x\\).\n" +
        "- When \\(\\sqrt{x}\\) sits inside a function, put \\(x = t^2\\), \\(dx = 2t\\,dt\\). The integrand becomes t times a function of t.\n" +
        "- Then use by parts with t (algebraic) as u, and put \\(t = \\sqrt{x}\\) back at the end.",
      formula: {
        label: "The root substitution",
        latex: "x = t^2, \\qquad dx = 2t\\,dt",
      },
      authoredExample: {
        prompt: "Find \\(\\int e^{\\sqrt{x}}\\,dx\\).",
        steps: [
          "Put \\(x = t^2\\), \\(dx = 2t\\,dt\\): \\(\\int 2t e^t\\,dt\\).",
          "By parts: \\(2(te^t - e^t) = 2e^t(t - 1)\\).",
        ],
        answer: "\\(2e^{\\sqrt{x}}(\\sqrt{x} - 1) + C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int e^{\\log(x\\cos x)}\\,dx\\).",
        steps: ["The integrand is \\(x\\cos x\\); by parts, \\(x\\sin x - \\int \\sin x\\,dx\\)."],
        answer: "\\(x\\sin x + \\cos x + C\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\int x^3 e^{x^2}\\,dx\\).", answer: "\\(\\dfrac{1}{2}e^{x^2}(x^2 - 1) + C\\)" },
        { prompt: "Find \\(\\int e^{2\\log x}\\log x\\,dx\\).", answer: "\\(\\dfrac{x^3}{3}\\log x - \\dfrac{x^3}{9} + C\\)" },
      ],
      pyqExampleId: "c6d2feb8-56bd-46a1-b7ad-be0f3220c3ab",
      traps: [
        {
          title: "Forgetting the 2t of dx",
          body: "With \\(x = t^2\\), \\(dx = 2t\\,dt\\). Writing only dt leaves a non-product that cannot be finished.",
        },
        {
          title: "Stopping in t",
          body: "Put \\(t = \\sqrt{x}\\) back. An answer left as \\(2e^t(t - 1)\\) is incomplete.",
        },
        {
          title: "Integrating e^(log u) as an exponential",
          body: "\\(e^{\\log u}\\) is just u. Treating it as \\(e^{(\\text{something})}\\) and integrating as an exponential gives nonsense.",
        },
      ],
    },
  ],
};
