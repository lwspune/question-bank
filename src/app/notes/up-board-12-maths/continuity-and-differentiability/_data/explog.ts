import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_CD_EXPLOG_NOTE: SubtopicNote = {
  subtopicName: "Derivatives of Exponential and Logarithmic Functions",
  title: "Derivatives of Exponential and Logarithmic Functions",
  oneLineDefinition:
    "eˣ is its own derivative and log x has derivative 1/x; inside a chain rule these give eᵘ·u′ and u′/u.",
  whyItMatters:
    "2 short questions: log(tan x) in 2024 and log(log x) in 2026. Both are one line of the chain rule with the derivative of log, and the same rule is the first step of every logarithmic differentiation on the next page.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmcd-explog",
      name: "Derivatives of eˣ, aˣ and log x",
      intuition:
        "The exponential function grows at a rate equal to its own size, so it is its own derivative. The logarithm undoes it, so its rate is the reciprocal, 1/x. With a function inside, the chain rule multiplies by the inside's derivative: the log of anything differentiates to its derivative over itself.",
      definition:
        "- \\(\\dfrac{d}{dx}e^{x} = e^{x}\\); \\(\\dfrac{d}{dx}a^{x} = a^{x}\\log a\\).\n" +
        "- \\(\\dfrac{d}{dx}\\log x = \\dfrac{1}{x}\\) for \\(x > 0\\) (log means base e).\n" +
        "- Chain rule: \\(\\dfrac{d}{dx}e^{u} = e^{u}u'\\); \\(\\dfrac{d}{dx}\\log u = \\dfrac{u'}{u}\\).\n" +
        "- \\(\\dfrac{d}{dx}\\log(\\sin x) = \\cot x\\); \\(\\dfrac{d}{dx}\\log(\\cos x) = -\\tan x\\).",
      formula: {
        label: "Log of a function",
        latex: "\\frac{d}{dx}\\log u = \\frac{u'}{u}, \\qquad \\frac{d}{dx}e^{u} = e^{u}\\,u'",
      },
      authoredExample: {
        prompt: "Differentiate \\(\\log(\\sin x)\\).",
        steps: ["\\(\\dfrac{\\cos x}{\\sin x}\\)."],
        answer: "cot x",
      },
      selfCheckExample: {
        prompt: "Differentiate \\(\\log(x^2 + 1)\\).",
        steps: ["\\(\\dfrac{2x}{x^2 + 1}\\)."],
        answer: "2x/(x² + 1)",
      },
      practiceSet: [
        { prompt: "Differentiate e^(sin x).", answer: "cos x · e^(sin x)" },
        { prompt: "Differentiate 2ˣ.", answer: "2ˣ log 2" },
      ],
      pyqExampleId: "6238ac1c-7b33-4eb0-bda4-bcefb777075c",
      traps: [
        {
          title: "d/dx log u = 1/u",
          body: "That forgets the chain rule. Divide the derivative of the inside by the inside: u′/u.",
        },
      ],
    },
  ],
};
