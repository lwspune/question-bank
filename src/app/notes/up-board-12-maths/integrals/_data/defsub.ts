import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_IN_DEFSUB_NOTE: SubtopicNote = {
  subtopicName: "Definite Integrals by Substitution",
  title: "Definite Integrals by Substitution",
  oneLineDefinition:
    "With a substitution in a definite integral, change the limits to the new variable as well; then there is no need to go back to x.",
  whyItMatters:
    "3 questions: sin 2x tan⁻¹(sin x) on [0, π/2] in 2024, and in 2026 sin³2x cos 2x on [0, π/4] as an MCQ and tan⁻¹x/(1 + x²) on [0, 1].",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmin-defsub",
      name: "Changing the limits",
      intuition:
        "A substitution changes the variable, so the limits, which are values of x, must change too. The answer then comes straight from the new integral.",
      definition:
        "- If \\(t = g(x)\\), the new limits are \\(g(a)\\) and \\(g(b)\\).\n" +
        "- For instance \\(t = \\sin x\\) takes \\([0, \\tfrac{\\pi}{2}]\\) to \\([0, 1]\\), and \\(t = \\tan^{-1}x\\) takes \\([0, 1]\\) to \\([0, \\tfrac{\\pi}{4}]\\).\n" +
        "- After substituting, by parts may still be needed: \\(\\int t\\tan^{-1}t\\,dt\\) is one such case.",
      formula: {
        label: "Substitution with limits",
        latex: "\\int_a^b f(g(x))\\,g'(x)\\,dx = \\int_{g(a)}^{g(b)} f(t)\\,dt",
      },
      authoredExample: {
        prompt: "Find \\(\\int_0^1 x e^{x^2}\\,dx\\).",
        steps: [
          "\\(t = x^2\\), \\(dt = 2x\\,dx\\). Limits: x = 0 gives t = 0, x = 1 gives t = 1.",
          "\\(\\dfrac{1}{2}\\int_0^1 e^t\\,dt = \\dfrac{1}{2}(e - 1)\\).",
        ],
        answer: "(e − 1)/2",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int_0^{\\pi/2} \\sin^2 x\\cos x\\,dx\\).",
        steps: ["\\(t = \\sin x\\), limits 0 to 1: \\(\\int_0^1 t^2\\,dt\\)."],
        answer: "1/3",
      },
      practiceSet: [
        { prompt: "Find ∫ tan x sec²x dx from 0 to π/4.", answer: "1/2" },
        { prompt: "Find ∫ 2x/(1 + x²) dx from 0 to 1.", answer: "log 2" },
      ],
      pyqExampleId: "9d4a2768-4acd-45e7-a6b6-524601caee8c",
      traps: [
        {
          title: "Old limits on the new variable",
          body: "With t = sin x on [0, π/2], the t-limits are 0 and 1. Using 0 and π/2 in t gives a wrong number.",
        },
        {
          title: "Mixing the two methods",
          body: "Either change the limits, or go back to x and use the old ones. Never put x back and keep the new limits.",
        },
      ],
    },
  ],
};
