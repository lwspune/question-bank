import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_CD_SECOND_NOTE: SubtopicNote = {
  subtopicName: "Second Order Derivatives",
  title: "Second Order Derivatives",
  oneLineDefinition:
    "The second derivative is the derivative of the first derivative: differentiate twice and keep every factor.",
  whyItMatters:
    "3 questions, all MCQs, one each in 2023, 2024 and 2026: the second derivatives of e^(5x), x²⁰ and sin 2x. Each wrong option is a first derivative or misses a factor, so differentiate twice and keep every factor.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmcd-second",
      name: "Differentiating twice",
      intuition:
        "Find dy/dx, then differentiate that expression again. Each step of an ax function multiplies by a, so two steps multiply by a².",
      definition:
        "- \\(\\dfrac{d^2y}{dx^2} = \\dfrac{d}{dx}\\left(\\dfrac{dy}{dx}\\right)\\).\n" +
        "- \\(e^{ax} \\to a^2e^{ax}\\); \\(\\sin ax \\to -a^2\\sin ax\\); \\(\\cos ax \\to -a^2\\cos ax\\); \\(x^n \\to n(n - 1)x^{n-2}\\).\n" +
        "- A written answer often asks you to show a relation, such as \\(y'' + 9y = 0\\) for \\(y = A\\cos 3x + B\\sin 3x\\): find \\(y''\\) and substitute.",
      formula: {
        label: "Second derivative",
        latex: "\\frac{d^2y}{dx^2} = \\frac{d}{dx}\\left(\\frac{dy}{dx}\\right)",
      },
      authoredExample: {
        prompt: "Find \\(\\dfrac{d^2y}{dx^2}\\) if \\(y = x^3\\log x\\).",
        steps: [
          "\\(\\dfrac{dy}{dx} = 3x^2\\log x + x^3\\cdot\\dfrac{1}{x} = 3x^2\\log x + x^2\\).",
          "\\(\\dfrac{d^2y}{dx^2} = 6x\\log x + 3x^2\\cdot\\dfrac{1}{x} + 2x = 6x\\log x + 5x\\).",
        ],
        answer: "\\(6x\\log x + 5x\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\dfrac{d^2}{dx^2}e^{-2x}\\).",
        steps: ["First derivative \\(-2e^{-2x}\\), second \\(4e^{-2x}\\)."],
        answer: "\\(4e^{-2x}\\)",
      },
      practiceSet: [
        { prompt: "If \\(y = Ae^{3x} + Be^{-3x}\\), express \\(\\dfrac{d^2y}{dx^2}\\) in terms of y.", answer: "\\(9y\\)" },
        { prompt: "Find \\(\\dfrac{d^2}{dx^2}\\tan x\\).", answer: "\\(2\\sec^2 x\\tan x\\)" },
      ],
      pyqExampleId: "1eecfd38-f3fd-4d2a-abee-24a3c1f73bb5",
      traps: [
        {
          title: "Stopping at the first derivative",
          body: "For \\(e^{4x}\\), \\(4e^{4x}\\) is only the first derivative; the second is \\(16e^{4x}\\). The first derivative is always one of the options.",
        },
        {
          title: "The sign after two steps",
          body: "\\(\\cos 3x \\to -3\\sin 3x \\to -9\\cos 3x\\). Two steps of a sine or cosine bring back the same function with a minus sign.",
        },
        {
          title: "n(n − 1), not n²",
          body: "\\(\\dfrac{d^2}{dx^2}x^{12} = 12 \\times 11\\,x^{10} = 132x^{10}\\). The second factor is \\(n - 1\\).",
        },
      ],
    },
  ],
};
