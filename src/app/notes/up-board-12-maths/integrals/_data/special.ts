import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_IN_SPECIAL_NOTE: SubtopicNote = {
  subtopicName: "Integrals of Special Forms",
  title: "Integrals of Special Forms",
  oneLineDefinition:
    "√(x² + a²), √(x² − a²) and √(a² − x²) each integrate to x/2 times the root plus a²/2 times a log or sin⁻¹ term; the root of any quadratic reaches one of them by completing the square.",
  whyItMatters:
    "5 questions, 3 in 2023 and 2 in 2025. Four are square roots: √(x² − a²) itself, √(x² + 2x + 5) and √(x² − 8x + 7) in 2023, and √(3 − 2x − x²) in 2025. The fifth, eˣ(2 + sin 2x)/(1 + cos 2x) in 2025, is the eˣ[f(x) + f′(x)] form after simplifying the fraction.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmin-sqrt",
      name: "Integrals of √(x² ± a²) and √(a² − x²)",
      intuition:
        "All three come from integrating the root itself by parts. Learn them as a pattern: half of x times the root, plus half of a² times the matching basic form.",
      definition:
        "- \\(\\int \\sqrt{x^2 + a^2}\\,dx = \\dfrac{x}{2}\\sqrt{x^2 + a^2} + \\dfrac{a^2}{2}\\log\\left|x + \\sqrt{x^2 + a^2}\\right|\\).\n" +
        "- \\(\\int \\sqrt{x^2 - a^2}\\,dx = \\dfrac{x}{2}\\sqrt{x^2 - a^2} - \\dfrac{a^2}{2}\\log\\left|x + \\sqrt{x^2 - a^2}\\right|\\).\n" +
        "- \\(\\int \\sqrt{a^2 - x^2}\\,dx = \\dfrac{x}{2}\\sqrt{a^2 - x^2} + \\dfrac{a^2}{2}\\sin^{-1}\\dfrac{x}{a}\\).\n" +
        "- For a quadratic under the root, complete the square and use \\(u = x + p\\) in place of x.",
      formula: {
        label: "The root of a² − x²",
        latex: "\\int \\sqrt{a^2 - x^2}\\,dx = \\frac{x}{2}\\sqrt{a^2 - x^2} + \\frac{a^2}{2}\\sin^{-1}\\frac{x}{a} + C",
      },
      authoredExample: {
        prompt: "Find \\(\\int \\sqrt{x^2 + 4x + 13}\\,dx\\).",
        steps: [
          "\\(x^2 + 4x + 13 = (x + 2)^2 + 3^2\\). Use u = x + 2, a = 3.",
          "\\(\\dfrac{x + 2}{2}\\sqrt{x^2 + 4x + 13} + \\dfrac{9}{2}\\log\\left|x + 2 + \\sqrt{x^2 + 4x + 13}\\right|\\).",
        ],
        answer: "((x + 2)/2)√(x² + 4x + 13) + (9/2) log|x + 2 + √(x² + 4x + 13)| + C",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int \\sqrt{16 - x^2}\\,dx\\).",
        steps: ["The \\(a^2 - x^2\\) form with \\(a = 4\\)."],
        answer: "(x/2)√(16 − x²) + 8 sin⁻¹(x/4) + C",
      },
      practiceSet: [
        { prompt: "Find ∫ √(4x − x²) dx.", answer: "((x − 2)/2)√(4x − x²) + 2 sin⁻¹((x − 2)/2) + C" },
        { prompt: "Find ∫ √(x² + 1) dx.", answer: "(x/2)√(x² + 1) + ½ log|x + √(x² + 1)| + C" },
      ],
      pyqExampleId: "87b74d7e-516b-49a1-a313-c7c8ae0a0a24",
      traps: [
        {
          title: "The sign of the log term",
          body: "It is + for √(x² + a²) and − for √(x² − a²). The 1/√ forms have no such difference, which is why the sign gets copied wrong.",
        },
        {
          title: "x left in after completing the square",
          body: "Once u = x + p, the formula's x is u: write (x + p)/2 in front of the root, not x/2.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmin-extrig",
      name: "eˣ with a trigonometric fraction",
      intuition:
        "A fraction of sines and cosines does not look like f + f′ until it is simplified. Double-angle identities split it term by term, and the pair appears.",
      definition:
        "- \\(1 + \\cos 2x = 2\\cos^2 x\\), \\(1 - \\cos 2x = 2\\sin^2 x\\), \\(\\sin 2x = 2\\sin x\\cos x\\).\n" +
        "- Divide each term of the numerator by the denominator and simplify each one.\n" +
        "- Look for a pair f, f′ among the pieces: \\(-\\cot x\\) with \\(\\operatorname{cosec}^2 x\\), \\(\\sec x\\) with \\(\\sec x\\tan x\\), \\(\\sin x\\) with \\(\\cos x\\).\n" +
        "- Then \\(\\int e^x[f + f']\\,dx = e^x f + C\\), as on the Integration by Parts page.",
      formula: {
        label: "Double-angle forms",
        latex: "1 + \\cos 2x = 2\\cos^2 x, \\qquad \\sin 2x = 2\\sin x\\cos x",
      },
      authoredExample: {
        prompt: "Find \\(\\int e^x\\,\\dfrac{1 - \\sin x\\cos x}{\\sin^2 x}\\,dx\\).",
        steps: [
          "Split: \\(\\dfrac{1}{\\sin^2 x} - \\dfrac{\\cos x}{\\sin x} = \\operatorname{cosec}^2 x - \\cot x\\).",
          "With \\(f = -\\cot x\\), \\(f' = \\operatorname{cosec}^2 x\\): the bracket is \\(f + f'\\).",
        ],
        answer: "−eˣ cot x + C",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int e^x\\sec x(1 + \\tan x)\\,dx\\).",
        steps: ["\\(\\sec x + \\sec x\\tan x\\): f = sec x."],
        answer: "eˣ sec x + C",
      },
      practiceSet: [
        { prompt: "Find ∫ eˣ(cos x − sin x) dx.", answer: "eˣ cos x + C" },
        { prompt: "Find ∫ eˣ(tan x − log cos x) dx.", answer: "eˣ log sec x + C" },
      ],
      pyqExampleId: "1ea97c98-2141-4494-bb00-320a5b4273e0",
      traps: [
        {
          title: "Not simplifying first",
          body: "Split the fraction term by term before looking for f. In the original form the pair is invisible.",
        },
        {
          title: "Pairing by sight alone",
          body: "Check by differentiating: if f′ is not exactly the other term, the shortcut does not apply.",
        },
      ],
    },
  ],
};
