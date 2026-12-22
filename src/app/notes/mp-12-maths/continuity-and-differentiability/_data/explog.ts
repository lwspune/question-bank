import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_CD_EXPLOG_NOTE: SubtopicNote = {
  subtopicName: "Derivatives of Exponential and Logarithmic Functions",
  title: "Derivatives of eˣ and log x",
  oneLineDefinition:
    "eˣ is its own derivative, aˣ picks up a factor log a, and log x has derivative 1/x; anything inside comes out by the chain rule.",
  whyItMatters:
    "5 questions, all one-mark parts: four fill in the blanks and one true or false. The blanks asked the derivative of √(e^√x) (2023), e^(−x) (2024), log(log x) (2025) and eˣ (2026). The 2024 true or false said the derivative of 1/x is log x, which is false. A blank wants the exact expression, so simplify it fully.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmcd-exp",
      name: "Derivatives of exponential functions",
      intuition:
        "eˣ is the one function that is its own derivative. Whatever sits in the power comes out in front by the chain rule, and a base other than e brings a factor log a.",
      definition:
        "- \\(\\dfrac{d}{dx}e^x = e^x\\). With an inside function, \\(\\dfrac{d}{dx}e^u = e^u\\dfrac{du}{dx}\\), so \\(\\dfrac{d}{dx}e^{5x} = 5e^{5x}\\).\n" +
        "- For a positive constant base a: \\(\\dfrac{d}{dx}a^x = a^x\\log a\\), since \\(a^x = e^{x\\log a}\\).\n" +
        "- A root or a power of an exponential is again an exponential: \\(\\sqrt{e^{u}} = e^{u/2}\\) and \\((e^{u})^3 = e^{3u}\\). Rewrite first, then differentiate.",
      formula: {
        label: "Exponentials",
        latex: "\\frac{d}{dx}e^{u} = e^{u}\\frac{du}{dx}, \\qquad \\frac{d}{dx}a^x = a^x\\log a",
      },
      authoredExample: {
        prompt: "Find \\(\\dfrac{d}{dx}\\left(x\\,e^{-2x}\\right)\\).",
        steps: [
          "Product rule: \\(\\dfrac{d}{dx}(x)\\cdot e^{-2x} + x\\cdot\\dfrac{d}{dx}e^{-2x}\\).",
          "\\(\\dfrac{d}{dx}e^{-2x} = e^{-2x}\\cdot(-2)\\).",
          "So the derivative is \\(e^{-2x} - 2x\\,e^{-2x}\\).",
        ],
        answer: "\\(e^{-2x}(1 - 2x)\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\dfrac{d}{dx}4^x\\).",
        steps: ["The base 4 is a constant, so the derivative is \\(4^x\\log 4\\)."],
        answer: "\\(4^x\\log 4\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\dfrac{d}{dx}e^{x^3}\\).", answer: "\\(3x^2e^{x^3}\\)" },
        { prompt: "Find \\(\\dfrac{d}{dx}e^{\\cos x}\\).", answer: "\\(-\\sin x\\,e^{\\cos x}\\)" },
      ],
      pyqExampleId: "7e4311df-9377-4f3c-bbf5-5ed9f00363b5",
      traps: [
        {
          title: "x in the power is not a power of x",
          body: "\\(\\dfrac{d}{dx}e^{x}\\) is \\(e^{x}\\), not \\(x\\,e^{x - 1}\\). The power rule needs x in the base and a fixed power.",
        },
        {
          title: "The factor from a negative power",
          body: "\\(\\dfrac{d}{dx}e^{-3x} = -3e^{-3x}\\). Writing \\(e^{-3x}\\) drops the derivative of the power, which is \\(-3\\).",
        },
        {
          title: "A root over an exponential",
          body: "Rewrite \\(\\sqrt{e^{u}}\\) as \\(e^{u/2}\\) before differentiating. The half stays in the power and also comes out in front, multiplied by \\(u'\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmcd-log",
      name: "Derivatives of logarithmic functions",
      intuition:
        "The derivative of log x is 1/x. The derivative of the log of anything is the derivative of that thing divided by the thing itself.",
      definition:
        "- In this book \\(\\log x\\) means the logarithm to base e, defined for \\(x > 0\\).\n" +
        "- \\(\\dfrac{d}{dx}\\log x = \\dfrac{1}{x}\\), and \\(\\dfrac{d}{dx}\\log u = \\dfrac{1}{u}\\dfrac{du}{dx}\\).\n" +
        "- Laws of logs shorten the work: \\(\\log(pq) = \\log p + \\log q\\), \\(\\log\\dfrac{p}{q} = \\log p - \\log q\\) and \\(\\log p^n = n\\log p\\).\n" +
        "- Keep the two directions apart: \\(\\log x\\) has derivative \\(\\dfrac{1}{x}\\), but \\(\\dfrac{1}{x}\\) has derivative \\(-\\dfrac{1}{x^2}\\).",
      formula: {
        label: "The log of a function",
        latex: "\\frac{d}{dx}\\log u = \\frac{1}{u}\\frac{du}{dx}",
      },
      authoredExample: {
        prompt: "Find \\(\\dfrac{d}{dx}\\log(\\sec x + \\tan x)\\).",
        steps: [
          "Inside: \\(u = \\sec x + \\tan x\\), so \\(\\dfrac{du}{dx} = \\sec x\\tan x + \\sec^2 x = \\sec x(\\sec x + \\tan x)\\).",
          "\\(\\dfrac{1}{u}\\dfrac{du}{dx} = \\dfrac{\\sec x(\\sec x + \\tan x)}{\\sec x + \\tan x}\\).",
        ],
        answer: "\\(\\sec x\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\dfrac{d}{dx}\\log(1 + e^x)\\).",
        steps: ["\\(\\dfrac{1}{1 + e^x}\\cdot e^x\\)."],
        answer: "\\(\\dfrac{e^x}{1 + e^x}\\)",
      },
      practiceSet: [
        {
          prompt: "Find \\(\\dfrac{d}{dx}\\log x^5\\), \\(x > 0\\).",
          answer: "\\(\\log x^5 = 5\\log x\\), so \\(\\dfrac{5}{x}\\)",
        },
        { prompt: "Find \\(\\dfrac{d}{dx}\\log(2x + 3)\\).", answer: "\\(\\dfrac{2}{2x + 3}\\)" },
      ],
      pyqExampleId: "0006d598-8d52-4f48-aee6-e5d5e95dcd2a",
      traps: [
        {
          title: "Derivative or integral?",
          body: "\\(\\log x\\) is what you get by integrating \\(\\dfrac{1}{x}\\), not by differentiating it. A statement that the derivative of \\(\\dfrac{1}{x}\\) is \\(\\log x\\) is false: the derivative is \\(-\\dfrac{1}{x^2}\\).",
        },
        {
          title: "The inside's derivative goes on top",
          body: "\\(\\dfrac{d}{dx}\\log(\\sin x) = \\dfrac{\\cos x}{\\sin x} = \\cot x\\), not \\(\\dfrac{1}{\\sin x}\\). Stopping at \\(\\dfrac{1}{u}\\) leaves out \\(\\dfrac{du}{dx}\\).",
        },
      ],
    },
  ],
};
