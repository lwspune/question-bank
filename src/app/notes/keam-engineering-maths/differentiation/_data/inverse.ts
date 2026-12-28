import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_DF_INVERSE_NOTE: SubtopicNote = {
  subtopicName: "Inverse Trigonometric Functions: Simplify First",
  title: "Inverse Trigonometric Functions: Simplify First",
  oneLineDefinition:
    "Using an identity or a right triangle to remove the inverse function before differentiating.",
  whyItMatters:
    "12 questions, 9 of them EASY. Almost all collapse to a straight line or a simple root, so the derivative takes one line.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemdf-tan",
      name: "Inverse tan of a tan formula",
      intuition:
        "\\(\\dfrac{a-\\tan x}{1+a\\tan x}\\) is the formula for \\(\\tan(\\alpha-x)\\). The inverse tan undoes it and leaves \\(\\alpha-x\\). The constant \\(\\alpha\\) disappears when you differentiate.",
      definition:
        "- Divide above and below by \\(\\cos x\\) to bring in \\(\\tan x\\).\n" +
        "- \\(\\tan^{-1}\\dfrac{a+\\tan x}{1-a\\tan x}=\\tan^{-1}a+x\\) gives derivative \\(+1\\).\n" +
        "- \\(\\tan^{-1}\\dfrac{a-\\tan x}{1+a\\tan x}=\\tan^{-1}a-x\\) gives derivative \\(-1\\).\n" +
        "- A jump of \\(\\pi\\) between branches does not change the derivative.",
      formula: {
        label: "Tan of a difference",
        latex: "\\tan^{-1}\\left(\\dfrac{a-\\tan x}{1+a\\tan x}\\right)=\\tan^{-1}a-x",
      },
      authoredExample: {
        prompt: "\\(y=\\tan^{-1}\\left(\\dfrac{2\\cos x+3\\sin x}{3\\cos x-2\\sin x}\\right)\\). Find \\(\\dfrac{dy}{dx}\\).",
        steps: [
          "Divide by \\(3\\cos x\\): \\(\\dfrac{\\dfrac23+\\tan x}{1-\\dfrac23\\tan x}\\).",
          "This is \\(\\tan(\\alpha+x)\\) with \\(\\tan\\alpha=\\dfrac23\\).",
        ],
        answer: "1",
      },
      selfCheckExample: {
        prompt: "\\(y=\\tan^{-1}\\dfrac{1+x}{1-x}\\) for \\(x<1\\). Find \\(\\dfrac{dy}{dx}\\).",
        steps: [
          "\\(y=\\dfrac{\\pi}{4}+\\tan^{-1}x\\).",
        ],
        answer: "\\(\\dfrac{1}{1+x^2}\\)",
      },
      practiceSet: [
        { prompt: "\\(\\tan^{-1}\\dfrac{\\sin x}{1+\\cos x}\\), \\(0<x<\\pi\\). Derivative?", answer: "\\(\\dfrac12\\)", method: "It equals \\(\\dfrac x2\\)" },
        { prompt: "\\(\\tan^{-1}\\dfrac{\\cos x}{1+\\sin x}\\), \\(x\\) acute. Derivative?", answer: "\\(-\\dfrac12\\)" },
        { prompt: "\\(\\tan^{-1}\\dfrac{\\sin x-\\cos x}{\\sin x+\\cos x}\\), \\(x\\) acute. Derivative?", answer: "1" },
        { prompt: "\\(\\tan^{-1}\\dfrac{2x}{1-x^2}\\), \\(|x|<1\\). Derivative?", answer: "\\(\\dfrac{2}{1+x^2}\\)" },
      ],
      pyqExampleId: "62f6082f-091b-4263-bdde-ed174564205a",
      traps: [
        {
          title: "Decide the sign from the shape",
          body: "All 3 KEAM questions of this kind had the answer \\(-1\\), but do not mark it without looking. A plus on top with a minus below gives \\(+1\\).",
        },
        {
          title: "The numbers do not matter",
          body: "In \\(\\dfrac{a\\cos x-b\\sin x}{b\\cos x+a\\sin x}\\), \\(a\\) and \\(b\\) only set the constant. Check that they swap places in the denominator.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemdf-identity",
      name: "Spot the identity inside",
      intuition:
        "A complicated expression in \\(\\tan x\\) or \\(\\cos2x\\) is often a single function in disguise. Find that function first. Then check that the interval keeps the inverse in its usual range.",
      definition:
        "- \\(\\dfrac{1-\\tan^2x}{1+\\tan^2x}=\\cos2x\\) and \\(\\dfrac{2\\tan x}{1+\\tan^2x}=\\sin2x\\).\n" +
        "- \\(\\sin^{-1}\\left(2x\\sqrt{1-x^2}\\right)=2\\sin^{-1}x\\) for \\(|x|\\le\\dfrac{1}{\\sqrt2}\\).\n" +
        "- \\(\\sin^{-1}(\\cos x)=\\dfrac{\\pi}{2}-x\\) for \\(0\\le x\\le\\pi\\).\n" +
        "- \\(\\sin^{-1}u+\\cos^{-1}u=\\dfrac{\\pi}{2}\\), so its derivative is 0.",
      authoredExample: {
        prompt: "\\(f(x)=\\dfrac{2\\tan x}{1+\\tan^2x}\\). Find \\(f'\\left(\\dfrac{\\pi}{6}\\right)\\).",
        steps: [
          "\\(f(x)=\\sin2x\\).",
          "\\(f'(x)=2\\cos2x\\), and \\(\\cos\\dfrac{\\pi}{3}=\\dfrac12\\).",
        ],
        answer: "1",
      },
      selfCheckExample: {
        prompt: "\\(y=\\cos^{-1}(2x^2-1)\\) for \\(0<x<1\\). Find \\(\\dfrac{dy}{dx}\\) at \\(x=\\dfrac12\\).",
        steps: [
          "Put \\(x=\\cos\\theta\\): \\(y=2\\cos^{-1}x\\).",
          "\\(\\dfrac{dy}{dx}=-\\dfrac{2}{\\sqrt{1-x^2}}\\).",
        ],
        answer: "\\(-\\dfrac{4}{\\sqrt3}\\)",
      },
      practiceSet: [
        { prompt: "Derivative of \\(\\tan^{-1}x+\\cot^{-1}x\\)?", answer: "0" },
        { prompt: "Derivative of \\(\\cos^{-1}(\\sin x)\\), \\(x\\) acute?", answer: "\\(-1\\)" },
        { prompt: "Derivative of \\(\\sqrt{\\dfrac{1-\\cos2x}{1+\\cos2x}}\\), \\(x\\) acute?", answer: "\\(\\sec^2x\\)" },
        { prompt: "Derivative of \\(\\sin^{-1}(3x-4x^3)\\) at 0?", answer: "3" },
      ],
      pyqExampleId: "32f86e51-b1d4-48f9-af58-b570c8d71463",
      traps: [
        {
          title: "A constant can look complicated",
          body: "\\(\\sin^{-1}\\dfrac1x+\\cos^{-1}\\dfrac1x\\) is \\(\\dfrac{\\pi}{2}\\) for every \\(x\\ge1\\). The four wrong options were all fractions with roots, and the correct one was 0.",
        },
        {
          title: "The interval decides the branch",
          body: "\\(\\sin^{-1}(\\cos x)\\) is \\(\\dfrac{\\pi}{2}-x\\) only for \\(0\\le x\\le\\pi\\). Outside that interval the slope can be \\(+1\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemdf-triangle",
      name: "Draw the right triangle",
      intuition:
        "An expression such as \\(\\sin(\\tan^{-1}x)\\) asks for one ratio when another is known. A right triangle turns it into an algebraic expression, which is easy to differentiate.",
      definition:
        "- \\(\\sec(\\tan^{-1}x)=\\sqrt{1+x^2}\\) and \\(\\sin(\\tan^{-1}x)=\\dfrac{x}{\\sqrt{1+x^2}}\\).\n" +
        "- \\(\\cos(\\sin^{-1}x)=\\sqrt{1-x^2}\\).\n" +
        "- With a plain inverse function use \\(\\dfrac{d}{dx}\\tan^{-1}u=\\dfrac{u'}{1+u^2}\\) and \\(\\dfrac{d}{dx}\\sin^{-1}u=\\dfrac{u'}{\\sqrt{1-u^2}}\\).",
      formula: {
        label: "Derivative of inverse tan",
        latex: "\\dfrac{d}{dx}\\tan^{-1}u=\\dfrac{1}{1+u^2}\\cdot\\dfrac{du}{dx}",
      },
      authoredExample: {
        prompt: "\\(y=\\sin(\\tan^{-1}x)\\). Find \\(\\dfrac{dy}{dx}\\) at \\(x=\\sqrt3\\).",
        steps: [
          "Opposite side \\(x\\), adjacent side 1, hypotenuse \\(\\sqrt{1+x^2}\\). So \\(y=\\dfrac{x}{\\sqrt{1+x^2}}\\).",
          "\\(\\dfrac{dy}{dx}=\\dfrac{1}{(1+x^2)^{3/2}}\\).",
          "At \\(\\sqrt3\\): \\(\\dfrac{1}{4^{3/2}}\\).",
        ],
        answer: "\\(\\dfrac18\\)",
      },
      selfCheckExample: {
        prompt: "\\(y=\\tan^{-1}(x^3+1)\\). Find \\(\\dfrac{dy}{dx}\\).",
        steps: [
          "\\(u=x^3+1\\) and \\(u'=3x^2\\).",
        ],
        answer: "\\(\\dfrac{3x^2}{1+(x^3+1)^2}\\)",
      },
      practiceSet: [
        { prompt: "\\(\\cos(\\sin^{-1}x)\\) without inverse functions?", answer: "\\(\\sqrt{1-x^2}\\)" },
        { prompt: "\\(\\tan(\\sec^{-1}x)\\) for \\(x>1\\)?", answer: "\\(\\sqrt{x^2-1}\\)" },
        { prompt: "\\(\\dfrac{d}{dx}\\sin^{-1}(2x)\\)?", answer: "\\(\\dfrac{2}{\\sqrt{1-4x^2}}\\)" },
        { prompt: "\\(\\dfrac{d}{dx}\\tan^{-1}\\sqrt x\\)?", answer: "\\(\\dfrac{1}{2\\sqrt x(1+x)}\\)" },
      ],
      pyqExampleId: "b8349e3d-9ff9-4acb-ac4b-90dccf4c47d5",
      traps: [
        {
          title: "Plus for tan, minus for sin",
          body: "\\(\\tan^{-1}\\) has \\(1+u^2\\) and no root. \\(\\sin^{-1}\\) has \\(\\sqrt{1-u^2}\\). KEAM has printed \\(1-u^2\\) under an inverse tan answer as an option.",
        },
        {
          title: "Label the triangle once",
          body: "In \\(\\tan^{-1}\\dfrac{1}{\\sqrt{x^2-1}}\\) the opposite side is 1, so the hypotenuse is \\(x\\) and the sine is \\(\\dfrac1x\\), not \\(x\\).",
        },
      ],
    },
  ],
};
