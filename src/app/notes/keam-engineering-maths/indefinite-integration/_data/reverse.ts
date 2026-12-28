import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_II_REVERSE_NOTE: SubtopicNote = {
  subtopicName: "The e to the x Pattern and Reverse Derivatives",
  title: "The e to the x Pattern and Reverse Derivatives",
  oneLineDefinition:
    "Recognising the integrand as the derivative of a product or quotient, so the answer can be written down.",
  whyItMatters:
    "15 questions, 9 of them in 2026. Each takes seconds if you see the pattern and several minutes if you do not.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemii-exform",
      name: "e to the x times f plus its derivative",
      intuition:
        "The derivative of \\(e^xf(x)\\) is \\(e^x\\left(f(x)+f'(x)\\right)\\). So when \\(e^x\\) multiplies a bracket, look for one part of the bracket that is the derivative of the other part.",
      definition:
        "- \\(\\displaystyle\\int e^x[f(x)+f'(x)]\\,dx=e^xf(x)+C\\).\n" +
        "- Usual pairs: \\(\\sec x\\) with \\(\\sec x\\tan x\\), \\(\\tan x\\) with \\(\\sec^2x\\), \\(\\dfrac{1}{x+a}\\) with \\(-\\dfrac{1}{(x+a)^2}\\).\n" +
        "- For \\(1\\pm\\cos x\\) below, use half angles: \\(\\dfrac{1}{1+\\cos x}=\\dfrac12\\sec^2\\dfrac x2\\) and \\(\\dfrac{\\sin x}{1+\\cos x}=\\tan\\dfrac x2\\).",
      formula: {
        label: "The e to the x pattern",
        latex: "\\int e^x\\left[f(x)+f'(x)\\right]dx=e^xf(x)+C",
      },
      authoredExample: {
        prompt: "Find \\(\\displaystyle\\int e^x\\left(\\dfrac{1+\\sin x}{1+\\cos x}\\right)dx\\).",
        steps: [
          "Split: \\(\\dfrac{1}{1+\\cos x}=\\dfrac12\\sec^2\\dfrac x2\\) and \\(\\dfrac{\\sin x}{1+\\cos x}=\\tan\\dfrac x2\\).",
          "\\(f(x)=\\tan\\dfrac x2\\) has \\(f'(x)=\\dfrac12\\sec^2\\dfrac x2\\).",
        ],
        answer: "\\(e^x\\tan\\dfrac x2+C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\displaystyle\\int\\dfrac{e^x(x+3)}{(x+4)^2}\\,dx\\).",
        steps: [
          "\\(x+3=(x+4)-1\\), so the bracket is \\(\\dfrac{1}{x+4}-\\dfrac{1}{(x+4)^2}\\).",
          "\\(f(x)=\\dfrac{1}{x+4}\\).",
        ],
        answer: "\\(\\dfrac{e^x}{x+4}+C\\)",
      },
      practiceSet: [
        { prompt: "\\(\\displaystyle\\int e^x\\left(\\log x+\\dfrac1x\\right)dx\\)?", answer: "\\(e^x\\log x+C\\)" },
        { prompt: "\\(\\displaystyle\\int e^x(\\cos x-\\sin x)\\,dx\\)?", answer: "\\(e^x\\cos x+C\\)" },
        { prompt: "\\(\\displaystyle\\int e^x(x^2+2x)\\,dx\\)?", answer: "\\(x^2e^x+C\\)" },
        { prompt: "\\(\\displaystyle\\int e^x(\\cot x-\\operatorname{cosec}^2x)\\,dx\\)?", answer: "\\(e^x\\cot x+C\\)" },
      ],
      pyqExampleId: "6c29f093-c58b-4ee1-a120-fa4ffcec1312",
      traps: [
        {
          title: "The same integral can return",
          body: "KEAM asked \\(\\displaystyle\\int e^x\\sec x(1+\\tan x)\\,dx\\) in 2024 and again in 2025, with the options in a different order. Learn the method and read the options afresh.",
        },
        {
          title: "Check the sign of \\(f'\\)",
          body: "For \\(1-\\cos x\\) below, \\(f(x)\\) is \\(-\\cot\\dfrac x2\\), because its derivative is \\(+\\dfrac12\\operatorname{cosec}^2\\dfrac x2\\). The minus sign stays in the answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemii-eax",
      name: "The same pattern with e to the ax",
      intuition:
        "With \\(e^{ax}\\) the product rule brings down an \\(a\\), so the bracket must hold \\(a\\) times \\(f\\) plus \\(f'\\). With \\(e^{-x}\\) it holds \\(f'-f\\).",
      definition:
        "- \\(\\displaystyle\\int e^{ax}[a f(x)+f'(x)]\\,dx=e^{ax}f(x)+C\\).\n" +
        "- \\(\\displaystyle\\int e^{-x}[f'(x)-f(x)]\\,dx=e^{-x}f(x)+C\\).\n" +
        "- To test an option, differentiate it and compare with the integrand.",
      formula: {
        label: "General exponential pattern",
        latex: "\\int e^{ax}\\left[a f(x)+f'(x)\\right]dx=e^{ax}f(x)+C",
      },
      authoredExample: {
        prompt: "Find \\(\\displaystyle\\int e^{-x}\\left(\\dfrac1x-\\log x\\right)dx\\) for \\(x>0\\).",
        steps: [
          "The bracket is \\(f'-f\\) with \\(f(x)=\\log x\\).",
        ],
        answer: "\\(e^{-x}\\log x+C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\displaystyle\\int e^{3x}(3\\sin x+\\cos x)\\,dx\\).",
        steps: [
          "\\(a=3\\), \\(f(x)=\\sin x\\) and \\(f'(x)=\\cos x\\).",
        ],
        answer: "\\(e^{3x}\\sin x+C\\)",
      },
      practiceSet: [
        { prompt: "\\(\\displaystyle\\int e^{2x}(2x+1)\\,dx\\)?", answer: "\\(xe^{2x}+C\\)" },
        { prompt: "\\(\\displaystyle\\int e^{-x}(2x-x^2)\\,dx\\)?", answer: "\\(x^2e^{-x}+C\\)" },
        { prompt: "\\(\\displaystyle\\int e^{2x}(2\\tan x+\\sec^2x)\\,dx\\)?", answer: "\\(e^{2x}\\tan x+C\\)" },
        { prompt: "\\(\\displaystyle\\int e^{-x}(\\cos x-\\sin x)\\,dx\\)?", answer: "\\(e^{-x}\\sin x+C\\)" },
      ],
      pyqExampleId: "d5a0cb8b-537b-452f-aec7-82ac8071c20a",
      traps: [
        {
          title: "\\(f\\) is the part multiplied by \\(a\\)",
          body: "In \\(e^{3x}(3\\sin x+\\cos x)\\), \\(f\\) is \\(\\sin x\\), not \\(3\\sin x\\). The 3 is used up by the exponential.",
        },
        {
          title: "The index never changes",
          body: "\\(e^{-x}\\) in the integrand means \\(e^{-x}\\) in the answer. Any option with \\(e^{-2x}\\) or \\(e^x\\) can be crossed out at once.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemii-product",
      name: "Reading a product or quotient rule backwards",
      intuition:
        "Some integrands are the exact output of the product or quotient rule. A square in the denominator suggests a quotient. Two terms that share the factors of one product suggest a product.",
      definition:
        "- \\(\\displaystyle\\int(u'v+uv')\\,dx=uv+C\\).\n" +
        "- \\(\\displaystyle\\int\\dfrac{u'v-uv'}{v^2}\\,dx=\\dfrac uv+C\\).\n" +
        "- Guess \\(uv\\) from the term with the highest power, differentiate it and compare.",
      formula: {
        label: "Quotient rule in reverse",
        latex: "\\int\\dfrac{u'v-uv'}{v^2}\\,dx=\\dfrac uv+C",
      },
      authoredExample: {
        prompt: "Find \\(\\displaystyle\\int\\dfrac{2x\\log x-x}{(\\log x)^2}\\,dx\\).",
        steps: [
          "The denominator is a square, so try \\(\\dfrac{u}{\\log x}\\).",
          "With \\(u=x^2\\): \\(u'v-uv'=2x\\log x-x^2\\cdot\\dfrac1x=2x\\log x-x\\).",
        ],
        answer: "\\(\\dfrac{x^2}{\\log x}+C\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\displaystyle\\int\\left(2x\\sin\\dfrac1x-\\cos\\dfrac1x\\right)dx\\).",
        steps: [
          "Try \\(x^2\\sin\\dfrac1x\\). Its derivative is \\(2x\\sin\\dfrac1x+x^2\\cos\\dfrac1x\\cdot\\left(-\\dfrac{1}{x^2}\\right)\\).",
          "That is the integrand.",
        ],
        answer: "\\(x^2\\sin\\dfrac1x+C\\)",
      },
      practiceSet: [
        { prompt: "\\(\\displaystyle\\int(\\sin x+x\\cos x)\\,dx\\)?", answer: "\\(x\\sin x+C\\)" },
        { prompt: "\\(\\displaystyle\\int(1+\\log x)\\,dx\\)?", answer: "\\(x\\log x+C\\)" },
        { prompt: "\\(\\displaystyle\\int(\\tan x+x\\sec^2x)\\,dx\\)?", answer: "\\(x\\tan x+C\\)" },
        { prompt: "\\(\\displaystyle\\int\\dfrac{\\log x-1}{(\\log x)^2}\\,dx\\)?", answer: "\\(\\dfrac{x}{\\log x}+C\\)" },
      ],
      pyqExampleId: "2bc5f752-29af-41f2-9a74-25395560f729",
      traps: [
        {
          title: "Differentiate the options",
          body: "This page is where checking options is fastest. Differentiate the simplest likely option once instead of trying to integrate.",
        },
        {
          title: "Do not integrate each term alone",
          body: "\\(\\displaystyle\\int\\dfrac{dx}{\\log x}\\) has no simple answer by itself. Only the two terms together make a derivative.",
        },
      ],
    },
  ],
};
