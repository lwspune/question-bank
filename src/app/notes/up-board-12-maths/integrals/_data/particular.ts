import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_IN_PARTICULAR_NOTE: SubtopicNote = {
  subtopicName: "Integrals of Some Particular Functions",
  title: "Integrals of Some Particular Functions",
  oneLineDefinition:
    "Six standard forms, 1/(x² ± a²), 1/(a² − x²) and 1/√ of each, cover every quadratic in a denominator once its square is completed.",
  whyItMatters:
    "11 questions: 2 in 2023, 3 in 2024, 2 in 2025 and 4 in 2026. Five ask for a standard form itself: 1/√(x² − a²) in 2023 and 2025, 1/(x² − a²) in 2023 and 2025, and 1/√(a² − x²) in 2024. Three complete the square: √(5 + 2x + x²) and (x + 2)/(2x² + 6x + 5) in 2024, and 1/√(2x − x²) in 2026. ∫(√tan x + √cot x) dx came three times in 2026, and once before in 2023.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmin-table",
      name: "The six standard forms",
      intuition:
        "Each form is a derivative read backwards: the log forms come from partial fractions, the inverse trigonometric ones from the derivatives of tan⁻¹ and sin⁻¹. Learn them as one set of six.",
      definition:
        "- \\(\\int \\dfrac{dx}{x^2 - a^2} = \\dfrac{1}{2a}\\log\\left|\\dfrac{x - a}{x + a}\\right|\\); \\(\\int \\dfrac{dx}{a^2 - x^2} = \\dfrac{1}{2a}\\log\\left|\\dfrac{a + x}{a - x}\\right|\\).\n" +
        "- \\(\\int \\dfrac{dx}{x^2 + a^2} = \\dfrac{1}{a}\\tan^{-1}\\dfrac{x}{a}\\).\n" +
        "- \\(\\int \\dfrac{dx}{\\sqrt{x^2 - a^2}} = \\log\\left|x + \\sqrt{x^2 - a^2}\\right|\\); \\(\\int \\dfrac{dx}{\\sqrt{x^2 + a^2}} = \\log\\left|x + \\sqrt{x^2 + a^2}\\right|\\).\n" +
        "- \\(\\int \\dfrac{dx}{\\sqrt{a^2 - x^2}} = \\sin^{-1}\\dfrac{x}{a}\\).",
      formula: {
        label: "The tan⁻¹ form",
        latex: "\\int \\frac{dx}{x^2 + a^2} = \\frac{1}{a}\\tan^{-1}\\frac{x}{a} + C",
      },
      authoredExample: {
        prompt: "Find \\(\\int \\dfrac{dx}{4x^2 + 9}\\).",
        steps: [
          "\\(\\dfrac{1}{4}\\int \\dfrac{dx}{x^2 + \\left(\\tfrac{3}{2}\\right)^2}\\).",
          "\\(\\dfrac{1}{4}\\cdot\\dfrac{2}{3}\\tan^{-1}\\dfrac{2x}{3}\\).",
        ],
        answer: "(1/6) tan⁻¹(2x/3) + C",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int \\dfrac{dx}{\\sqrt{9 - x^2}}\\).",
        steps: ["The \\(a^2 - x^2\\) root form with \\(a = 3\\)."],
        answer: "sin⁻¹(x/3) + C",
      },
      practiceSet: [
        { prompt: "Find ∫ dx/(16 − x²).", answer: "(1/8) log|(4 + x)/(4 − x)| + C" },
        { prompt: "Find ∫ dx/√(x² + 25).", answer: "log|x + √(x² + 25)| + C" },
      ],
      pyqExampleId: "00f2e915-a535-43a3-82fd-c9b0c00b89b2",
      traps: [
        {
          title: "1/(2a) or 1/a",
          body: "The log forms carry 1/(2a), the tan⁻¹ form 1/a. MCQ options often offer the other one.",
        },
        {
          title: "A coefficient on x²",
          body: "Take it out first: 1/(4x² + 9) = ¼ · 1/(x² + 9/4), so a = 3/2, not 3.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmin-complete",
      name: "Completing the square",
      intuition:
        "Any quadratic ax² + bx + c becomes a(x + p)² ± k², and with u = x + p it is one of the six forms. A linear numerator is split into a multiple of the denominator's derivative plus a constant.",
      definition:
        "- \\(x^2 + bx + c = \\left(x + \\tfrac{b}{2}\\right)^2 + c - \\tfrac{b^2}{4}\\).\n" +
        "- With \\(-x^2\\), take the minus out: \\(4x - x^2 = 4 - (x - 2)^2\\), an \\(a^2 - u^2\\) form.\n" +
        "- **Linear over quadratic:** write \\(px + q = A\\,\\dfrac{d}{dx}(\\text{quadratic}) + B\\). The A part gives a log, and the B part is a standard form after completing the square.\n" +
        "- Roots such as \\(\\sqrt{x^2 + bx + c}\\) itself (not 1 over it) are on the Integrals of Special Forms page.",
      formula: {
        label: "Splitting a linear numerator",
        latex: "px + q = A\\,\\frac{d}{dx}(ax^2 + bx + c) + B",
      },
      authoredExample: {
        prompt: "Find \\(\\int \\dfrac{2x + 5}{x^2 + 2x + 5}\\,dx\\).",
        steps: [
          "The derivative of the denominator is \\(2x + 2\\), so \\(2x + 5 = (2x + 2) + 3\\).",
          "First part: \\(\\log(x^2 + 2x + 5)\\).",
          "Second part: \\(3\\int \\dfrac{dx}{(x + 1)^2 + 4} = \\dfrac{3}{2}\\tan^{-1}\\dfrac{x + 1}{2}\\).",
        ],
        answer: "log(x² + 2x + 5) + (3/2) tan⁻¹((x + 1)/2) + C",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int \\dfrac{dx}{\\sqrt{4x - x^2}}\\).",
        steps: ["\\(4x - x^2 = 4 - (x - 2)^2\\): the sin⁻¹ form with \\(a = 2\\)."],
        answer: "sin⁻¹((x − 2)/2) + C",
      },
      practiceSet: [
        { prompt: "Find ∫ dx/(x² + 4x + 8).", answer: "½ tan⁻¹((x + 2)/2) + C" },
        { prompt: "Find ∫ (x + 1)/(x² + 2x + 3) dx.", answer: "½ log(x² + 2x + 3) + C" },
      ],
      pyqExampleId: "f9dc3bc0-fefe-4da7-9106-2fe5b08f734c",
      traps: [
        {
          title: "A leading coefficient left inside",
          body: "Take the coefficient of x² out of the whole quadratic before completing the square.",
        },
        {
          title: "Ignoring the numerator",
          body: "In linear over quadratic, the multiple of the derivative gives a log term. Dropping it leaves only half the answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmin-tancot",
      name: "√tan x + √cot x",
      intuition:
        "Over a common root √(sin x cos x), the numerator becomes sin x + cos x, the derivative of sin x − cos x. Squaring sin x − cos x brings in sin x cos x, so the whole integral becomes a standard form in one new variable.",
      definition:
        "- \\(\\sqrt{\\tan x} + \\sqrt{\\cot x} = \\dfrac{\\sin x + \\cos x}{\\sqrt{\\sin x\\cos x}}\\).\n" +
        "- Put \\(t = \\sin x - \\cos x\\): \\(dt = (\\cos x + \\sin x)\\,dx\\) and \\(t^2 = 1 - 2\\sin x\\cos x\\), so \\(\\sin x\\cos x = \\dfrac{1 - t^2}{2}\\).\n" +
        "- The integral becomes \\(\\sqrt{2}\\int \\dfrac{dt}{\\sqrt{1 - t^2}}\\), a sin⁻¹ form.\n" +
        "- For the difference \\(\\sqrt{\\tan x} - \\sqrt{\\cot x}\\), put \\(t = \\sin x + \\cos x\\) instead.",
      formula: {
        label: "The substitution t = sin x − cos x",
        latex: "\\sin x\\cos x = \\frac{1 - (\\sin x - \\cos x)^2}{2}",
      },
      authoredExample: {
        prompt: "Find \\(\\int \\dfrac{\\sin x + \\cos x}{(\\sin x - \\cos x)^2}\\,dx\\).",
        steps: [
          "\\(t = \\sin x - \\cos x\\), \\(dt = (\\cos x + \\sin x)\\,dx\\).",
          "\\(\\int \\dfrac{dt}{t^2} = -\\dfrac{1}{t}\\).",
        ],
        answer: "−1/(sin x − cos x) + C",
      },
      selfCheckExample: {
        prompt: "If \\(t = \\sin x - \\cos x\\), write \\(\\sin x\\cos x\\) in terms of t.",
        steps: ["\\(t^2 = \\sin^2 x + \\cos^2 x - 2\\sin x\\cos x = 1 - 2\\sin x\\cos x\\)."],
        answer: "(1 − t²)/2",
      },
      practiceSet: [
        { prompt: "Find ∫ (sin x + cos x)/√(sin x − cos x) dx.", answer: "2√(sin x − cos x) + C" },
        { prompt: "Find ∫ (cos x − sin x)/(sin x + cos x) dx.", answer: "log|sin x + cos x| + C" },
      ],
      pyqExampleId: "490cdc23-1b5e-4235-b899-38fa563f0937",
      traps: [
        {
          title: "The wrong t",
          body: "The numerator sin x + cos x is the derivative of sin x − cos x. Putting t = sin x + cos x gives cos x − sin x as dt, which does not match.",
        },
        {
          title: "Losing the √2",
          body: "√(sin x cos x) = √(1 − t²)/√2, so √2 moves to the top. Without it the answer is off by that factor.",
        },
      ],
    },
  ],
};
