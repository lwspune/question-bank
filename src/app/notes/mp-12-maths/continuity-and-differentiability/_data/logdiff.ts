import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_CD_LOGDIFF_NOTE: SubtopicNote = {
  subtopicName: "Logarithmic Differentiation",
  title: "Logarithmic Differentiation",
  oneLineDefinition:
    "When x is in both the base and the power, or a function is a long product or quotient, take logs first and then differentiate.",
  whyItMatters:
    "1 question so far: differentiate xˣ with respect to x (2023, a written answer). It is the shortest case of the method, and the same three steps (take logs, differentiate, multiply back by y) carry every longer function of this kind.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmcd-logdiff",
      name: "Taking logs before differentiating",
      intuition:
        "When x is in both the base and the power, neither the power rule nor the exponential rule applies. Taking logs brings the power down as a factor, and the product rule does the rest. The same move turns a long product or quotient into a sum.",
      definition:
        "- For \\(y = [u(x)]^{v(x)}\\) with \\(u(x) > 0\\), take logs to base e: \\(\\log y = v\\log u\\).\n" +
        "- Differentiate both sides: \\(\\dfrac{1}{y}\\dfrac{dy}{dx} = v\\cdot\\dfrac{1}{u}\\dfrac{du}{dx} + \\log u\\cdot\\dfrac{dv}{dx}\\).\n" +
        "- Multiply by y and write y back in terms of x.\n" +
        "- For a product or quotient of many factors, logs turn it into a sum and difference of logs.\n" +
        "- For a sum such as \\(x^{\\sin x} + (\\cos x)^x\\), never take the log of the sum: call the terms u and v, differentiate each by logs, then add.",
      formula: {
        label: "Logarithmic differentiation",
        latex: "\\frac{dy}{dx} = y\\left[\\frac{v(x)}{u(x)}\\,u'(x) + v'(x)\\log u(x)\\right]",
      },
      authoredExample: {
        prompt:
          "Find \\(\\dfrac{dy}{dx}\\) if \\(y = \\dfrac{(x + 1)^2(x - 2)^3}{x + 3}\\), \\(x > 2\\).",
        steps: [
          "Take logs: \\(\\log y = 2\\log(x + 1) + 3\\log(x - 2) - \\log(x + 3)\\).",
          "Differentiate: \\(\\dfrac{1}{y}\\dfrac{dy}{dx} = \\dfrac{2}{x + 1} + \\dfrac{3}{x - 2} - \\dfrac{1}{x + 3}\\).",
          "Multiply both sides by y.",
        ],
        answer:
          "\\(\\dfrac{dy}{dx} = \\dfrac{(x + 1)^2(x - 2)^3}{x + 3}\\left[\\dfrac{2}{x + 1} + \\dfrac{3}{x - 2} - \\dfrac{1}{x + 3}\\right]\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(y = (\\sin x)^x\\), \\(0 < x < \\pi\\).",
        steps: ["\\(\\log y = x\\log\\sin x\\), so \\(\\dfrac{1}{y}\\dfrac{dy}{dx} = \\log\\sin x + x\\cot x\\)."],
        answer: "\\(\\dfrac{dy}{dx} = (\\sin x)^x(\\log\\sin x + x\\cot x)\\)",
      },
      practiceSet: [
        {
          prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(y = x^{\\cos x}\\), \\(x > 0\\).",
          answer: "\\(x^{\\cos x}\\left(\\dfrac{\\cos x}{x} - \\sin x\\log x\\right)\\)",
        },
        {
          prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(y = (x^2 + 1)^x\\).",
          answer: "\\((x^2 + 1)^x\\left[\\log(x^2 + 1) + \\dfrac{2x^2}{x^2 + 1}\\right]\\)",
        },
      ],
      pyqExampleId: "51862ee8-9880-403f-9720-0f010e9491b9",
      traps: [
        {
          title: "The power rule on a variable power",
          body: "\\(\\dfrac{d}{dx}x^{\\tan x}\\) is not \\(\\tan x\\cdot x^{\\tan x - 1}\\). That rule needs a fixed power; take logs instead.",
        },
        {
          title: "Not multiplying back by y",
          body: "\\(\\dfrac{1}{y}\\dfrac{dy}{dx} = \\ldots\\) is not the answer. Multiply by y and write y in terms of x.",
        },
        {
          title: "The log of a sum",
          body: "\\(\\log(u + v)\\) is not \\(\\log u + \\log v\\). For a sum of two powers, differentiate each term separately and add.",
        },
      ],
    },
  ],
};
