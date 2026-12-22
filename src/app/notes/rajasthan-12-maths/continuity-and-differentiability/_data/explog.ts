import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_CD_EXPLOG_NOTE: SubtopicNote = {
  subtopicName: "Derivatives of Exponential and Logarithmic Functions",
  title: "Exponential and Logarithmic Functions",
  oneLineDefinition:
    "eˣ is unchanged by differentiation and log x has derivative 1/x; with something inside, the chain rule adds its derivative, and a variable raised to a variable power is done by taking logs first.",
  whyItMatters:
    "4 questions. Three are one-mark very short answers: the derivative of e^(tan⁻¹x) (2025), of eˣ/sin x (2026) and of eˣ + e^(x²) + … + e^(x⁵) (2026). The fourth, a 2023 written answer, asks for the derivative of (log x)^(cos x). There both the base and the power change with x, so you take logs before you differentiate.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmcd-expchain",
      name: "Exponentials and logs with something inside",
      intuition:
        "eˣ is the function whose slope always equals its height. When the power is itself a function of x, the exponential stays as it is and the derivative of the power comes out in front. For a log, divide the derivative of the inside by the inside.",
      definition:
        "- \\(\\dfrac{d}{dx}e^x = e^x\\), and \\(\\dfrac{d}{dx}\\log x = \\dfrac{1}{x}\\) for \\(x > 0\\). Here log means the logarithm to base e.\n" +
        "- With an inside function u: \\(\\dfrac{d}{dx}e^{u} = e^{u}\\dfrac{du}{dx}\\) and \\(\\dfrac{d}{dx}\\log u = \\dfrac{1}{u}\\dfrac{du}{dx}\\).\n" +
        "- So \\(\\dfrac{d}{dx}e^{x^n} = n x^{n-1}e^{x^n}\\). In a sum, each term is differentiated on its own.\n" +
        "- A quotient needs \\(\\left(\\dfrac{u}{v}\\right)' = \\dfrac{u'v - uv'}{v^2}\\); take out a common factor such as \\(e^x\\) at the end.\n" +
        "- For a constant base \\(a > 0\\): \\(\\dfrac{d}{dx}a^x = a^x\\log a\\).",
      formula: {
        label: "e and log with an inside function",
        latex: "\\frac{d}{dx}e^{u} = e^{u}\\frac{du}{dx}, \\qquad \\frac{d}{dx}\\log u = \\frac{1}{u}\\frac{du}{dx}",
      },
      authoredExample: {
        prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(y = \\dfrac{\\log x}{e^{x}}\\), \\(x > 0\\).",
        steps: [
          "Quotient rule with \\(u = \\log x\\), \\(v = e^x\\): \\(\\dfrac{dy}{dx} = \\dfrac{\\dfrac{1}{x}\\cdot e^x - \\log x\\cdot e^x}{e^{2x}}\\).",
          "Take out \\(e^x\\): \\(\\dfrac{e^x\\left(\\dfrac{1}{x} - \\log x\\right)}{e^{2x}} = \\dfrac{\\dfrac{1}{x} - \\log x}{e^x}\\).",
          "Multiply top and bottom by x.",
        ],
        answer: "\\(\\dfrac{dy}{dx} = \\dfrac{1 - x\\log x}{x\\,e^x}\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\dfrac{d}{dx}e^{\\sqrt{x}}\\), \\(x > 0\\).",
        steps: ["\\(e^{\\sqrt{x}}\\cdot\\dfrac{1}{2\\sqrt{x}}\\)."],
        answer: "\\(\\dfrac{e^{\\sqrt{x}}}{2\\sqrt{x}}\\)",
      },
      practiceSet: [
        {
          prompt: "Find \\(\\dfrac{d}{dx}\\log(\\cos e^x)\\).",
          answer: "\\(\\dfrac{1}{\\cos e^x}\\cdot(-\\sin e^x)\\cdot e^x = -e^x\\tan e^x\\)",
        },
        { prompt: "Find \\(\\dfrac{d}{dx}\\left(x^2e^x\\right)\\).", answer: "\\(2xe^x + x^2e^x = e^x(x^2 + 2x)\\)" },
      ],
      pyqExampleId: "9b9cb4e3-ef4c-45e1-b430-39e6733e056b",
      traps: [
        {
          title: "The power rule on the wrong letter",
          body: "\\(\\dfrac{d}{dx}e^{x^6} = 6x^5e^{x^6}\\). The power rule acts on the \\(x^6\\) in the power, and the exponential stays whole. Writing \\(6e^{x^5}\\) moves the power to the wrong place.",
        },
        {
          title: "The order on top of the quotient rule",
          body: "The top of the quotient rule is \\(u'v - uv'\\), in that order. Swapping the two terms gives an answer of the right size with the wrong sign.",
        },
        {
          title: "Forgetting the inside of a log",
          body: "\\(\\dfrac{d}{dx}\\log(x^2 + 5) = \\dfrac{2x}{x^2 + 5}\\), not \\(\\dfrac{1}{x^2 + 5}\\). The derivative of the inside goes on top.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmcd-powerlog",
      name: "A variable raised to a variable power: take logs",
      intuition:
        "The power rule needs a fixed power, and the exponential rule needs a fixed base. When both the base and the power change with x, neither works. Taking the log of both sides brings the power down as a multiplier, and the product rule finishes the job.",
      definition:
        "- For \\(y = [u(x)]^{v(x)}\\) with \\(u > 0\\), take logs: \\(\\log y = v\\log u\\).\n" +
        "- Differentiate both sides with respect to x: \\(\\dfrac{1}{y}\\dfrac{dy}{dx} = v'\\log u + v\\cdot\\dfrac{u'}{u}\\).\n" +
        "- Multiply by y, and write y back in terms of x.\n" +
        "- The book calls this logarithmic differentiation. It also shortens long products and quotients.",
      formula: {
        label: "Logarithmic differentiation",
        latex: "\\frac{dy}{dx} = u^{v}\\left[v'\\log u + \\frac{v\\,u'}{u}\\right]",
      },
      authoredExample: {
        prompt: "Differentiate \\((\\sin x)^x\\), \\(0 < x < \\pi\\), with respect to x.",
        steps: [
          "Let \\(y = (\\sin x)^x\\). Then \\(\\log y = x\\log(\\sin x)\\).",
          "Differentiate: \\(\\dfrac{1}{y}\\dfrac{dy}{dx} = 1\\cdot\\log(\\sin x) + x\\cdot\\dfrac{\\cos x}{\\sin x}\\).",
          "So \\(\\dfrac{1}{y}\\dfrac{dy}{dx} = \\log(\\sin x) + x\\cot x\\).",
          "Multiply by y.",
        ],
        answer: "\\(\\dfrac{dy}{dx} = (\\sin x)^x\\left[\\log(\\sin x) + x\\cot x\\right]\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(y = x^x\\), \\(x > 0\\).",
        steps: ["\\(\\log y = x\\log x\\), so \\(\\dfrac{1}{y}\\dfrac{dy}{dx} = \\log x + 1\\)."],
        answer: "\\(x^x(1 + \\log x)\\)",
      },
      practiceSet: [
        {
          prompt: "Differentiate \\(x^{\\log x}\\), \\(x > 0\\).",
          answer: "\\(\\log y = (\\log x)^2\\), so \\(\\dfrac{dy}{dx} = x^{\\log x}\\cdot\\dfrac{2\\log x}{x}\\)",
        },
        {
          prompt: "Differentiate \\((1 + x)^x\\), \\(x > 0\\).",
          answer: "\\((1 + x)^x\\left[\\log(1 + x) + \\dfrac{x}{1 + x}\\right]\\)",
        },
      ],
      pyqExampleId: "44a5fdbe-847a-4a8b-b852-aff926463e06",
      traps: [
        {
          title: "The power rule on a variable power",
          body: "\\(\\dfrac{d}{dx}x^x\\) is not \\(x\\cdot x^{x - 1}\\). The power rule needs a fixed power, so take logs instead.",
        },
        {
          title: "Not multiplying back by y",
          body: "After differentiating, the left side is \\(\\dfrac{1}{y}\\dfrac{dy}{dx}\\). The answer is complete only after you multiply by y and write y in terms of x.",
        },
        {
          title: "The log of a log",
          body: "The derivative of \\(\\log(\\log x)\\) is \\(\\dfrac{1}{\\log x}\\cdot\\dfrac{1}{x} = \\dfrac{1}{x\\log x}\\). Writing \\(\\dfrac{1}{\\log x}\\) alone forgets the inside.",
        },
      ],
    },
  ],
};
