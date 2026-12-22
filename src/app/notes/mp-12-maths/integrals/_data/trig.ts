import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_IN_TRIG_NOTE: SubtopicNote = {
  subtopicName: "Integration using Trigonometric Identities",
  title: "Trigonometric Integrals and Identities",
  oneLineDefinition:
    "Know the integrals of tan, cot, sec and cosec by heart, and use an identity to turn a square, a product or a fraction of trigonometric functions into standard forms.",
  whyItMatters:
    "3 questions, one a year from 2023 to 2025. 2023 put the integrals of tan x, cot x, sec x and cosec x in a match-the-column question, with a determinant and a derivative as two more pairs (6 marks in all). 2024 asked (2 − 3 sin x)/cos²x and 2025 asked cos²x, each a 2-mark answer.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmin-fourlogs",
      name: "The integrals of tan x, cot x, sec x and cosec x",
      intuition:
        "tan x is sin x over cos x, and the top is minus the derivative of the bottom. Whenever the numerator is the derivative of the denominator, the integral is the log of the denominator. sec x and cosec x need a clever multiplier, so learn their results by heart.",
      definition:
        "- \\(\\int \\dfrac{f'(x)}{f(x)}\\,dx = \\log|f(x)| + C\\).\n" +
        "- \\(\\int \\tan x\\,dx = \\log|\\sec x| + C\\), which is the same as \\(-\\log|\\cos x| + C\\).\n" +
        "- \\(\\int \\cot x\\,dx = \\log|\\sin x| + C\\).\n" +
        "- \\(\\int \\sec x\\,dx = \\log|\\sec x + \\tan x| + C\\).\n" +
        "- \\(\\int \\operatorname{cosec} x\\,dx = \\log|\\operatorname{cosec} x - \\cot x| + C\\).\n" +
        "- With an angle ax, divide by a: \\(\\int \\tan ax\\,dx = \\dfrac{1}{a}\\log|\\sec ax| + C\\).",
      formula: {
        label: "Numerator is the derivative of the denominator",
        latex: "\\int \\frac{f'(x)}{f(x)}\\,dx = \\log|f(x)| + C",
      },
      authoredExample: {
        prompt: "Find \\(\\int (3\\tan x + 2\\cot x)\\,dx\\).",
        steps: [
          "\\(\\int \\tan x\\,dx = \\log|\\sec x|\\) and \\(\\int \\cot x\\,dx = \\log|\\sin x|\\).",
          "Keep the constants in front and write one C.",
        ],
        answer: "\\(3\\log|\\sec x| + 2\\log|\\sin x| + C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int \\cot(2x + 1)\\,dx\\).",
        steps: ["The angle \\(2x + 1\\) has derivative 2, so divide the cot result by 2."],
        answer: "\\(\\dfrac{1}{2}\\log|\\sin(2x + 1)| + C\\)",
      },
      practiceSet: [
        {
          prompt: "Find \\(\\int \\operatorname{cosec} 3x\\,dx\\).",
          answer: "\\(\\dfrac{1}{3}\\log|\\operatorname{cosec} 3x - \\cot 3x| + C\\)",
        },
        { prompt: "Find \\(\\int \\dfrac{\\sin x}{2 + \\cos x}\\,dx\\).", answer: "\\(-\\log(2 + \\cos x) + C\\)" },
      ],
      pyqExampleId: "84053580-06b6-46c4-a76a-09aba8f7b813",
      traps: [
        {
          title: "Two right answers for tan x",
          body: "\\(\\log|\\sec x|\\) and \\(-\\log|\\cos x|\\) are the same function, since \\(\\sec x = \\dfrac{1}{\\cos x}\\). A match column may print either one; both are right.",
        },
        {
          title: "The derivative printed as a decoy",
          body: "The derivative of \\(\\tan x\\) is \\(\\sec^2 x\\), but its integral is \\(\\log|\\sec x| + C\\). A match column often prints \\(\\sec^2 x\\) as a spare option to catch the student who mixes the two up.",
        },
        {
          title: "Plus for sec, minus for cosec",
          body: "\\(\\int \\sec x\\,dx = \\log|\\sec x + \\tan x| + C\\) has a plus; \\(\\int \\operatorname{cosec} x\\,dx = \\log|\\operatorname{cosec} x - \\cot x| + C\\) has a minus.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmin-rewrite",
      name: "Rewrite with an identity, then integrate",
      intuition:
        "A square such as sin²x, a product such as sin 4x cos 2x, or a fraction over cos²x has no formula of its own. One identity turns it into a sum of standard integrals, and then each term is one line.",
      definition:
        "- Squares: \\(\\cos^2 x = \\dfrac{1 + \\cos 2x}{2}\\), \\(\\sin^2 x = \\dfrac{1 - \\cos 2x}{2}\\), \\(\\tan^2 x = \\sec^2 x - 1\\).\n" +
        "- Products: \\(2\\sin A\\cos B = \\sin(A + B) + \\sin(A - B)\\), \\(2\\cos A\\cos B = \\cos(A + B) + \\cos(A - B)\\), \\(2\\sin A\\sin B = \\cos(A - B) - \\cos(A + B)\\).\n" +
        "- Cubes: \\(\\sin^3 x = \\dfrac{3\\sin x - \\sin 3x}{4}\\).\n" +
        "- A fraction over \\(\\cos^2 x\\) or \\(\\sin^2 x\\): divide each term, which gives \\(\\sec^2 x\\), \\(\\sec x\\tan x\\), \\(\\operatorname{cosec}^2 x\\) or \\(\\operatorname{cosec} x\\cot x\\).\n" +
        "- In a 2-mark answer, write the identity on its own line before you integrate.",
      formula: {
        label: "Squares become double angles",
        latex: "\\cos^2 x = \\frac{1 + \\cos 2x}{2}, \\qquad \\sin^2 x = \\frac{1 - \\cos 2x}{2}",
      },
      authoredExample: {
        prompt: "Find \\(\\int \\dfrac{3 + 4\\cos x}{\\sin^2 x}\\,dx\\).",
        steps: [
          "Divide each term by \\(\\sin^2 x\\): \\(\\dfrac{3}{\\sin^2 x} + \\dfrac{4\\cos x}{\\sin^2 x} = 3\\operatorname{cosec}^2 x + 4\\operatorname{cosec} x\\cot x\\).",
          "\\(\\int \\operatorname{cosec}^2 x\\,dx = -\\cot x\\) and \\(\\int \\operatorname{cosec} x\\cot x\\,dx = -\\operatorname{cosec} x\\).",
        ],
        answer: "\\(-3\\cot x - 4\\operatorname{cosec} x + C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\int 2\\sin 4x\\cos 2x\\,dx\\).",
        steps: ["\\(2\\sin 4x\\cos 2x = \\sin 6x + \\sin 2x\\)."],
        answer: "\\(-\\dfrac{\\cos 6x}{6} - \\dfrac{\\cos 2x}{2} + C\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\int (\\sec x + \\tan x)^2\\,dx\\).", answer: "\\(2\\tan x + 2\\sec x - x + C\\)" },
        {
          prompt: "Find \\(\\int \\dfrac{\\cos 2x}{\\sin^2 x\\cos^2 x}\\,dx\\).",
          answer: "\\(-\\cot x - \\tan x + C\\)",
        },
      ],
      pyqExampleId: "1e92485a-59bb-48e3-a715-cb428d541788",
      traps: [
        {
          title: "Integrating a square as a power",
          body: "\\(\\int \\sin^2 x\\,dx\\) is not \\(\\dfrac{\\sin^3 x}{3}\\): the derivative of that carries an extra \\(\\cos x\\). Change the square to a double angle first.",
        },
        {
          title: "Losing the half in front",
          body: "\\(\\int \\sin^2 5x\\,dx = \\dfrac{1}{2}\\int (1 - \\cos 10x)\\,dx = \\dfrac{x}{2} - \\dfrac{\\sin 10x}{20} + C\\). Dropping the \\(\\dfrac{1}{2}\\) of the identity doubles both terms.",
        },
        {
          title: "sin x over cos²x is sec x tan x",
          body: "\\(\\dfrac{\\sin x}{\\cos^2 x} = \\sec x\\tan x\\), whose integral is \\(\\sec x\\). Only \\(\\sec^2 x\\) integrates to \\(\\tan x\\).",
        },
      ],
    },
  ],
};
