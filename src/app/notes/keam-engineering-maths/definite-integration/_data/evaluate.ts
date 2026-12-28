import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_DI_EVALUATE_NOTE: SubtopicNote = {
  subtopicName: "Evaluating a Definite Integral",
  title: "Evaluating a Definite Integral",
  oneLineDefinition:
    "Finding an antiderivative, changing the limits with the variable, and differentiating an integral.",
  whyItMatters:
    "19 questions, 10 of them EASY. Rewrite the function first, because most of the work is there.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemdi-direct",
      name: "Antiderivative and limits",
      intuition:
        "The value depends only on the antiderivative at the two ends. So all the skill is in changing the function to a form whose antiderivative you know.",
      definition:
        "- \\(\\displaystyle\\int_a^bf(x)\\,dx=F(b)-F(a)\\).\n" +
        "- Partial fractions: \\(\\dfrac{1}{x(x+1)}=\\dfrac1x-\\dfrac{1}{x+1}\\).\n" +
        "- \\(\\dfrac{1}{1+\\sin x}=\\dfrac{1-\\sin x}{\\cos^2x}=\\sec^2x-\\sec x\\tan x\\).\n" +
        "- \\(1+\\sin2x=(\\sin x+\\cos x)^2\\).\n" +
        "- Distance \\(\\displaystyle =\\int v\\,dt\\) when \\(v\\) keeps its sign.",
      visualizationSlug: "defint-area-region",
      formula: {
        label: "Newton and Leibniz",
        latex: "\\int_a^bf(x)\\,dx=F(b)-F(a)",
      },
      authoredExample: {
        prompt: "Find \\(\\displaystyle\\int_1^4\\dfrac{dx}{x(x+2)}\\).",
        steps: [
          "\\(\\dfrac{1}{x(x+2)}=\\dfrac12\\left(\\dfrac1x-\\dfrac{1}{x+2}\\right)\\).",
          "\\(\\dfrac12\\left[\\log\\dfrac{x}{x+2}\\right]_1^4=\\dfrac12\\left(\\log\\dfrac23-\\log\\dfrac13\\right)\\).",
        ],
        answer: "\\(\\dfrac12\\log2\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\displaystyle\\int_0^2\\dfrac{x}{(x+1)^2}\\,dx\\).",
        steps: [
          "\\(\\dfrac{x}{(x+1)^2}=\\dfrac{1}{x+1}-\\dfrac{1}{(x+1)^2}\\).",
          "\\(\\left[\\log(x+1)+\\dfrac{1}{x+1}\\right]_0^2=\\log3+\\dfrac13-1\\).",
        ],
        answer: "\\(\\log3-\\dfrac23\\)",
      },
      practiceSet: [
        { prompt: "\\(\\displaystyle\\int_0^1(6x^2+4x)\\,dx\\)?", answer: "4" },
        { prompt: "\\(\\displaystyle\\int_0^{\\pi/4}\\sec^2x\\,dx\\)?", answer: "1" },
        { prompt: "\\(\\displaystyle\\int_1^e\\dfrac{dx}{x}\\)?", answer: "1" },
        { prompt: "\\(v=6t+4\\). Distance from \\(t=0\\) to \\(t=3\\)?", answer: "39" },
      ],
      pyqExampleId: "0f956163-c371-487d-be06-eb60a3f6f94d",
      traps: [
        {
          title: "Lower limit is subtracted",
          body: "\\(F(a)\\) is often negative, so subtracting it adds. For \\(\\tan x-\\sec x\\) the value at 0 is \\(-1\\), and the integral is \\(0-(-1)=1\\).",
        },
        {
          title: "The root is not negative",
          body: "\\(\\sqrt{(\\sin x+\\cos x)^2}=|\\sin x+\\cos x|\\). Check the sign on the interval before you drop the modulus.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemdi-substitute",
      name: "Substitution with new limits",
      intuition:
        "If one part of the function is the derivative of another part, name that other part \\(t\\). Change the limits at the same time, and you never return to \\(x\\).",
      definition:
        "- Choose \\(t\\) so that \\(dt\\) is already present, up to a number.\n" +
        "- New limits: put \\(x=a\\) and \\(x=b\\) into \\(t\\).\n" +
        "- \\(\\tan^nx+\\tan^{n+2}x=\\tan^nx\\sec^2x\\).\n" +
        "- \\(\\sin2x=2\\sin x\\cos x\\) gives the \\(\\cos x\\,dx\\) for \\(t=\\sin x\\).",
      formula: {
        label: "Change of variable",
        latex: "\\int_a^bf(g(x))\\,g'(x)\\,dx=\\int_{g(a)}^{g(b)}f(t)\\,dt",
      },
      authoredExample: {
        prompt: "Find \\(\\displaystyle\\int_0^{\\pi/2}\\dfrac{\\cos x}{(2+\\sin x)^2}\\,dx\\).",
        steps: [
          "\\(t=2+\\sin x\\), \\(dt=\\cos x\\,dx\\), limits 2 to 3.",
          "\\(\\left[-\\dfrac1t\\right]_2^3=\\dfrac12-\\dfrac13\\).",
        ],
        answer: "\\(\\dfrac16\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\displaystyle\\int_0^1\\dfrac{x^3}{1+x^8}\\,dx\\).",
        steps: [
          "\\(t=x^4\\), \\(dt=4x^3\\,dx\\), limits 0 to 1.",
          "\\(\\dfrac14\\left[\\tan^{-1}t\\right]_0^1\\).",
        ],
        answer: "\\(\\dfrac{\\pi}{16}\\)",
      },
      practiceSet: [
        { prompt: "\\(\\displaystyle\\int_0^{\\pi/4}\\tan^4x\\sec^2x\\,dx\\)?", answer: "\\(\\dfrac15\\)" },
        { prompt: "\\(\\displaystyle\\int_1^e\\dfrac{(\\log x)^2}{x}\\,dx\\)?", answer: "\\(\\dfrac13\\)" },
        { prompt: "\\(t=\\sin x\\): limits for \\(x\\) from 0 to \\(\\dfrac{\\pi}{6}\\)?", answer: "0 to \\(\\dfrac12\\)" },
        { prompt: "\\(\\displaystyle\\int_0^12xe^{x^2}\\,dx\\)?", answer: "\\(e-1\\)" },
      ],
      pyqExampleId: "03c82c21-2cd5-46ab-a99b-bc830a35e3b2",
      traps: [
        {
          title: "Old limits with the new variable",
          body: "After \\(t=\\tan x\\), the upper limit \\(\\dfrac{\\pi}{4}\\) becomes 1. Keeping \\(\\dfrac{\\pi}{4}\\) gives a wrong number that looks reasonable.",
        },
        {
          title: "Do not lose the constant",
          body: "In \\(\\dfrac{x^{15}}{1+x^{32}}\\,dx\\) with \\(t=x^{16}\\), \\(dt=16x^{15}\\,dx\\). The factor \\(\\dfrac{1}{16}\\) stays in front.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemdi-leibniz",
      name: "Derivative of an integral",
      intuition:
        "Integration up to \\(x\\) followed by differentiation brings back the function. If the upper limit is a function of \\(x\\), the chain rule adds its derivative.",
      definition:
        "- \\(\\displaystyle \\dfrac{d}{dx}\\int_a^xf(t)\\,dt=f(x)\\).\n" +
        "- \\(\\displaystyle \\dfrac{d}{dx}\\int_a^{g(x)}f(t)\\,dt=f(g(x))\\,g'(x)\\).\n" +
        "- If \\(\\displaystyle\\int_0^xf(t)\\,dt\\) is given as a formula, differentiate the formula to get \\(f\\).",
      formula: {
        label: "Leibniz rule",
        latex: "\\dfrac{d}{dx}\\int_a^{g(x)}f(t)\\,dt=f(g(x))\\,g'(x)",
      },
      authoredExample: {
        prompt: "\\(\\displaystyle F(x)=\\int_0^{x^2}\\sqrt{t+5}\\,dt\\). Find \\(F'(2)\\).",
        steps: [
          "\\(F'(x)=\\sqrt{x^2+5}\\cdot2x\\).",
          "At 2: \\(3\\cdot4\\).",
        ],
        answer: "12",
      },
      selfCheckExample: {
        prompt: "\\(\\displaystyle\\int_0^xf(t)\\,dt=x\\sin x\\). Find \\(f(\\pi)\\).",
        steps: [
          "\\(f(x)=\\sin x+x\\cos x\\).",
        ],
        answer: "\\(-\\pi\\)",
      },
      practiceSet: [
        { prompt: "\\(\\displaystyle \\dfrac{d}{dx}\\int_1^x\\dfrac{dt}{t^3+1}\\) at \\(x=1\\)?", answer: "\\(\\dfrac12\\)" },
        { prompt: "\\(\\displaystyle\\int_0^xf(t)\\,dt=x^3\\). \\(f(3)\\)?", answer: "27" },
        { prompt: "\\(\\displaystyle \\dfrac{d}{dx}\\int_0^{3x}t^2\\,dt\\)?", answer: "\\(27x^2\\)" },
        { prompt: "\\(\\displaystyle \\dfrac{d}{dx}\\int_2^5e^{t^2}\\,dt\\)?", answer: "0" },
      ],
      pyqExampleId: "3ef6f4c6-280e-4080-9543-e1bc811f1008",
      traps: [
        {
          title: "Square the whole bracket",
          body: "Put the upper limit into the function exactly as it is written: \\((x^3+4)^2\\), not \\(x^3+4\\). In a 2024 KEAM question the printed answer fits only without the square.",
        },
        {
          title: "No need to integrate",
          body: "Differentiating the integral is faster than working it out first. With constant limits the derivative is 0.",
        },
      ],
    },
  ],
};
