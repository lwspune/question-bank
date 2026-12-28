import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_II_SUBSTITUTION_NOTE: SubtopicNote = {
  subtopicName: "Integration by Substitution",
  title: "Integration by Substitution",
  oneLineDefinition:
    "Naming an inner function t when its derivative is already present, so the whole integral is written in t.",
  whyItMatters:
    "The largest topic in the chapter: 20 questions, 9 of them in 2025. Look for a function whose derivative stands beside it, and the integral becomes one line.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemii-root-form",
      name: "Put t equal to the root",
      intuition:
        "The derivative of \\(\\sqrt u\\) is \\(\\dfrac{u'}{2\\sqrt u}\\). So a root in the denominator is a signal: the same root, sitting somewhere else in the integrand, is the thing to call \\(t\\).",
      definition:
        "- If \\(t=\\sqrt x\\), then \\(\\dfrac{dx}{\\sqrt x}=2\\,dt\\).\n" +
        "- If \\(t=\\sqrt{ax+b}\\), then \\(\\dfrac{dx}{\\sqrt{ax+b}}=\\dfrac2a\\,dt\\).\n" +
        "- If \\(t=\\sqrt{ax^2+b}\\), then \\(\\dfrac{x\\,dx}{\\sqrt{ax^2+b}}=\\dfrac1a\\,dt\\).",
      formula: {
        label: "Derivative of a root",
        latex: "\\dfrac{d}{dx}\\sqrt{u}=\\dfrac{1}{2\\sqrt u}\\cdot\\dfrac{du}{dx}",
      },
      authoredExample: {
        prompt: "Find \\(\\displaystyle\\int\\dfrac{e^{\\sqrt{3x+1}}}{\\sqrt{3x+1}}\\,dx\\).",
        steps: [
          "Put \\(t=\\sqrt{3x+1}\\). Then \\(dt=\\dfrac{3}{2\\sqrt{3x+1}}\\,dx\\).",
          "So \\(\\dfrac{dx}{\\sqrt{3x+1}}=\\dfrac23\\,dt\\).",
          "The integral is \\(\\displaystyle \\dfrac23\\int e^t\\,dt\\).",
        ],
        answer: "\\(\\dfrac23e^{\\sqrt{3x+1}}+C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\displaystyle\\int\\dfrac{(\\sqrt x+2)^3}{\\sqrt x}\\,dx\\).",
        steps: [
          "Put \\(t=\\sqrt x+2\\), so \\(\\dfrac{dx}{\\sqrt x}=2\\,dt\\).",
          "\\(\\displaystyle 2\\int t^3\\,dt=\\dfrac{t^4}{2}\\).",
        ],
        answer: "\\(\\dfrac12(\\sqrt x+2)^4+C\\)",
      },
      practiceSet: [
        { prompt: "\\(\\displaystyle\\int\\dfrac{\\sin\\sqrt x}{\\sqrt x}\\,dx\\)?", answer: "\\(-2\\cos\\sqrt x+C\\)" },
        { prompt: "\\(\\displaystyle\\int\\dfrac{x}{\\sqrt{x^2+9}}\\,dx\\)?", answer: "\\(\\sqrt{x^2+9}+C\\)" },
        { prompt: "\\(\\displaystyle\\int\\dfrac{dx}{\\sqrt x(1+x)}\\)?", answer: "\\(2\\tan^{-1}\\sqrt x+C\\)" },
        { prompt: "\\(\\displaystyle\\int\\dfrac{\\sec^2\\sqrt x}{\\sqrt x}\\,dx\\)?", answer: "\\(2\\tan\\sqrt x+C\\)" },
      ],
      pyqExampleId: "06c3fe98-f887-450c-a83e-7831a7f06bdb",
      traps: [
        {
          title: "Where the 2 goes",
          body: "\\(\\dfrac{dx}{\\sqrt x}\\) is \\(2\\,dt\\), not \\(\\dfrac12\\,dt\\). The two versions give answers 4 times apart, and options are set at both.",
        },
        {
          title: "Nested roots look worse than they are",
          body: "Three roots inside one another differentiate to a product of three roots with \\(2\\times2\\times2=8\\) in front. If the denominator shows that product and an 8, the answer is just the outermost root.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemii-power",
      name: "A power of a function beside its derivative",
      intuition:
        "If the bracket is \\(u\\) and \\(u'\\) is standing outside it, the integral is an ordinary power rule in \\(u\\). A missing constant is easy to repair. A missing \\(x\\) is not, so check the powers of \\(x\\) first.",
      definition:
        "- \\(\\displaystyle\\int u^n\\,u'\\,dx=\\dfrac{u^{n+1}}{n+1}+C\\) for \\(n\\ne-1\\).\n" +
        "- For \\(\\dfrac{u'}{u^n}\\) the answer is \\(-\\dfrac{1}{(n-1)u^{n-1}}\\).\n" +
        "- For \\(x(1-x)^n\\), write \\(x=1-(1-x)\\) and split into two powers of \\(1-x\\).",
      formula: {
        label: "Power rule for a function",
        latex: "\\int[f(x)]^nf'(x)\\,dx=\\dfrac{[f(x)]^{n+1}}{n+1}+C",
      },
      authoredExample: {
        prompt: "Find \\(\\displaystyle\\int x^3(x^4+3)^5\\,dx\\).",
        steps: [
          "Put \\(u=x^4+3\\), so \\(x^3\\,dx=\\dfrac14\\,du\\).",
          "\\(\\displaystyle \\dfrac14\\int u^5\\,du=\\dfrac14\\cdot\\dfrac{u^6}{6}\\).",
        ],
        answer: "\\(\\dfrac{(x^4+3)^6}{24}+C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\displaystyle\\int\\dfrac{e^x}{(3e^x-1)^2}\\,dx\\).",
        steps: [
          "Put \\(u=3e^x-1\\), so \\(e^x\\,dx=\\dfrac13\\,du\\).",
          "\\(\\displaystyle \\dfrac13\\int u^{-2}\\,du=-\\dfrac{1}{3u}\\).",
        ],
        answer: "\\(-\\dfrac{1}{3(3e^x-1)}+C\\)",
      },
      practiceSet: [
        { prompt: "\\(\\displaystyle\\int\\cos^4x\\sin x\\,dx\\)?", answer: "\\(-\\dfrac{\\cos^5x}{5}+C\\)" },
        { prompt: "\\(\\displaystyle\\int(2x+3)(x^2+3x)^6\\,dx\\)?", answer: "\\(\\dfrac{(x^2+3x)^7}{7}+C\\)" },
        { prompt: "\\(\\displaystyle\\int x(x+1)^5\\,dx\\)?", answer: "\\(\\dfrac{(x+1)^7}{7}-\\dfrac{(x+1)^6}{6}+C\\)", method: "Write \\(x=(x+1)-1\\)" },
        { prompt: "\\(\\displaystyle\\int x^2\\sqrt{1-x^3}\\,dx\\)?", answer: "\\(-\\dfrac29(1-x^3)^{3/2}+C\\)" },
      ],
      pyqExampleId: "091f0e03-4f7b-4fd8-883c-72fd9ba51cf0",
      traps: [
        {
          title: "A negative index moves towards zero",
          body: "\\(\\displaystyle\\int u^{-3}\\,du=-\\dfrac{1}{2u^2}\\). The power in the denominator goes down from 3 to 2, and a minus sign appears.",
        },
        {
          title: "\\(1-x\\) hides a minus sign",
          body: "\\(\\displaystyle\\int(1-x)^n\\,dx=-\\dfrac{(1-x)^{n+1}}{n+1}\\). The derivative of the bracket is \\(-1\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemii-special",
      name: "Logs, exponentials and inverse functions as t",
      intuition:
        "Some factors are worth recognising on sight, because each is the derivative of a famous function. When you see \\(\\dfrac1x\\), look for \\(\\log x\\). When you see \\(\\dfrac{1}{1+x^2}\\), look for \\(\\tan^{-1}x\\).",
      definition:
        "- \\(\\dfrac1x\\) goes with \\(\\log x\\), and \\(\\sec^2x\\) goes with \\(\\tan x\\).\n" +
        "- \\(\\dfrac{1}{\\sqrt{1-x^2}}\\) goes with \\(\\sin^{-1}x\\), and \\(\\dfrac{1}{1+x^2}\\) goes with \\(\\tan^{-1}x\\).\n" +
        "- \\(-\\dfrac{1}{x^2}\\) goes with \\(\\dfrac1x\\), and \\(1-\\dfrac{1}{x^2}\\) goes with \\(x+\\dfrac1x\\).\n" +
        "- \\(\\cos^{-1}x\\) and \\(\\cot^{-1}x\\) have the same derivatives as \\(\\sin^{-1}x\\) and \\(\\tan^{-1}x\\) but with a minus sign.\n" +
        "- \\(\\displaystyle\\int a^u\\,du=\\dfrac{a^u}{\\log a}\\).",
      authoredExample: {
        prompt: "Find \\(\\displaystyle\\int\\dfrac{x^2}{1+x^6}\\,dx\\).",
        steps: [
          "\\(x^6=(x^3)^2\\), and \\(x^2\\) is the derivative of \\(x^3\\) up to a factor of 3.",
          "Put \\(u=x^3\\), so \\(x^2\\,dx=\\dfrac13\\,du\\).",
          "\\(\\displaystyle \\dfrac13\\int\\dfrac{du}{1+u^2}\\).",
        ],
        answer: "\\(\\dfrac13\\tan^{-1}(x^3)+C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\displaystyle\\int\\dfrac{(\\log x)^2}{x}\\,dx\\).",
        steps: [
          "Put \\(u=\\log x\\), so \\(\\dfrac{dx}{x}=du\\).",
        ],
        answer: "\\(\\dfrac{(\\log x)^3}{3}+C\\)",
      },
      practiceSet: [
        { prompt: "\\(\\displaystyle\\int\\dfrac{e^{\\sin^{-1}x}}{\\sqrt{1-x^2}}\\,dx\\)?", answer: "\\(e^{\\sin^{-1}x}+C\\)" },
        { prompt: "\\(\\displaystyle\\int\\dfrac{\\cos(\\log x)}{x}\\,dx\\)?", answer: "\\(\\sin(\\log x)+C\\)" },
        { prompt: "\\(\\displaystyle\\int\\dfrac{\\cot^{-1}x}{1+x^2}\\,dx\\)?", answer: "\\(-\\dfrac{(\\cot^{-1}x)^2}{2}+C\\)" },
        { prompt: "\\(\\displaystyle\\int5^{\\tan x}\\sec^2x\\,dx\\)?", answer: "\\(\\dfrac{5^{\\tan x}}{\\log5}+C\\)" },
      ],
      pyqExampleId: "856929e9-ca89-4b96-a39e-c17b714aba6a",
      traps: [
        {
          title: "Three substitutions that carry a minus",
          body: "\\(\\dfrac1x\\), \\(\\cos^{-1}x\\) and \\(\\cot^{-1}x\\) all have negative derivatives. With \\(u=\\dfrac1x\\), \\(\\dfrac{dx}{x^2}=-du\\).",
        },
        {
          title: "Divide by \\(\\log a\\)",
          body: "\\(\\displaystyle\\int2^u\\,du=\\dfrac{2^u}{\\log2}\\). Only for base \\(e\\) is the divisor 1.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemii-sectan",
      name: "Powers of sec x plus tan x",
      intuition:
        "Differentiate \\(u=\\sec x+\\tan x\\) and you get \\(u\\) back, multiplied by \\(\\sec x\\). So the lone \\(\\sec x\\) on top is exactly what the substitution needs.",
      definition:
        "- \\(u=\\sec x+\\tan x\\) gives \\(\\sec x\\,dx=\\dfrac{du}{u}\\).\n" +
        "- \\(\\displaystyle\\int\\dfrac{\\sec x}{(\\sec x+\\tan x)^n}\\,dx=\\int u^{-n-1}\\,du=-\\dfrac{1}{n\\,u^n}+C\\).\n" +
        "- \\(\\dfrac{1}{\\sec x+\\tan x}=\\sec x-\\tan x\\).",
      formula: {
        label: "The sec and tan substitution",
        latex: "u=\\sec x+\\tan x\\ \\Rightarrow\\ \\sec x\\,dx=\\dfrac{du}{u}",
      },
      authoredExample: {
        prompt: "Find \\(\\displaystyle\\int\\dfrac{\\sec x}{(\\sec x+\\tan x)^4}\\,dx\\).",
        steps: [
          "Put \\(u=\\sec x+\\tan x\\), so \\(\\sec x\\,dx=\\dfrac{du}{u}\\).",
          "The integral is \\(\\displaystyle\\int u^{-5}\\,du=-\\dfrac{u^{-4}}{4}\\).",
        ],
        answer: "\\(-\\dfrac{1}{4(\\sec x+\\tan x)^4}+C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\displaystyle\\int\\dfrac{\\operatorname{cosec}x}{(\\operatorname{cosec}x+\\cot x)^3}\\,dx\\).",
        steps: [
          "With \\(w=\\operatorname{cosec}x+\\cot x\\), \\(dw=-w\\operatorname{cosec}x\\,dx\\).",
          "\\(\\displaystyle -\\int w^{-4}\\,dw=\\dfrac{1}{3w^3}\\).",
        ],
        answer: "\\(\\dfrac{1}{3(\\operatorname{cosec}x+\\cot x)^3}+C\\)",
      },
      practiceSet: [
        { prompt: "\\(\\displaystyle\\int\\sec x\\,dx\\)?", answer: "\\(\\log|\\sec x+\\tan x|+C\\)" },
        { prompt: "\\(\\displaystyle\\int\\sec x(\\sec x+\\tan x)^2\\,dx\\)?", answer: "\\(\\dfrac12(\\sec x+\\tan x)^2+C\\)" },
        { prompt: "\\(\\displaystyle\\int\\dfrac{\\sec x}{\\sec x+\\tan x}\\,dx\\)?", answer: "\\(-\\dfrac{1}{\\sec x+\\tan x}+C\\)" },
        { prompt: "\\((\\sec x+\\tan x)(\\sec x-\\tan x)\\)?", answer: "1" },
      ],
      pyqExampleId: "0fca8c8e-38ad-4625-ad29-428a556a0136",
      traps: [
        {
          title: "The power stays the same",
          body: "The \\(\\dfrac1u\\) from \\(\\sec x\\,dx\\) raises the index by one, and integrating brings it back. A 4th power in the question gives a 4th power in the answer.",
        },
        {
          title: "The answer is negative",
          body: "\\(u\\) is in the denominator, so \\(-\\dfrac{1}{n\\,u^n}\\) carries a minus sign. KEAM has asked this pattern 2 times, and each time a wrong option had the wrong sign or the wrong power.",
        },
      ],
    },
  ],
};
