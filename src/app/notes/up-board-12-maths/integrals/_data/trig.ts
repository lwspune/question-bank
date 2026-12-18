import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_IN_TRIG_NOTE: SubtopicNote = {
  subtopicName: "Integration using Trigonometric Identities",
  title: "Integration using Trigonometric Identities",
  oneLineDefinition:
    "sin²x, cos²x and products of trigonometric functions have no direct antiderivative; an identity rewrites them as terms that do.",
  whyItMatters:
    "7 questions: 1 in 2023, 3 in 2024, 1 in 2025 and 2 in 2026. ∫cos²x dx came in every year from 2023 to 2026, and ∫sin²x dx in 2024. The other two rewrite before integrating: √(1 + sin 2x) in 2024 and (sin²x − cos²x)/(sin²x cos²x) in 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmin-squares",
      name: "Squares, cubes and products of sin and cos",
      intuition:
        "A double-angle formula turns a square into a first power: cos²x = (1 + cos 2x)/2. A first-power cosine is easy to integrate.",
      definition:
        "- \\(\\cos^2 x = \\dfrac{1 + \\cos 2x}{2}\\); \\(\\sin^2 x = \\dfrac{1 - \\cos 2x}{2}\\).\n" +
        "- \\(\\int \\cos kx\\,dx = \\dfrac{\\sin kx}{k}\\); \\(\\int \\sin kx\\,dx = -\\dfrac{\\cos kx}{k}\\).\n" +
        "- Cubes: \\(\\sin^3 x = \\dfrac{3\\sin x - \\sin 3x}{4}\\); \\(\\cos^3 x = \\dfrac{3\\cos x + \\cos 3x}{4}\\).\n" +
        "- Products: \\(2\\sin A\\cos B = \\sin(A + B) + \\sin(A - B)\\).",
      formula: {
        label: "Half-angle forms",
        latex: "\\cos^2 x = \\frac{1 + \\cos 2x}{2}, \\qquad \\sin^2 x = \\frac{1 - \\cos 2x}{2}",
      },
      authoredExample: {
        prompt: "Find \\(\\int \\sin^2 3x\\,dx\\).",
        steps: [
          "\\(\\sin^2 3x = \\dfrac{1 - \\cos 6x}{2}\\).",
          "\\(\\dfrac{x}{2} - \\dfrac{\\sin 6x}{12}\\).",
        ],
        answer: "x/2 − (sin 6x)/12 + C",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int \\cos^2 2x\\,dx\\).",
        steps: ["\\(\\dfrac{1 + \\cos 4x}{2}\\) integrates to \\(\\dfrac{x}{2} + \\dfrac{\\sin 4x}{8}\\)."],
        answer: "x/2 + (sin 4x)/8 + C",
      },
      practiceSet: [
        { prompt: "Find ∫ sin 3x cos x dx.", answer: "−(cos 4x)/8 − (cos 2x)/4 + C" },
        { prompt: "Find ∫ sin³x dx.", answer: "−(3 cos x)/4 + (cos 3x)/12 + C" },
      ],
      pyqExampleId: "68ea9d2b-a43e-478a-bb91-24bc11b0c7e4",
      traps: [
        {
          title: "Dividing by the wrong number",
          body: "∫cos 2x dx = (sin 2x)/2, not 2 sin 2x. Divide by the coefficient of x.",
        },
        {
          title: "Treating cos²x like x²",
          body: "∫cos²x dx is not cos³x/3. The power rule works for powers of x, not for powers of a function of x.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmin-rewrite",
      name: "Rewriting before integrating",
      intuition:
        "Some integrands collapse under an identity: a perfect square under a root, or a fraction whose numerator splits over its denominator into sec² and cosec² terms.",
      definition:
        "- \\(1 + \\sin 2x = (\\sin x + \\cos x)^2\\) and \\(1 - \\sin 2x = (\\sin x - \\cos x)^2\\), so their square roots are moduli.\n" +
        "- \\(1 + \\cos 2x = 2\\cos^2 x\\); \\(1 - \\cos 2x = 2\\sin^2 x\\).\n" +
        "- Split a sum on top over a product below: \\(\\dfrac{A + B}{AB} = \\dfrac{1}{B} + \\dfrac{1}{A}\\). With \\(\\sin^2 x\\) and \\(\\cos^2 x\\) this gives \\(\\sec^2 x\\) and \\(\\operatorname{cosec}^2 x\\).",
      formula: {
        label: "Perfect squares",
        latex: "1 \\pm \\sin 2x = (\\sin x \\pm \\cos x)^2",
      },
      authoredExample: {
        prompt: "Find \\(\\int \\sqrt{1 - \\sin 2x}\\,dx\\), taking \\(\\sin x - \\cos x > 0\\).",
        steps: [
          "\\(\\sqrt{(\\sin x - \\cos x)^2} = \\sin x - \\cos x\\) on that range.",
          "Integrate: \\(-\\cos x - \\sin x\\).",
        ],
        answer: "−cos x − sin x + C",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int \\dfrac{dx}{\\sin^2 x\\cos^2 x}\\).",
        steps: ["Write 1 as \\(\\sin^2 x + \\cos^2 x\\): the integrand is \\(\\sec^2 x + \\operatorname{cosec}^2 x\\)."],
        answer: "tan x − cot x + C",
      },
      practiceSet: [
        { prompt: "Find ∫ (1 − cos 2x)/(1 + cos 2x) dx.", answer: "tan x − x + C" },
        { prompt: "Find ∫ √(1 + cos 2x) dx on (0, π/2).", answer: "√2 sin x + C" },
      ],
      pyqExampleId: "5b12edf4-5976-4856-b90e-f0f31275b10b",
      traps: [
        {
          title: "Dropping the modulus",
          body: "√(a²) = |a|. The sign of sin x ± cos x on the given range decides which expression to integrate.",
        },
        {
          title: "Splitting a sum below the line",
          body: "1/(A + B) is not 1/A + 1/B. Only a sum on top of a fraction splits into separate fractions.",
        },
      ],
    },
  ],
};
