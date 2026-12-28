import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_TE_CHANGE_NOTE: SubtopicNote = {
  subtopicName: "Equations with Two Functions or a Square",
  title: "Equations with Two Functions or a Square",
  oneLineDefinition:
    "Dividing, using complementary angles, and factorising a quadratic in one function.",
  whyItMatters:
    "3 questions, one from 2026 and 2 from 2024. Reach one function first, then solve as before.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemte-convert",
      name: "Changing one function into another",
      intuition:
        "Two different functions can be compared only after one is changed. Complementary angles or a division by cosine does this.",
      definition:
        "- \\(a\\sin x=b\\cos x\\): divide by \\(\\cos x\\) to get \\(\\tan x=\\dfrac ba\\).\n" +
        "- \\(\\cot\\theta=\\tan\\left(\\dfrac\\pi2-\\theta\\right)\\) and \\(\\cos\\theta=\\sin\\left(\\dfrac\\pi2-\\theta\\right)\\).\n" +
        "- \\(\\tan A=\\cot B\\) is satisfied when \\(A+B=\\dfrac\\pi2\\) (plus multiples of \\(\\pi\\)).\n" +
        "- Check the answer in the original equation.",
      formula: {
        label: "Tangent and cotangent",
        latex: "\\tan A=\\cot B\\ \\Rightarrow\\ A+B=\\dfrac\\pi2+k\\pi",
      },
      authoredExample: {
        prompt: "Solve \\(\\sin3x=\\cos2x\\) for \\(0<x<\\dfrac\\pi4\\).",
        steps: [
          "\\(\\sin3x=\\sin\\left(\\dfrac\\pi2-2x\\right)\\).",
          "\\(3x+2x=\\dfrac\\pi2\\). The other case, \\(3x=\\dfrac\\pi2+2x\\), is outside the interval.",
        ],
        answer: "\\(\\dfrac{\\pi}{10}\\)",
      },
      selfCheckExample: {
        prompt: "Solve \\(\\sqrt3\\cos x-\\sin x=0\\) for \\(0\\le x\\le2\\pi\\).",
        steps: [
          "\\(\\tan x=\\sqrt3\\).",
        ],
        answer: "\\(\\dfrac\\pi3\\) and \\(\\dfrac{4\\pi}{3}\\)",
      },
      practiceSet: [
        { prompt: "\\(\\tan x=\\cot4x\\), smallest positive \\(x\\)?", answer: "\\(\\dfrac{\\pi}{10}\\)" },
        { prompt: "\\(\\sin x+\\cos x=0\\), \\(0\\le x\\le\\pi\\)?", answer: "\\(\\dfrac{3\\pi}{4}\\)" },
        { prompt: "\\(\\sin x=\\cos20^\\circ\\), acute?", answer: "\\(70^\\circ\\)" },
        { prompt: "\\(\\cos x=\\sin x\\): value of \\(\\tan x\\)?", answer: "1" },
      ],
      pyqExampleId: "ab5c0d08-03c8-407c-9ecd-ac1ca6afde4d",
      traps: [
        {
          title: "Quadrant check",
          body: "\\(\\cos x=\\sin x\\) needs equal signs, so \\(\\dfrac{3\\pi}{4}\\) is not a solution. KEAM printed the pair \\(\\dfrac\\pi4,\\dfrac{3\\pi}{4}\\).",
        },
        {
          title: "Outside the interval",
          body: "\\(\\dfrac{5\\pi}{4}\\) solves the equation but is larger than \\(\\pi\\). The interval removes it.",
        },
        {
          title: "Substitute the option",
          body: "For \\(x=\\dfrac{\\pi}{12}\\) both sides of the tangent question become 1. Testing options is quick when the angles are familiar.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemte-quadratic",
      name: "Quadratic in sine or cosine",
      intuition:
        "If one function appears with its square, call it \\(t\\). A quadratic gives at most two values of \\(t\\), and each value gives its own angles.",
      definition:
        "- Factorise. Coefficients such as \\(2(1+\\sqrt3)\\) show the sum of the two roots.\n" +
        "- Reject \\(|t|>1\\) for sine and cosine.\n" +
        "- If both \\(\\sin^2x\\) and \\(\\cos x\\) appear, use \\(\\sin^2x=1-\\cos^2x\\).\n" +
        "- List the angles for each value and test them in the interval.",
      formula: {
        label: "Factor form",
        latex: "4t^2-2(p+q)t+pq=(2t-p)(2t-q)",
      },
      authoredExample: {
        prompt: "Solve \\(2\\cos^2x-3\\cos x+1=0\\) for \\(0\\le x<2\\pi\\).",
        steps: [
          "\\((2\\cos x-1)(\\cos x-1)=0\\).",
          "\\(\\cos x=1\\) gives 0. \\(\\cos x=\\dfrac12\\) gives \\(\\dfrac\\pi3\\) and \\(\\dfrac{5\\pi}{3}\\).",
        ],
        answer: "\\(0,\\ \\dfrac\\pi3,\\ \\dfrac{5\\pi}{3}\\)",
      },
      selfCheckExample: {
        prompt: "Solve \\(2\\sin^2x+\\sin x-1=0\\) for \\(0\\le x\\le\\pi\\).",
        steps: [
          "\\((2\\sin x-1)(\\sin x+1)=0\\). Sine is not \\(-1\\) here.",
        ],
        answer: "\\(\\dfrac\\pi6,\\ \\dfrac{5\\pi}{6}\\)",
      },
      practiceSet: [
        { prompt: "\\(\\sin^2x=1\\), \\(0\\le x\\le\\pi\\)?", answer: "\\(\\dfrac\\pi2\\)" },
        { prompt: "\\(\\cos^2x-3\\cos x+2=0\\): possible \\(\\cos x\\)?", answer: "1" },
        { prompt: "\\(4\\cos^2x=1\\), acute \\(x\\)?", answer: "\\(60^\\circ\\)" },
        { prompt: "\\(\\sin^2x-\\sin x=0\\), \\(0<x<\\pi\\)?", answer: "\\(\\dfrac\\pi2\\)" },
      ],
      pyqExampleId: "c9ba96d8-5cfb-4b7f-85d9-7df987419841",
      traps: [
        {
          title: "Ends of an open interval",
          body: "\\(150^\\circ\\) has sine \\(\\dfrac12\\), but \\(x<150^\\circ\\) excludes it. So \\(\\dfrac12\\) gives one angle and \\(\\dfrac{\\sqrt3}{2}\\) gives two.",
        },
        {
          title: "Do not lose the second angle",
          body: "\\(\\sin x=\\dfrac{\\sqrt3}{2}\\) holds at \\(60^\\circ\\) and at \\(120^\\circ\\). Below \\(180^\\circ\\) a sine value under 1 has two angles.",
        },
        {
          title: "Impossible values",
          body: "A root such as \\(\\cos x=2\\) gives no angle. Cross it out before you count the solutions.",
        },
      ],
    },
  ],
};
