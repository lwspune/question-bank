import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_IN_INVERSE_NOTE: SubtopicNote = {
  subtopicName: "Integration as the Inverse of Differentiation",
  title: "Antiderivatives from the Derivative Table",
  oneLineDefinition:
    "To integrate f(x), find a function whose derivative is f(x) and add a constant C: every standard integral is a known derivative turned round.",
  whyItMatters:
    "2 questions, both one-mark MCQs: the integral of sec x(sec x + tan x) in 2024, and in March 2026 the antiderivative of 1/(x√(x² − 1)) for x > 1, whose right option was printed as −cosec⁻¹x + c rather than sec⁻¹x + c.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kamin-table",
      name: "Reading the derivative table backwards",
      intuition:
        "Integration asks one question: which function has this derivative? Before you look anything up, open brackets and use an identity so the integrand becomes a sum of table entries. Then integrate term by term and write a single C at the end.",
      definition:
        "- If \\(\\dfrac{d}{dx}F(x) = f(x)\\), then \\(\\int f(x)\\,dx = F(x) + C\\).\n" +
        "- \\(\\int x^n\\,dx = \\dfrac{x^{n+1}}{n+1} + C\\) for \\(n \\neq -1\\); \\(\\int \\dfrac{dx}{x} = \\log|x| + C\\); \\(\\int e^x\\,dx = e^x + C\\); \\(\\int a^x\\,dx = \\dfrac{a^x}{\\log a} + C\\).\n" +
        "- \\(\\int \\sec^2 x\\,dx = \\tan x + C\\), \\(\\int \\sec x\\tan x\\,dx = \\sec x + C\\), \\(\\int \\operatorname{cosec}^2 x\\,dx = -\\cot x + C\\), \\(\\int \\operatorname{cosec} x\\cot x\\,dx = -\\operatorname{cosec} x + C\\).\n" +
        "- A product such as \\(\\sec x(\\ldots)\\) is not integrated factor by factor: multiply it out first, then each term is a table entry.\n" +
        "- Constants come outside the integral, and a sum is integrated term by term.",
      formula: {
        label: "Integral as an antiderivative",
        latex: "\\frac{d}{dx}F(x) = f(x) \\;\\Rightarrow\\; \\int f(x)\\,dx = F(x) + C",
      },
      authoredExample: {
        prompt: "Find \\(\\int \\operatorname{cosec} x(\\operatorname{cosec} x - \\cot x)\\,dx\\).",
        steps: [
          "Multiply out: \\(\\operatorname{cosec}^2 x - \\operatorname{cosec} x\\cot x\\).",
          "\\(\\int \\operatorname{cosec}^2 x\\,dx = -\\cot x\\), and \\(\\int \\operatorname{cosec} x\\cot x\\,dx = -\\operatorname{cosec} x\\).",
          "So the integral is \\(-\\cot x - (-\\operatorname{cosec} x) = \\operatorname{cosec} x - \\cot x\\), with one C.",
        ],
        answer: "\\(\\operatorname{cosec} x - \\cot x + C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int \\tan^2 x\\,dx\\).",
        steps: ["Use \\(\\tan^2 x = \\sec^2 x - 1\\), then integrate each term."],
        answer: "\\(\\tan x - x + C\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\int \\left(2^x + \\dfrac{1}{x}\\right)dx\\).", answer: "\\(\\dfrac{2^x}{\\log 2} + \\log|x| + C\\)" },
        { prompt: "Find \\(\\int \\dfrac{x^3 - 1}{x^2}\\,dx\\).", answer: "\\(\\dfrac{x^2}{2} + \\dfrac{1}{x} + C\\)" },
      ],
      pyqExampleId: "779c0b65-1356-44a2-b0d5-c24c97c045a5",
      traps: [
        {
          title: "sec x tan x gives sec x, not tan x",
          body: "\\(\\dfrac{d}{dx}\\sec x = \\sec x\\tan x\\), so \\(\\int \\sec x\\tan x\\,dx = \\sec x + C\\). It is \\(\\sec^2 x\\) that integrates to \\(\\tan x\\). A hurried student swaps the two.",
        },
        {
          title: "The minus signs of the cosec family",
          body: "\\(\\int \\operatorname{cosec}^2 x\\,dx = -\\cot x + C\\) and \\(\\int \\operatorname{cosec} x\\cot x\\,dx = -\\operatorname{cosec} x + C\\). Both carry a minus, because the derivatives of \\(\\cot x\\) and \\(\\operatorname{cosec} x\\) are negative.",
        },
        {
          title: "An option with a squared term",
          body: "An option such as \\(\\sec^2 x + \\tan x + c\\) differentiates to something with \\(\\sec^2 x\\tan x\\) in it. Differentiate each option in your head: the right one gives back the integrand exactly.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamin-arcsec",
      name: "One family, two printed forms of an inverse function",
      intuition:
        "Two antiderivatives of the same function can only differ by a constant. Because sec⁻¹x + cosec⁻¹x is the constant π/2, the answers sec⁻¹x + C and −cosec⁻¹x + C are the same family, and an MCQ may print either one.",
      definition:
        "- \\(\\dfrac{d}{dx}\\sec^{-1}x = \\dfrac{1}{x\\sqrt{x^2 - 1}}\\) for \\(x > 1\\), so \\(\\int \\dfrac{dx}{x\\sqrt{x^2 - 1}} = \\sec^{-1}x + C\\).\n" +
        "- \\(\\sec^{-1}x + \\operatorname{cosec}^{-1}x = \\dfrac{\\pi}{2}\\), so the same integral is also \\(-\\operatorname{cosec}^{-1}x + C\\): the \\(\\dfrac{\\pi}{2}\\) joins C.\n" +
        "- In the same way \\(\\sin^{-1}x + C\\) and \\(-\\cos^{-1}x + C\\) are both \\(\\int \\dfrac{dx}{\\sqrt{1 - x^2}}\\), and \\(\\tan^{-1}x + C\\) and \\(-\\cot^{-1}x + C\\) are both \\(\\int \\dfrac{dx}{1 + x^2}\\).\n" +
        "- The present NCERT table in this chapter lists the \\(\\sin^{-1}\\), \\(\\cos^{-1}\\) and \\(\\tan^{-1}\\) forms only. The 2026 paper still asked the \\(\\sec^{-1}\\) form, so learn it from its derivative.",
      formula: {
        label: "The sec inverse form",
        latex: "\\int \\frac{dx}{x\\sqrt{x^2 - 1}} = \\sec^{-1}x + C = -\\operatorname{cosec}^{-1}x + C', \\quad x > 1",
      },
      authoredExample: {
        prompt: "Show that \\(-\\cot^{-1}x\\) is an antiderivative of \\(\\dfrac{1}{1 + x^2}\\).",
        steps: [
          "\\(\\dfrac{d}{dx}\\cot^{-1}x = -\\dfrac{1}{1 + x^2}\\), so \\(\\dfrac{d}{dx}\\left(-\\cot^{-1}x\\right) = \\dfrac{1}{1 + x^2}\\).",
          "Check with the identity: \\(\\tan^{-1}x + \\cot^{-1}x = \\dfrac{\\pi}{2}\\), so \\(-\\cot^{-1}x = \\tan^{-1}x - \\dfrac{\\pi}{2}\\), which differs from \\(\\tan^{-1}x\\) by a constant.",
        ],
        answer: "\\(\\int \\dfrac{dx}{1 + x^2} = \\tan^{-1}x + C = -\\cot^{-1}x + C'\\)",
      },
      selfCheckExample: {
        prompt: "Is \\(\\cos^{-1}x + C\\) or \\(-\\cos^{-1}x + C\\) the integral of \\(\\dfrac{1}{\\sqrt{1 - x^2}}\\)?",
        steps: ["\\(\\dfrac{d}{dx}\\cos^{-1}x = -\\dfrac{1}{\\sqrt{1 - x^2}}\\), so the minus sign is needed."],
        answer: "\\(-\\cos^{-1}x + C\\), the same family as \\(\\sin^{-1}x + C\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\int \\dfrac{3}{x\\sqrt{x^2 - 1}}\\,dx\\) for \\(x > 1\\).", answer: "\\(3\\sec^{-1}x + C\\)" },
        {
          prompt: "Find \\(\\int \\left(\\dfrac{1}{\\sqrt{1 - x^2}} + \\dfrac{1}{1 + x^2}\\right)dx\\).",
          answer: "\\(\\sin^{-1}x + \\tan^{-1}x + C\\)",
        },
      ],
      pyqExampleId: "3073c577-17af-4434-8663-af8a107afc0a",
      traps: [
        {
          title: "Dropping the minus before cosec inverse",
          body: "\\(\\dfrac{d}{dx}\\operatorname{cosec}^{-1}x = -\\dfrac{1}{x\\sqrt{x^2 - 1}}\\). So \\(+\\operatorname{cosec}^{-1}x\\) is the antiderivative of the negative; only \\(-\\operatorname{cosec}^{-1}x + C\\) belongs with \\(\\sec^{-1}x + C\\).",
        },
        {
          title: "The x outside the root matters",
          body: "\\(\\int \\dfrac{dx}{\\sqrt{x^2 - 1}}\\), with no x outside the root, is the log form \\(\\log\\left|x + \\sqrt{x^2 - 1}\\right| + C\\), not \\(\\sec^{-1}x\\). Read the denominator fully.",
        },
        {
          title: "Rejecting a right answer because it looks different",
          body: "If your answer is not among the options, check whether an option differs from it by a constant, using \\(\\sin^{-1}x + \\cos^{-1}x = \\dfrac{\\pi}{2}\\) and its partners.",
        },
      ],
    },
  ],
};
