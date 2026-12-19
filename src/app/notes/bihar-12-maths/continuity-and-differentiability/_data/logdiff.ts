import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_CD_LOGDIFF_NOTE: SubtopicNote = {
  subtopicName: "Logarithmic Differentiation",
  title: "Logarithmic Differentiation",
  oneLineDefinition:
    "When a variable is raised to a variable power, take logs first so the power comes down, then differentiate.",
  whyItMatters:
    "7 questions: 2 in 2023, 2 in 2024 and 3 in 2026, including all three 5-mark answers of this chapter. x^x (2026) is the only MCQ. x^(sin x), (sin x)^(cos x) and x^(sin y) = y^(sin x) are 2-mark answers; (sin x)^(cos x) + (cos x)^(sin x), (sin y)^x = (cos x)^y and x^y + y^x = 1 are the 5-mark ones.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmcd-power",
      name: "A function raised to a function",
      intuition:
        "Neither the power rule (fixed power) nor the exponential rule (fixed base) fits uᵛ when both change. Taking logs turns the power into a product, which the product rule handles.",
      definition:
        "- For \\(y = u^v\\): \\(\\log y = v\\log u\\).\n" +
        "- Differentiate: \\(\\dfrac{1}{y}\\dfrac{dy}{dx} = v'\\log u + v\\,\\dfrac{u'}{u}\\).\n" +
        "- Multiply back by y: \\(\\dfrac{dy}{dx} = u^v\\left(v'\\log u + \\dfrac{v\\,u'}{u}\\right)\\).\n" +
        "- For a sum \\(u^v + p^q\\), never take the log of the sum: call each term a new letter and differentiate each with its own log.",
      formula: {
        label: "Variable base, variable power",
        latex: "\\frac{d}{dx}u^v = u^v\\left(v'\\log u + \\frac{v\\,u'}{u}\\right)",
      },
      authoredExample: {
        prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(y = (\\log x)^x\\).",
        steps: [
          "\\(\\log y = x\\log(\\log x)\\).",
          "\\(\\dfrac{1}{y}\\dfrac{dy}{dx} = \\log(\\log x) + x\\cdot\\dfrac{1}{\\log x}\\cdot\\dfrac{1}{x}\\).",
          "\\(\\dfrac{dy}{dx} = (\\log x)^x\\left[\\log(\\log x) + \\dfrac{1}{\\log x}\\right]\\).",
        ],
        answer: "\\((\\log x)^x\\left[\\log(\\log x) + \\dfrac{1}{\\log x}\\right]\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(y = x^{1/x}\\).",
        steps: ["\\(\\log y = \\dfrac{\\log x}{x}\\), so \\(\\dfrac{1}{y}\\dfrac{dy}{dx} = \\dfrac{1 - \\log x}{x^2}\\)."],
        answer: "\\(x^{1/x}\\,\\dfrac{1 - \\log x}{x^2}\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(y = x^x + 2^x\\).", answer: "\\(x^x(1 + \\log x) + 2^x\\log 2\\)" },
        {
          prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(y = (1 + x)^x\\).",
          answer: "\\((1 + x)^x\\left[\\log(1 + x) + \\dfrac{x}{1 + x}\\right]\\)",
        },
      ],
      pyqExampleId: "ea572616-ec6e-4f59-9329-1ad6e6bd060a",
      traps: [
        {
          title: "Using the power rule on a variable power",
          body: "\\(\\dfrac{d}{dx}x^x\\) is not \\(x \\cdot x^{x-1}\\). That rule needs a fixed power; the answer is \\(x^x(1 + \\log x)\\).",
        },
        {
          title: "Taking the log of a sum",
          body: "\\(\\log(u + v) \\neq \\log u + \\log v\\). For \\(y = u + v\\), find \\(\\dfrac{du}{dx}\\) and \\(\\dfrac{dv}{dx}\\) separately and add.",
        },
        {
          title: "Not multiplying back by y",
          body: "Differentiating \\(\\log y\\) gives \\(\\dfrac{1}{y}\\dfrac{dy}{dx}\\). The answer is that bracket times y, written out in x.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmcd-logimplicit",
      name: "Taking logs of an equation in x and y",
      intuition:
        "When both sides of an equation are powers, logs bring both powers down. What is left is an implicit equation, differentiated with the product rule on each side.",
      definition:
        "- Take logs of both sides: \\((\\sin y)^x = (\\cos x)^y\\) becomes \\(x\\log\\sin y = y\\log\\cos x\\).\n" +
        "- Differentiate both sides; each side is a product, and every y term carries \\(\\dfrac{dy}{dx}\\).\n" +
        "- Collect the \\(\\dfrac{dy}{dx}\\) terms on one side and divide.\n" +
        "- For a sum such as \\(x^y + y^x = 1\\): put \\(u = x^y\\), \\(v = y^x\\), so \\(\\dfrac{du}{dx} + \\dfrac{dv}{dx} = 0\\), and find each by logs.",
      formula: {
        label: "Bringing the power down",
        latex: "\\log(u^v) = v\\log u",
      },
      authoredExample: {
        prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(x^y = e^{x - y}\\).",
        steps: [
          "Logs: \\(y\\log x = x - y\\), so \\(y(1 + \\log x) = x\\) and \\(y = \\dfrac{x}{1 + \\log x}\\).",
          "Quotient rule: \\(\\dfrac{dy}{dx} = \\dfrac{(1 + \\log x) - x\\cdot\\frac{1}{x}}{(1 + \\log x)^2}\\).",
        ],
        answer: "\\(\\dfrac{\\log x}{(1 + \\log x)^2}\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(y = x^y\\).",
        steps: ["\\(\\log y = y\\log x\\): \\(\\dfrac{1}{y}\\dfrac{dy}{dx} = \\dfrac{dy}{dx}\\log x + \\dfrac{y}{x}\\)."],
        answer: "\\(\\dfrac{y^2}{x(1 - y\\log x)}\\)",
      },
      practiceSet: [
        {
          prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(x^y \\cdot y^x = 1\\).",
          answer: "\\(-\\dfrac{\\frac{y}{x} + \\log y}{\\log x + \\frac{x}{y}}\\)",
        },
        { prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(e^y = x^x\\).", answer: "\\(1 + \\log x\\)" },
      ],
      pyqExampleId: "9907b6dd-ac5b-4367-929c-4aedbe7ff1d3",
      traps: [
        {
          title: "The product rule on only one side",
          body: "In \\(x\\log\\sin y = y\\log\\cos x\\) both sides are products. Each needs the product rule.",
        },
        {
          title: "Logs of x^y + y^x",
          body: "\\(\\log(x^y + y^x)\\) does not split. Treat the two terms separately and add their derivatives.",
        },
        {
          title: "Dropping a dy/dx",
          body: "\\(\\dfrac{d}{dx}\\log\\sin y = \\cot y\\dfrac{dy}{dx}\\). Missing that factor makes the dy/dx terms impossible to collect.",
        },
      ],
    },
  ],
};
