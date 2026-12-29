import type { SubtopicNote } from "@/app/notes/_types";

export const KCM_II_SUBSTITUTION_NOTE: SubtopicNote = {
  subtopicName: "Substitution and Rewriting",
  title: "Substitution and Rewriting",
  oneLineDefinition:
    "Choosing a new letter whose derivative is present, and simplifying an expression before integrating it.",
  whyItMatters:
    "7 questions, 2 of them from 2026. Rewrite first, then substitute.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcmii-sub",
      name: "Integration by substitution",
      intuition:
        "Substitution is the chain rule in reverse. If a piece of the expression is the derivative of another piece, call the second piece \\(t\\). Then the first piece disappears into \\(dt\\).",
      definition:
        "- \\(\\displaystyle\\int f(g(x))g'(x)\\,dx=\\int f(t)\\,dt\\) with \\(t=g(x)\\).\n" +
        "- \\(\\sin x\\,dx\\) present: try \\(t=\\cos x\\), with a minus sign. \\(\\sec^2x\\,dx\\) present: try \\(t=\\tan x\\).\n" +
        "- \\(\\dfrac{\\sin^nx}{\\cos^{n+2}x}=\\tan^nx\\sec^2x\\).\n" +
        "- \\((x^4+1)\\) to a fractional power: take \\(x^4\\) out, so that \\(1+x^{-4}\\) appears.\n" +
        "- \\(\\displaystyle\\int\\dfrac{dt}{a^2+b^2t^2}=\\dfrac{1}{ab}\\tan^{-1}\\dfrac{bt}{a}+C\\).",
      formula: {
        label: "Inverse tangent form",
        latex: "\\int\\dfrac{dt}{a^2+b^2t^2}=\\dfrac{1}{ab}\\tan^{-1}\\dfrac{bt}{a}+C",
      },
      authoredExample: {
        prompt: "Find \\(\\displaystyle\\int\\dfrac{\\cos x}{25+9\\sin^2x}dx\\).",
        steps: [
          "\\(t=\\sin x\\), \\(dt=\\cos x\\,dx\\).",
          "\\(\\displaystyle\\int\\dfrac{dt}{5^2+3^2t^2}\\) with \\(a=5\\), \\(b=3\\).",
        ],
        answer: "\\(\\dfrac{1}{15}\\tan^{-1}\\left(\\dfrac{3\\sin x}{5}\\right)+C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\displaystyle\\int\\dfrac{\\tan^4x}{\\cos^2x}dx\\).",
        steps: [
          "\\(t=\\tan x\\) and \\(dt=\\sec^2x\\,dx\\).",
        ],
        answer: "\\(\\dfrac{\\tan^5x}{5}+C\\)",
      },
      practiceSet: [
        { prompt: "\\(\\displaystyle\\int2x\\,e^{x^2}dx\\)?", answer: "\\(e^{x^2}+C\\)" },
        { prompt: "\\(\\displaystyle\\int\\dfrac{\\log x}{x}dx\\)?", answer: "\\(\\dfrac{(\\log x)^2}{2}+C\\)" },
        { prompt: "\\(\\displaystyle\\int\\dfrac{\\cos x}{\\sqrt{\\sin x}}dx\\)?", answer: "\\(2\\sqrt{\\sin x}+C\\)" },
        { prompt: "\\(\\displaystyle\\int\\dfrac{x}{x^2+7}dx\\)?", answer: "\\(\\dfrac12\\log(x^2+7)+C\\)" },
      ],
      pyqExampleId: "367179da-e660-435b-b118-14f9010bfa69",
      traps: [
        {
          title: "The lost minus",
          body: "\\(t=\\cos x\\) gives \\(dt=-\\sin x\\,dx\\). The options come in plus and minus pairs just for this.",
        },
        {
          title: "Both numbers go in front",
          body: "\\(\\dfrac{1}{3+4t^2}\\) has \\(a=\\sqrt3\\) and \\(b=2\\), so the factor is \\(\\dfrac{1}{2\\sqrt3}\\). Using only \\(\\dfrac{1}{\\sqrt3}\\) misses the 2.",
        },
        {
          title: "Divide by the new power",
          body: "\\(\\displaystyle\\int t^n\\,dt\\) has \\(n+1\\) both as the power and below. For \\(\\tan^nx\\sec^2x\\) the option with \\(n\\) in both places is the derivative rule turned wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcmii-rewrite",
      name: "Rewrite, then integrate",
      intuition:
        "An integral sign has no rule for quotients. So a quotient must be cancelled or split first. With trigonometric functions, a formula often makes the denominator disappear.",
      definition:
        "- \\(\\cos2A-\\cos2B=2(\\cos^2A-\\cos^2B)\\), which has the factor \\(\\cos A-\\cos B\\).\n" +
        "- \\(\\dfrac{\\sin5\\theta}{\\sin\\theta}=1+2\\cos2\\theta+2\\cos4\\theta\\) and \\(\\dfrac{\\sin3\\theta}{\\sin\\theta}=1+2\\cos2\\theta\\).\n" +
        "- \\(e^{-x\\log a}=a^{-x}\\).\n" +
        "- \\(\\displaystyle\\int\\cos kx\\,dx=\\dfrac{\\sin kx}{k}+C\\).\n" +
        "- A constant such as \\(\\cos\\alpha\\) integrates to \\(x\\cos\\alpha\\).",
      visualizationSlug: "antiderivative-family",
      formula: {
        label: "Sine of three times over sine",
        latex: "\\dfrac{\\sin3\\theta}{\\sin\\theta}=1+2\\cos2\\theta",
      },
      authoredExample: {
        prompt: "Find \\(\\displaystyle\\int\\dfrac{\\sin^2x-\\sin^2\\alpha}{\\sin x+\\sin\\alpha}dx\\).",
        steps: [
          "Difference of squares: the integrand is \\(\\sin x-\\sin\\alpha\\).",
          "\\(\\sin\\alpha\\) is a constant.",
        ],
        answer: "\\(-\\cos x-x\\sin\\alpha+C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\displaystyle\\int\\dfrac{\\sin\\dfrac{3x}{2}}{\\sin\\dfrac x2}dx\\).",
        steps: [
          "With \\(\\theta=\\dfrac x2\\) this is \\(1+2\\cos x\\).",
        ],
        answer: "\\(x+2\\sin x+C\\)",
      },
      practiceSet: [
        { prompt: "\\(\\displaystyle\\int e^{x\\log3}dx\\)?", answer: "\\(\\dfrac{3^x}{\\log3}+C\\)" },
        { prompt: "\\(\\displaystyle\\int\\dfrac{1+\\cos2x}{2}dx\\)?", answer: "\\(\\dfrac x2+\\dfrac{\\sin2x}{4}+C\\)" },
        { prompt: "\\(\\displaystyle\\int\\tan^2x\\,dx\\)?", answer: "\\(\\tan x-x+C\\)" },
        { prompt: "\\(\\displaystyle\\int\\dfrac{x^2-9}{x+3}dx\\)?", answer: "\\(\\dfrac{x^2}{2}-3x+C\\)" },
      ],
      pyqExampleId: "fffcd797-0b54-4cb8-a920-37340eeb2b12",
      traps: [
        {
          title: "Alpha is a number",
          body: "\\(\\displaystyle\\int\\cos\\alpha\\,dx=x\\cos\\alpha\\), not \\(\\sin\\alpha\\). Only \\(x\\) is the variable.",
        },
        {
          title: "Divide by the inner number",
          body: "\\(\\displaystyle\\int2\\cos2x\\,dx=\\sin2x\\). Writing \\(2\\sin2x\\) gives another printed option.",
        },
        {
          title: "Look for a trick",
          body: "\\(e^{-x\\log2}\\cdot2^x\\) is just 1. If an integral looks strange, simplify it before anything else.",
        },
      ],
    },
  ],
};
