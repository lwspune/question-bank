import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_DF_LOG_NOTE: SubtopicNote = {
  subtopicName: "Logarithmic and Exponential Differentiation",
  title: "Logarithmic and Exponential Differentiation",
  oneLineDefinition:
    "Using log rules to simplify before differentiating, and taking logs when the variable is in both the base and the index.",
  whyItMatters:
    "10 questions, 6 of them in 2026. Apply the log rules first and the derivative becomes one or two simple fractions.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemdf-rules",
      name: "Break up the log first",
      intuition:
        "The log of a quotient is a difference, and the log of a root is half a log. After that every piece is \\(\\dfrac{u'}{u}\\). For other bases, change to base \\(e\\) first.",
      definition:
        "- \\(\\dfrac{d}{dx}\\log u=\\dfrac{u'}{u}\\) and \\(\\dfrac{d}{dx}\\log_ax=\\dfrac{1}{x\\log_ea}\\).\n" +
        "- \\(\\dfrac{d}{dx}a^x=a^x\\log_ea\\).\n" +
        "- \\(\\log\\dfrac{u}{v}=\\log u-\\log v\\) and \\(\\log\\sqrt u=\\dfrac12\\log u\\).\n" +
        "- \\(\\log_ay=x\\) means \\(y=a^x\\).",
      formula: {
        label: "Derivative of a log",
        latex: "\\dfrac{d}{dx}\\log_e u=\\dfrac{1}{u}\\cdot\\dfrac{du}{dx}",
      },
      authoredExample: {
        prompt: "\\(y=\\log\\dfrac{x^2}{(x+4)^3}\\) for \\(x>0\\). Find \\(\\dfrac{dy}{dx}\\).",
        steps: [
          "\\(y=2\\log x-3\\log(x+4)\\).",
          "\\(\\dfrac{dy}{dx}=\\dfrac2x-\\dfrac{3}{x+4}\\).",
          "Join: \\(\\dfrac{2(x+4)-3x}{x(x+4)}\\).",
        ],
        answer: "\\(\\dfrac{8-x}{x(x+4)}\\)",
      },
      selfCheckExample: {
        prompt: "\\(y=5^x+\\log_5x\\). Find \\(\\dfrac{dy}{dx}\\).",
        steps: [
          "\\(5^x\\) gives \\(5^x\\log_e5\\).",
          "\\(\\log_5x=\\dfrac{\\log_ex}{\\log_e5}\\).",
        ],
        answer: "\\(5^x\\log_e5+\\dfrac{1}{x\\log_e5}\\)",
      },
      practiceSet: [
        { prompt: "\\(\\dfrac{d}{dx}\\log_2x\\)?", answer: "\\(\\dfrac{1}{x\\log_e2}\\)" },
        { prompt: "\\(\\dfrac{d}{dx}\\log(\\sec x)\\)?", answer: "\\(\\tan x\\)" },
        { prompt: "\\(\\dfrac{d}{dx}3^{2x}\\)?", answer: "\\(2\\cdot3^{2x}\\log_e3\\)" },
        { prompt: "\\(\\dfrac{d}{dx}\\log(\\log x)\\)?", answer: "\\(\\dfrac{1}{x\\log x}\\)" },
      ],
      pyqExampleId: "602af637-28c8-4b0e-9b58-0c8a184c6eb2",
      traps: [
        {
          title: "\\(\\log_ea\\) goes up or down",
          body: "\\(a^x\\) is multiplied by \\(\\log_ea\\). \\(\\log_ax\\) is divided by it. Mixing them up gives another printed option.",
        },
        {
          title: "Use the point to find x",
          body: "If you are told \\(y=3\\log_e2\\), write it as \\(\\log_e8\\) and compare the two logs. Then you have \\(x\\) before you differentiate.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kemdf-take-logs",
      name: "Taking logs when x is in the index",
      intuition:
        "\\(x^x\\) is neither a power nor an exponential, because both the base and the index change. Taking logs brings the index down, and the product rule does the rest.",
      definition:
        "- If \\(y=u^v\\), then \\(\\log y=v\\log u\\) and \\(\\dfrac{y'}{y}=v'\\log u+\\dfrac{v\\,u'}{u}\\).\n" +
        "- \\(\\dfrac{d}{dx}x^x=x^x(1+\\log x)\\).\n" +
        "- In an equation such as \\(x^y=e^x\\), take logs and solve for \\(y\\) first.",
      formula: {
        label: "Variable base and index",
        latex: "y=u^v\\ \\Rightarrow\\ \\dfrac{dy}{dx}=y\\left(v'\\log u+\\dfrac{v\\,u'}{u}\\right)",
      },
      authoredExample: {
        prompt: "\\(y=x^{\\cos x}\\). Find \\(\\dfrac{dy}{dx}\\) at \\(x=\\pi\\).",
        steps: [
          "\\(\\log y=\\cos x\\log x\\), so \\(\\dfrac{y'}{y}=-\\sin x\\log x+\\dfrac{\\cos x}{x}\\).",
          "At \\(\\pi\\): \\(\\dfrac{y'}{y}=0-\\dfrac1\\pi\\) and \\(y=\\pi^{-1}\\).",
        ],
        answer: "\\(-\\dfrac{1}{\\pi^2}\\)",
      },
      selfCheckExample: {
        prompt: "\\(x^y=e^{2x}\\). Find \\(\\dfrac{dy}{dx}\\) at \\(x=e^2\\).",
        steps: [
          "\\(y\\log x=2x\\), so \\(y=\\dfrac{2x}{\\log x}\\).",
          "\\(\\dfrac{dy}{dx}=\\dfrac{2(\\log x-1)}{(\\log x)^2}\\), and \\(\\log x=2\\).",
        ],
        answer: "\\(\\dfrac12\\)",
      },
      practiceSet: [
        { prompt: "Derivative of \\(x^x\\) at 1?", answer: "1" },
        { prompt: "Derivative of \\(x^x\\) at \\(e\\)?", answer: "\\(2e^e\\)" },
        { prompt: "\\(y=(\\cos x)^x\\). \\(\\dfrac{dy}{dx}\\) at 0?", answer: "0" },
        { prompt: "\\(e^{y/x}=x^2\\), \\(x>0\\). \\(\\dfrac{dy}{dx}\\)?", answer: "\\(2\\log x+2\\)", method: "\\(y=2x\\log x\\)" },
      ],
      pyqExampleId: "ce17b6f7-1dee-435d-bd3c-2612f2eea7be",
      traps: [
        {
          title: "Four functions, four rules",
          body: "\\(3^x\\), \\(e^x\\), \\(x^x\\) and \\(x^3\\) look alike but have different derivatives. KEAM has put all four into one sum. Differentiate them one at a time.",
        },
        {
          title: "Multiply back by \\(y\\)",
          body: "The log gives \\(\\dfrac{y'}{y}\\). Unless the question asks for exactly that, multiply by the value of \\(y\\) at the point.",
        },
      ],
    },
  ],
};
