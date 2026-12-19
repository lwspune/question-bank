import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_IN_DEFSUB_NOTE: SubtopicNote = {
  subtopicName: "Definite Integrals by Substitution",
  title: "Definite Integrals by Substitution",
  oneLineDefinition:
    "Substitute t = g(x) inside a definite integral and change the limits to g(a) and g(b), so you never return to x.",
  whyItMatters:
    "13 questions: 2 in 2023, 1 in 2024, 3 in 2025 and 7 in 2026, with 7 MCQs, 4 two-mark and 2 five-mark answers. Most put t = log x, tan x, √x, x⁴ or tan⁻¹x and change the limits. The 5-mark answers were (1/x − 1/(2x²))e^(2x) from 1 to 2 (2023) and the proof that the integral of √(tan x) + √(cot x) from 0 to π/2 is π√2 (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmin-newlimits",
      name: "Substituting and changing the limits",
      intuition:
        "The limits belong to x. Once the variable is t, the limits must be the matching values of t; then the answer comes straight from the new integral.",
      definition:
        "- With \\(t = g(x)\\): \\(dt = g'(x)\\,dx\\), and the limits a, b become \\(g(a)\\), \\(g(b)\\).\n" +
        "- Work entirely in t after that; do not put x back.\n" +
        "- Common changes: \\(t = \\log x\\) takes 1, e to 0, 1; \\(t = \\tan x\\) takes 0, \\(\\dfrac{\\pi}{4}\\) to 0, 1; \\(t = \\sin x\\) takes 0, \\(\\dfrac{\\pi}{2}\\) to 0, 1; \\(t = \\tan^{-1}x\\) takes 0, 1 to 0, \\(\\dfrac{\\pi}{4}\\).\n" +
        "- Show the limit change as a line of working: it carries a mark in a written answer.",
      formula: {
        label: "Change of limits",
        latex: "\\int_a^b f(g(x))\\,g'(x)\\,dx = \\int_{g(a)}^{g(b)} f(t)\\,dt",
      },
      authoredExample: {
        prompt: "Find \\(\\int_0^{\\pi/2} \\dfrac{\\cos x}{1 + \\sin x}\\,dx\\).",
        steps: [
          "Put \\(t = 1 + \\sin x\\), \\(dt = \\cos x\\,dx\\).",
          "\\(x = 0 \\to t = 1\\); \\(x = \\dfrac{\\pi}{2} \\to t = 2\\).",
          "\\(\\int_1^2 \\dfrac{dt}{t} = \\log 2 - \\log 1\\).",
        ],
        answer: "\\(\\log 2\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int_1^e \\dfrac{1 + \\log x}{x}\\,dx\\).",
        steps: ["\\(t = \\log x\\), limits 0 to 1: \\(\\int_0^1 (1 + t)\\,dt = 1 + \\dfrac{1}{2}\\)."],
        answer: "\\(\\dfrac{3}{2}\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\int_0^1 x e^{x^2}\\,dx\\).", answer: "\\(\\dfrac{e - 1}{2}\\)" },
        { prompt: "Find \\(\\int_0^{\\pi/4} \\tan x\\sec^2 x\\,dx\\).", answer: "\\(\\dfrac{1}{2}\\)" },
      ],
      pyqExampleId: "7ee2e517-6965-4b4c-ae50-b9e9358205e4",
      traps: [
        {
          title: "Keeping the old limits",
          body: "After \\(t = \\tan^{-1}x\\), the limits 0 and 1 become 0 and \\(\\dfrac{\\pi}{4}\\). Using 0 and 1 for t gives a wrong number with no warning.",
        },
        {
          title: "Changing the limits and also going back to x",
          body: "Do one or the other. Putting x back into an answer that already uses the t limits evaluates it at the wrong points.",
        },
        {
          title: "The factor from dt",
          body: "With \\(t = x^2\\), \\(x\\,dx = \\dfrac{dt}{2}\\). The half stays in front of the new integral.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmin-defproof",
      name: "Substitutions for written proofs",
      intuition:
        "A 5-mark definite integral usually has one clever step: write the integrand in sines and cosines, spot which combination differentiates to the numerator, and let that be t.",
      definition:
        "- For \\(\\sqrt{a^2 - x^2}\\), put \\(x = a\\sin\\theta\\), \\(dx = a\\cos\\theta\\,d\\theta\\), so \\(\\sqrt{a^2 - x^2} = a\\cos\\theta\\).\n" +
        "- When the numerator is \\(\\sin x + \\cos x\\), put \\(t = \\sin x - \\cos x\\): \\(dt = (\\cos x + \\sin x)\\,dx\\) and \\(\\sin 2x = 1 - t^2\\).\n" +
        "- When the numerator is \\(\\cos x - \\sin x\\), put \\(t = \\sin x + \\cos x\\): \\(\\sin 2x = t^2 - 1\\).\n" +
        "- Write every step on its own line: the substitution, the new limits, the integral in t, the value.",
      formula: {
        label: "The sin x − cos x substitution",
        latex: "t = \\sin x - \\cos x, \\quad dt = (\\sin x + \\cos x)\\,dx, \\quad \\sin 2x = 1 - t^2",
      },
      authoredExample: {
        prompt: "Find \\(\\int_0^{\\pi/4} \\dfrac{\\sin x + \\cos x}{9 + 16\\sin 2x}\\,dx\\).",
        steps: [
          "Put \\(t = \\sin x - \\cos x\\): \\(dt = (\\sin x + \\cos x)\\,dx\\), \\(\\sin 2x = 1 - t^2\\); limits \\(-1\\) to 0.",
          "\\(9 + 16(1 - t^2) = 25 - 16t^2\\), so the integral is \\(\\dfrac{1}{16}\\int_{-1}^{0} \\dfrac{dt}{(5/4)^2 - t^2}\\).",
          "\\(\\dfrac{1}{16} \\cdot \\dfrac{1}{2(5/4)}\\left[\\log\\left|\\dfrac{5/4 + t}{5/4 - t}\\right|\\right]_{-1}^{0} = \\dfrac{1}{40}\\left(0 - \\log\\dfrac{1}{9}\\right)\\).",
        ],
        answer: "\\(\\dfrac{1}{40}\\log 9 = \\dfrac{1}{20}\\log 3\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int_0^1 \\dfrac{x^2}{\\sqrt{1 - x^2}}\\,dx\\).",
        steps: ["\\(x = \\sin\\theta\\), limits 0 to \\(\\dfrac{\\pi}{2}\\): \\(\\int_0^{\\pi/2} \\sin^2\\theta\\,d\\theta\\)."],
        answer: "\\(\\dfrac{\\pi}{4}\\)",
      },
      practiceSet: [
        {
          prompt: "Find \\(\\int_0^{\\pi/2} \\dfrac{\\cos x - \\sin x}{1 + \\sin x\\cos x}\\,dx\\).",
          answer: "0 (with \\(t = \\sin x + \\cos x\\) both limits become 1)",
        },
        { prompt: "Find \\(\\int_0^a \\dfrac{dx}{\\sqrt{a^2 - x^2}}\\) for \\(a > 0\\).", answer: "\\(\\dfrac{\\pi}{2}\\)" },
      ],
      pyqExampleId: "17fd5503-f007-4266-93e5-0010c81e23ce",
      traps: [
        {
          title: "The limits of t = sin x − cos x",
          body: "On \\(\\left[0, \\dfrac{\\pi}{4}\\right]\\), t runs from \\(0 - 1 = -1\\) to \\(\\dfrac{1}{\\sqrt{2}} - \\dfrac{1}{\\sqrt{2}} = 0\\). Work out each end; do not assume 0 to 1.",
        },
        {
          title: "Squaring the substitution",
          body: "\\(t^2 = (\\sin x - \\cos x)^2 = 1 - 2\\sin x\\cos x\\), so \\(\\sin x\\cos x = \\dfrac{1 - t^2}{2}\\). The 2 is easy to lose.",
        },
        {
          title: "dx in a trigonometric substitution",
          body: "With \\(x = a\\sin\\theta\\), \\(dx = a\\cos\\theta\\,d\\theta\\). Leaving out \\(a\\cos\\theta\\) changes the integral completely.",
        },
      ],
    },
  ],
};
