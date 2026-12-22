import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_IN_TRIG_NOTE: SubtopicNote = {
  subtopicName: "Integration using Trigonometric Identities",
  title: "Trigonometric Integrals: Rewrite First, Then Integrate",
  oneLineDefinition:
    "A trigonometric integrand that matches no standard form is rewritten with an identity (a double angle, sin²x + cos²x = 1, a conjugate, or an angle expanded) until every term is a standard integral.",
  whyItMatters:
    "4 questions: 1/(1 + sin x) for 1 mark on the 2020 paper, MCQs on cos²x (2023) and 1/(sin²x cos²x) (2026), and sin x/sin(x + a) for 3 marks (2025, the OR), which is NCERT's own Example 6. The MCQs are quick once you know which identity to reach for.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmin-squares",
      name: "Squares and products of sine and cosine",
      intuition:
        "A square such as cos²x has no direct integral, but the double-angle formula turns it into a constant plus cos 2x, and both of those are easy. For a fraction over sin²x cos²x, write the 1 on top as sin²x + cos²x and split.",
      definition:
        "- \\(\\sin^2 x = \\dfrac{1 - \\cos 2x}{2}\\) and \\(\\cos^2 x = \\dfrac{1 + \\cos 2x}{2}\\).\n" +
        "- \\(\\sin^3 x = \\dfrac{3\\sin x - \\sin 3x}{4}\\) and \\(\\cos^3 x = \\dfrac{3\\cos x + \\cos 3x}{4}\\).\n" +
        "- A product becomes a sum: \\(2\\cos A\\cos B = \\cos(A + B) + \\cos(A - B)\\) and \\(2\\sin A\\cos B = \\sin(A + B) + \\sin(A - B)\\).\n" +
        "- Over \\(\\sin^2 x\\cos^2 x\\), replace a 1 in the numerator by \\(\\sin^2 x + \\cos^2 x\\) and split into \\(\\sec^2 x\\) and \\(\\operatorname{cosec}^2 x\\) terms.\n" +
        "- \\(\\int \\cos kx\\,dx = \\dfrac{\\sin kx}{k}\\) and \\(\\int \\sin kx\\,dx = -\\dfrac{\\cos kx}{k}\\): divide by the number in front of x.",
      formula: {
        label: "Double angle, for squares",
        latex: "\\sin^2 x = \\frac{1 - \\cos 2x}{2}, \\qquad \\cos^2 x = \\frac{1 + \\cos 2x}{2}",
      },
      authoredExample: {
        prompt: "Find \\(\\int \\sin^2 4x\\,dx\\).",
        steps: [
          "With the angle \\(4x\\): \\(\\sin^2 4x = \\dfrac{1 - \\cos 8x}{2}\\).",
          "\\(\\int \\dfrac{1}{2}\\,dx = \\dfrac{x}{2}\\) and \\(\\int \\dfrac{\\cos 8x}{2}\\,dx = \\dfrac{\\sin 8x}{16}\\).",
        ],
        answer: "\\(\\dfrac{x}{2} - \\dfrac{\\sin 8x}{16} + C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int \\cos 5x\\cos x\\,dx\\).",
        steps: [
          "\\(\\cos 5x\\cos x = \\dfrac{1}{2}(\\cos 6x + \\cos 4x)\\).",
          "\\(\\dfrac{1}{2}\\left(\\dfrac{\\sin 6x}{6} + \\dfrac{\\sin 4x}{4}\\right)\\).",
        ],
        answer: "\\(\\dfrac{\\sin 6x}{12} + \\dfrac{\\sin 4x}{8} + C\\)",
      },
      practiceSet: [
        {
          prompt: "Find \\(\\int \\sin^3 x\\,dx\\).",
          answer: "\\(-\\dfrac{3}{4}\\cos x + \\dfrac{1}{12}\\cos 3x + C\\)",
        },
        {
          prompt: "Find \\(\\int \\dfrac{\\cos 2x}{\\cos^2 x}\\,dx\\).",
          answer: "\\(2x - \\tan x + C\\)",
        },
      ],
      pyqExampleId: "31f82a67-6504-45dd-be0e-ca9be1189c7d",
      traps: [
        {
          title: "The power rule on a trigonometric square",
          body: "\\(\\int \\sin^2 x\\,dx\\) is not \\(\\dfrac{\\sin^3 x}{3}\\): the power rule works only for powers of x itself. Use the double angle first.",
        },
        {
          title: "Forgetting to divide by the number in front of x",
          body: "\\(\\int \\cos 8x\\,dx = \\dfrac{\\sin 8x}{8} + C\\), not \\(\\sin 8x + C\\). Differentiating \\(\\sin 8x\\) gives \\(8\\cos 8x\\).",
        },
        {
          title: "An option that is really a constant",
          body: "In an MCQ, an option such as \\(\\sin x\\operatorname{cosec} x + c\\) equals \\(1 + c\\), a constant, so its derivative is 0. Simplify each option before you pick one.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmin-conjugate",
      name: "Fractions with 1 ± sin x or 1 ± cos x",
      intuition:
        "A denominator like 1 + sin x blocks every standard form. Multiply top and bottom by its partner 1 − sin x: the bottom becomes cos²x, and the fraction splits into terms you know. For 1 ± cos x, the half-angle identities do the same job.",
      definition:
        "- Multiply by the conjugate: \\((1 + \\sin x)(1 - \\sin x) = \\cos^2 x\\) and \\((1 + \\cos x)(1 - \\cos x) = \\sin^2 x\\).\n" +
        "- Then split: \\(\\dfrac{1}{\\cos^2 x} = \\sec^2 x\\) and \\(\\dfrac{\\sin x}{\\cos^2 x} = \\sec x\\tan x\\).\n" +
        "- Half angles: \\(1 + \\cos 2x = 2\\cos^2 x\\) and \\(1 - \\cos 2x = 2\\sin^2 x\\).\n" +
        "- A fraction splits only by its numerator: \\(\\dfrac{1}{1 + \\sin x}\\) is not \\(1 + \\dfrac{1}{\\sin x}\\).",
      formula: {
        label: "Conjugate step",
        latex: "\\frac{1}{1 - \\cos x} = \\frac{1 + \\cos x}{\\sin^2 x} = \\operatorname{cosec}^2 x + \\operatorname{cosec} x\\cot x",
      },
      authoredExample: {
        prompt: "Find \\(\\int \\dfrac{dx}{1 - \\cos x}\\).",
        steps: [
          "Multiply top and bottom by \\(1 + \\cos x\\): \\(\\dfrac{1 + \\cos x}{1 - \\cos^2 x} = \\dfrac{1 + \\cos x}{\\sin^2 x}\\).",
          "Split: \\(\\operatorname{cosec}^2 x + \\operatorname{cosec} x\\cot x\\).",
          "\\(\\int \\operatorname{cosec}^2 x\\,dx = -\\cot x\\) and \\(\\int \\operatorname{cosec} x\\cot x\\,dx = -\\operatorname{cosec} x\\).",
        ],
        answer: "\\(-\\cot x - \\operatorname{cosec} x + C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int \\dfrac{dx}{1 + \\cos 2x}\\).",
        steps: [
          "\\(1 + \\cos 2x = 2\\cos^2 x\\), so the integrand is \\(\\dfrac{1}{2}\\sec^2 x\\).",
        ],
        answer: "\\(\\dfrac{1}{2}\\tan x + C\\)",
      },
      practiceSet: [
        {
          prompt: "Find \\(\\int \\dfrac{1 - \\cos 4x}{1 + \\cos 4x}\\,dx\\).",
          answer: "\\(\\dfrac{1}{2}\\tan 2x - x + C\\)",
        },
        {
          prompt: "Find \\(\\int \\sqrt{1 + \\cos 2x}\\,dx\\) for \\(0 < x < \\dfrac{\\pi}{2}\\).",
          answer: "\\(\\sqrt{2}\\sin x + C\\)",
        },
      ],
      pyqExampleId: "8c6b199f-f48a-41f2-babb-a6126097bbe6",
      traps: [
        {
          title: "Splitting by the denominator",
          body: "\\(\\dfrac{1}{1 - \\cos x}\\) cannot be written \\(1 - \\dfrac{1}{\\cos x}\\). Only a numerator splits: multiply by the conjugate first.",
        },
        {
          title: "The minus signs of the cosec integrals",
          body: "\\(\\int \\operatorname{cosec}^2 x\\,dx = -\\cot x\\) and \\(\\int \\operatorname{cosec} x\\cot x\\,dx = -\\operatorname{cosec} x\\). Both carry a minus; the sec versions do not.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmin-shiftangle",
      name: "Expanding a shifted angle",
      intuition:
        "When the top and bottom hold different angles, such as x and x + a, expand the compound angle so both are written in one angle. The a is a fixed number, so cos a and sin a come out of the integral like any constant.",
      definition:
        "- Expand with \\(\\sin(A \\pm B) = \\sin A\\cos B \\pm \\cos A\\sin B\\) and \\(\\cos(A \\pm B) = \\cos A\\cos B \\mp \\sin A\\sin B\\).\n" +
        "- If the shifted angle is in the denominator, first put \\(t\\) = that angle, so the denominator is a plain \\(\\sin t\\) or \\(\\cos t\\); then expand the numerator in \\(t\\).\n" +
        "- Divide each term by the denominator: you get a constant and a \\(\\cot\\) or \\(\\tan\\) term.\n" +
        "- \\(\\int \\cot t\\,dt = \\log|\\sin t|\\) and \\(\\int \\tan t\\,dt = -\\log|\\cos t|\\).\n" +
        "- Going back to x, a leftover constant such as \\(a\\cos a\\) joins C.",
      formula: {
        label: "Compound angle",
        latex: "\\cos(x + b) = \\cos x\\cos b - \\sin x\\sin b",
      },
      authoredExample: {
        prompt: "Find \\(\\int \\dfrac{\\cos(x + b)}{\\cos x}\\,dx\\).",
        steps: [
          "Expand the top: \\(\\dfrac{\\cos x\\cos b - \\sin x\\sin b}{\\cos x} = \\cos b - \\sin b\\tan x\\).",
          "\\(\\cos b\\) and \\(\\sin b\\) are constants: \\(\\int \\cos b\\,dx = x\\cos b\\).",
          "\\(\\int \\sin b\\tan x\\,dx = -\\sin b\\log|\\cos x|\\), and it is subtracted.",
        ],
        answer: "\\(x\\cos b + \\sin b\\log|\\cos x| + C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int \\dfrac{\\sin(x + a)}{\\cos x}\\,dx\\).",
        steps: [
          "\\(\\dfrac{\\sin x\\cos a + \\cos x\\sin a}{\\cos x} = \\cos a\\tan x + \\sin a\\).",
          "\\(\\int \\cos a\\tan x\\,dx = -\\cos a\\log|\\cos x|\\).",
        ],
        answer: "\\(x\\sin a - \\cos a\\log|\\cos x| + C\\)",
      },
      practiceSet: [
        {
          prompt: "Find \\(\\int \\dfrac{\\cos(x - a)}{\\sin x}\\,dx\\).",
          answer: "\\(x\\sin a + \\cos a\\log|\\sin x| + C\\)",
        },
        {
          prompt: "Find \\(\\int \\dfrac{\\cos 2x}{\\cos x - \\sin x}\\,dx\\).",
          answer: "\\(\\sin x - \\cos x + C\\)",
        },
      ],
      pyqExampleId: "a0164a1c-817c-4b87-a337-f304cd677b86",
      traps: [
        {
          title: "Splitting a compound angle like a sum",
          body: "\\(\\sin(t - b)\\) is not \\(\\sin t - \\sin b\\). Use \\(\\sin t\\cos b - \\cos t\\sin b\\).",
        },
        {
          title: "Treating the fixed angle as a variable",
          body: "In \\(\\int \\cos b\\,dx\\), \\(\\cos b\\) is a number, so the answer is \\(x\\cos b\\), not \\(\\sin b\\).",
        },
        {
          title: "Leaving the answer in t",
          body: "After putting \\(t\\) = the shifted angle, write the answer back in x before you stop. An answer in t is incomplete for the marks.",
        },
      ],
    },
  ],
};
