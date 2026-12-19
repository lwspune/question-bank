import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_IN_TRIG_NOTE: SubtopicNote = {
  subtopicName: "Integration using Trigonometric Identities",
  title: "Integration using Trigonometric Identities",
  oneLineDefinition:
    "Rewrite a product, a power or a square of a trigonometric function with an identity until each term is a standard integral.",
  whyItMatters:
    "19 questions: 4 in 2023, 8 in 2024, 4 in 2025 and 3 in 2026, with 13 MCQs and 6 two-mark answers. tan²x, cot²x and (1 − cos 2x)/(1 + cos 2x) were set four times between them in 2024 and 2026. The written answers include sin 4x cos 3x (2023), sin³x (2024), sec x/(sec x + tan x) (2025) and dx/(1 + cos x) (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmin-prodsum",
      name: "Products and powers of sine and cosine",
      intuition:
        "A product of two sines or cosines, or a power of one, has no direct integral. An identity turns it into a sum of single sines and cosines, each of which integrates at once.",
      definition:
        "- \\(2\\sin A\\cos B = \\sin(A + B) + \\sin(A - B)\\), \\(2\\cos A\\cos B = \\cos(A + B) + \\cos(A - B)\\), \\(2\\sin A\\sin B = \\cos(A - B) - \\cos(A + B)\\).\n" +
        "- \\(\\sin^2 x = \\dfrac{1 - \\cos 2x}{2}\\) and \\(\\cos^2 x = \\dfrac{1 + \\cos 2x}{2}\\).\n" +
        "- \\(\\sin^3 x = \\dfrac{3\\sin x - \\sin 3x}{4}\\) and \\(\\cos^3 x = \\dfrac{3\\cos x + \\cos 3x}{4}\\), from the triple-angle formulas.\n" +
        "- Cancel first where you can: \\(\\sin^3\\theta\\operatorname{cosec}^2\\theta = \\sin\\theta\\).",
      formula: {
        label: "Product to sum",
        latex: "2\\sin A\\cos B = \\sin(A + B) + \\sin(A - B)",
      },
      authoredExample: {
        prompt: "Find \\(\\int \\cos 5x\\cos 2x\\,dx\\).",
        steps: [
          "\\(\\cos 5x\\cos 2x = \\dfrac{1}{2}(\\cos 7x + \\cos 3x)\\).",
          "\\(\\dfrac{1}{2}\\left(\\dfrac{\\sin 7x}{7} + \\dfrac{\\sin 3x}{3}\\right) + C\\).",
        ],
        answer: "\\(\\dfrac{\\sin 7x}{14} + \\dfrac{\\sin 3x}{6} + C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int \\cos^3 x\\,dx\\).",
        steps: ["\\(\\cos^3 x = \\dfrac{3\\cos x + \\cos 3x}{4}\\)."],
        answer: "\\(\\dfrac{3\\sin x}{4} + \\dfrac{\\sin 3x}{12} + C\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\int 2\\sin 3x\\sin x\\,dx\\).", answer: "\\(\\dfrac{\\sin 2x}{2} - \\dfrac{\\sin 4x}{4} + C\\)" },
        { prompt: "Find \\(\\int \\cos^2 3x\\,dx\\).", answer: "\\(\\dfrac{x}{2} + \\dfrac{\\sin 6x}{12} + C\\)" },
      ],
      pyqExampleId: "fdb3bac5-a331-4c4b-85ad-7c2ae36c6da9",
      traps: [
        {
          title: "Integrating sin²x as a power",
          body: "\\(\\int \\sin^2 x\\,dx\\) is not \\(\\dfrac{\\sin^3 x}{3}\\): that would need a \\(\\cos x\\) factor. Use \\(\\dfrac{1 - \\cos 2x}{2}\\).",
        },
        {
          title: "The sign in the triple-angle formula",
          body: "\\(\\sin 3x = 3\\sin x - 4\\sin^3 x\\) but \\(\\cos 3x = 4\\cos^3 x - 3\\cos x\\). Mixing them up flips a sign in the answer.",
        },
        {
          title: "Halving the product formula twice",
          body: "\\(\\sin 5x\\cos x = \\dfrac{1}{2}(\\sin 6x + \\sin 4x)\\). The half is used once; the 1/6 and 1/4 then come from integrating.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmin-halfangle",
      name: "tan², cot² and the double-angle squares",
      intuition:
        "tan²x and cot²x have no direct integral, but sec²x and cosec²x do. Likewise 1 ± cos turns into a square through the double-angle formulas.",
      definition:
        "- \\(\\tan^2 x = \\sec^2 x - 1\\) and \\(\\cot^2 x = \\operatorname{cosec}^2 x - 1\\).\n" +
        "- \\(1 + \\cos 2x = 2\\cos^2 x\\) and \\(1 - \\cos 2x = 2\\sin^2 x\\); with half angles, \\(1 + \\cos x = 2\\cos^2\\dfrac{x}{2}\\) and \\(1 - \\cos x = 2\\sin^2\\dfrac{x}{2}\\).\n" +
        "- \\(1 \\pm \\sin 2x = (\\cos x \\pm \\sin x)^2\\). Under a square root, take the sign that keeps the root positive.\n" +
        "- Multiply above and below by \\(\\sin x\\) to clear cosec and cot.",
      formula: {
        label: "tan² and cot²",
        latex: "\\int \\tan^2 x\\,dx = \\tan x - x + C, \\qquad \\int \\cot^2 x\\,dx = -\\cot x - x + C",
      },
      authoredExample: {
        prompt: "Find \\(\\int \\dfrac{1 + \\cos 2x}{1 - \\cos 2x}\\,dx\\).",
        steps: [
          "\\(\\dfrac{2\\cos^2 x}{2\\sin^2 x} = \\cot^2 x = \\operatorname{cosec}^2 x - 1\\).",
          "\\(\\int (\\operatorname{cosec}^2 x - 1)\\,dx = -\\cot x - x + C\\).",
        ],
        answer: "\\(-\\cot x - x + C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int \\tan^2 2x\\,dx\\).",
        steps: ["\\(\\tan^2 2x = \\sec^2 2x - 1\\)."],
        answer: "\\(\\dfrac{1}{2}\\tan 2x - x + C\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\int \\sqrt{1 - \\cos 2x}\\,dx\\) for \\(0 < x < \\pi\\).", answer: "\\(-\\sqrt{2}\\cos x + C\\)" },
        { prompt: "Find \\(\\int 3\\cot^2 x\\,dx\\).", answer: "\\(-3\\cot x - 3x + C\\)" },
      ],
      pyqExampleId: "9ef167e9-738a-4fce-9a7d-7e6fea1489e7",
      traps: [
        {
          title: "tan²x is sec²x minus 1",
          body: "\\(\\tan^2 x = \\sec^2 x - 1\\), so the integral is \\(\\tan x - x\\). The option \\(\\tan x + x\\) uses the wrong sign.",
        },
        {
          title: "The half angle doubles back",
          body: "\\(\\int \\sec^2\\dfrac{x}{2}\\,dx = 2\\tan\\dfrac{x}{2} + C\\). The 2 from the half angle cancels any half placed in front.",
        },
        {
          title: "Choosing the sign of a square root",
          body: "\\(\\sqrt{2\\sin^2 x} = \\sqrt{2}\\,|\\sin x|\\). State the interval where \\(\\sin x\\) is positive before writing \\(\\sqrt{2}\\sin x\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmin-split",
      name: "Splitting a fraction and the conjugate trick",
      intuition:
        "A fraction of trigonometric functions often splits into two standard terms once the numerator is rewritten, or simplifies after multiplying by a conjugate.",
      definition:
        "- Over \\(\\sin^2 x\\cos^2 x\\), write the numerator with \\(1 = \\sin^2 x + \\cos^2 x\\) and split into \\(\\sec^2 x\\) and \\(\\operatorname{cosec}^2 x\\) terms.\n" +
        "- \\(\\cos 2x = (\\cos x - \\sin x)(\\cos x + \\sin x)\\) cancels a factor \\(\\cos x \\pm \\sin x\\) in the denominator.\n" +
        "- For \\(\\sec x \\pm \\tan x\\) in a denominator, multiply by the other sign: \\(\\sec^2 x - \\tan^2 x = 1\\). The same works with \\(\\operatorname{cosec} x \\pm \\cot x\\).",
      formula: {
        label: "Conjugate identities",
        latex: "\\sec^2 x - \\tan^2 x = 1, \\qquad \\operatorname{cosec}^2 x - \\cot^2 x = 1",
      },
      authoredExample: {
        prompt: "Find \\(\\int \\dfrac{\\cos 2x}{\\cos x - \\sin x}\\,dx\\).",
        steps: [
          "\\(\\cos 2x = (\\cos x - \\sin x)(\\cos x + \\sin x)\\), so the integrand is \\(\\cos x + \\sin x\\).",
          "\\(\\int (\\cos x + \\sin x)\\,dx = \\sin x - \\cos x + C\\).",
        ],
        answer: "\\(\\sin x - \\cos x + C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int \\dfrac{\\sin^2 x - \\cos^2 x}{\\sin^2 x\\cos^2 x}\\,dx\\).",
        steps: ["Split: \\(\\sec^2 x - \\operatorname{cosec}^2 x\\)."],
        answer: "\\(\\tan x + \\cot x + C\\)",
      },
      practiceSet: [
        {
          prompt: "Find \\(\\int \\dfrac{\\operatorname{cosec} x}{\\operatorname{cosec} x - \\cot x}\\,dx\\).",
          answer: "\\(-\\cot x - \\operatorname{cosec} x + C\\)",
        },
        { prompt: "Find \\(\\int \\dfrac{3 + 2\\sin^2 x}{\\cos^2 x}\\,dx\\).", answer: "\\(5\\tan x - 2x + C\\)" },
      ],
      pyqExampleId: "83daec3f-5dfe-4b7d-9513-ad39ff397bdc",
      traps: [
        {
          title: "Cancelling before factoring",
          body: "\\(\\dfrac{\\cos^2 x - \\sin^2 x}{\\cos x + \\sin x}\\) becomes \\(\\cos x - \\sin x\\) only after the top is written as a product.",
        },
        {
          title: "Multiplying by the same sign",
          body: "The conjugate of \\(\\sec x + \\tan x\\) is \\(\\sec x - \\tan x\\). Multiplying by \\(\\sec x + \\tan x\\) makes the denominator worse, not 1.",
        },
        {
          title: "Splitting the denominator",
          body: "\\(\\dfrac{1}{\\sin^2 x + \\cos^2 x}\\) may be simplified, but \\(\\dfrac{1}{a + b}\\) is never \\(\\dfrac{1}{a} + \\dfrac{1}{b}\\). Split only the numerator.",
        },
      ],
    },
  ],
};
