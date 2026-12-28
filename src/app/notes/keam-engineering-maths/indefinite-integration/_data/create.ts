import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_II_CREATE_NOTE: SubtopicNote = {
  subtopicName: "Substitutions You Have to Create",
  title: "Substitutions You Have to Create",
  oneLineDefinition:
    "Integrals with no visible derivative, where taking out a power of x or dividing by a power of cos x produces one.",
  whyItMatters:
    "7 questions, all of them MODERATE. The same two tricks return with different powers, so learn the trick and not the answer.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemii-outside",
      name: "Take the highest power of x outside",
      intuition:
        "In \\(\\dfrac{1}{x(1+x^n)}\\) no derivative is visible. Take \\(x^n\\) out of the bracket, and \\(x^{-n-1}\\) appears outside. That is the derivative of \\(x^{-n}\\), apart from a constant.",
      definition:
        "- \\(x^n+a=x^n(1+ax^{-n})\\).\n" +
        "- Put \\(t=1+ax^{-n}\\). Then \\(dt=-an\\,x^{-n-1}\\,dx\\).\n" +
        "- \\((x^n+a)^{p/q}=x^{np/q}(1+ax^{-n})^{p/q}\\).\n" +
        "- \\(\\displaystyle\\int\\dfrac{dx}{x(x^n+1)}=\\dfrac1n\\log\\left|\\dfrac{x^n}{x^n+1}\\right|+C\\).",
      formula: {
        label: "Take the power out",
        latex: "\\int\\dfrac{dx}{x(x^n+1)}=\\dfrac1n\\log\\left|\\dfrac{x^n}{x^n+1}\\right|+C",
      },
      authoredExample: {
        prompt: "Find \\(\\displaystyle\\int\\dfrac{dx}{x(x^3+2)}\\).",
        steps: [
          "Take \\(x^3\\) out: the integrand is \\(\\dfrac{x^{-4}}{1+2x^{-3}}\\).",
          "Put \\(t=1+2x^{-3}\\), so \\(dt=-6x^{-4}\\,dx\\).",
          "\\(-\\dfrac16\\log|t|\\), and \\(t=\\dfrac{x^3+2}{x^3}\\).",
        ],
        answer: "\\(\\dfrac16\\log\\left|\\dfrac{x^3}{x^3+2}\\right|+C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\displaystyle\\int\\dfrac{dx}{x^3\\sqrt{1+\\dfrac{1}{x^2}}}\\) for \\(x>0\\).",
        steps: [
          "Put \\(t=1+x^{-2}\\), so \\(\\dfrac{dx}{x^3}=-\\dfrac12\\,dt\\).",
          "\\(\\displaystyle -\\dfrac12\\int t^{-1/2}\\,dt=-\\sqrt t\\).",
        ],
        answer: "\\(-\\sqrt{1+\\dfrac{1}{x^2}}+C\\)",
      },
      practiceSet: [
        { prompt: "\\(\\displaystyle\\int\\dfrac{dx}{x(1+x^2)}\\)?", answer: "\\(\\dfrac12\\log\\dfrac{x^2}{1+x^2}+C\\)" },
        { prompt: "Take \\(x^4\\) out of \\((x^4+3)^{1/2}\\).", answer: "\\(x^2(1+3x^{-4})^{1/2}\\)" },
        { prompt: "Take \\(x^5\\) out of \\((x^5+1)^{2/5}\\).", answer: "\\(x^2(1+x^{-5})^{2/5}\\)" },
        { prompt: "\\(\\displaystyle\\int\\dfrac{dx}{x^2\\left(1+\\dfrac1x\\right)^2}\\)?", answer: "\\(\\dfrac{x}{x+1}+C\\)" },
      ],
      pyqExampleId: "64d80245-a440-4dc6-94f1-f5aa72f3c9ff",
      traps: [
        {
          title: "The power changes on its way out",
          body: "Taking \\(x^4\\) out of \\((\\ldots)^{1/2}\\) gives \\(x^2\\), not \\(x^4\\). Multiply the indices.",
        },
        {
          title: "Expect a minus sign",
          body: "\\(t\\) is built from a negative power of \\(x\\), so \\(dt\\) is negative. In a log answer the minus turns the fraction upside down.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemii-tan",
      name: "Divide to bring in tan x",
      intuition:
        "When powers of \\(\\sin x\\) and \\(\\cos x\\) in the denominator add up to 2, the integrand can be written as \\(\\sec^2x\\) times a power of \\(\\tan x\\). Then \\(t=\\tan x\\) finishes it.",
      definition:
        "- \\(\\sin^px\\cos^qx=\\cos^{p+q}x\\tan^px\\).\n" +
        "- If \\(p+q=2\\), \\(\\displaystyle\\int\\dfrac{dx}{\\sin^px\\cos^qx}=\\int\\dfrac{\\sec^2x}{\\tan^px}\\,dx\\).\n" +
        "- \\(\\sin2x=2\\cos^2x\\tan x\\), which clears a root such as \\(\\sqrt{\\sin2x}\\).",
      formula: {
        label: "Change to tan",
        latex: "p+q=2\\ \\Rightarrow\\ \\int\\dfrac{dx}{\\sin^px\\cos^qx}=\\int t^{-p}\\,dt,\\quad t=\\tan x",
      },
      authoredExample: {
        prompt: "Find \\(\\displaystyle\\int\\dfrac{dx}{\\sin^{1/2}x\\cos^{3/2}x}\\).",
        steps: [
          "The powers add to 2, so the denominator is \\(\\cos^2x\\tan^{1/2}x\\).",
          "The integrand is \\(\\dfrac{\\sec^2x}{\\sqrt{\\tan x}}\\).",
          "Put \\(t=\\tan x\\): \\(\\displaystyle\\int t^{-1/2}\\,dt=2\\sqrt t\\).",
        ],
        answer: "\\(2\\sqrt{\\tan x}+C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\displaystyle\\int\\dfrac{dx}{4\\sin^2x+9\\cos^2x}\\).",
        steps: [
          "Divide by \\(\\cos^2x\\): \\(\\dfrac{\\sec^2x}{4\\tan^2x+9}\\).",
          "Put \\(u=2\\tan x\\): \\(\\displaystyle \\dfrac12\\int\\dfrac{du}{u^2+9}\\).",
        ],
        answer: "\\(\\dfrac16\\tan^{-1}\\left(\\dfrac{2\\tan x}{3}\\right)+C\\)",
      },
      practiceSet: [
        { prompt: "\\(\\displaystyle\\int\\dfrac{\\sec^2x}{\\tan^3x}\\,dx\\)?", answer: "\\(-\\dfrac{1}{2\\tan^2x}+C\\)" },
        { prompt: "\\(\\displaystyle\\int\\dfrac{dx}{\\sin x\\cos x}\\)?", answer: "\\(\\log|\\tan x|+C\\)" },
        { prompt: "\\(\\displaystyle\\int\\dfrac{\\sec^2x}{1+\\tan x}\\,dx\\)?", answer: "\\(\\log|1+\\tan x|+C\\)" },
        { prompt: "\\(\\sqrt{\\sin2x}\\) using \\(\\tan x\\), \\(x\\) acute?", answer: "\\(\\sqrt2\\cos x\\sqrt{\\tan x}\\)" },
      ],
      pyqExampleId: "d2e22c0e-b9b9-46cf-973c-bffd3fdea100",
      traps: [
        {
          title: "A fractional index is not an inverse function",
          body: "\\(\\tan^{-1/3}x\\) means \\(\\dfrac{1}{\\sqrt[3]{\\tan x}}\\). It has nothing to do with \\(\\tan^{-1}x\\).",
        },
        {
          title: "Divide before integrating a root fraction",
          body: "With \\(\\tan x=u^2\\), \\(\\dfrac{2u}{u+1}\\) is \\(2-\\dfrac{2}{u+1}\\). The factor 2 multiplies the log as well as the first term.",
        },
      ],
    },
  ],
};
