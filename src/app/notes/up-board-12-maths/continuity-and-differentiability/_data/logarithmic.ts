import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_CD_LOGARITHMIC_NOTE: SubtopicNote = {
  subtopicName: "Logarithmic Differentiation",
  title: "Logarithmic Differentiation",
  oneLineDefinition:
    "For a variable raised to a variable power, take logs first: log y = v log u turns the power into a product that the product rule can handle.",
  whyItMatters:
    "18 questions: 3 in 2023, 9 in 2024, 5 in 2025 and 1 in 2026. Fourteen differentiate a function with a variable power, often a sum of two: xˣ alone came twice in 2024, (cos x)^(tan x) + xˣ in 2023 and 2024, and x to the power xˣ twice in 2023. Four are implicit: xʸ = e^(x − y) and (cos x)ʸ = (cos y)ˣ in 2024, and the infinite tower x^x^x… twice in 2025.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmcd-power",
      name: "Functions like uᵛ and sums of them",
      intuition:
        "Neither the power rule (fixed power) nor the exponential rule (fixed base) fits xˣ, because both base and power move. Taking logs brings the power down in front, and then it is an ordinary product. For a sum of two such terms, take each term separately: the log of a sum does not split.",
      definition:
        "- For \\(y = u^{v}\\) (u, v functions of x, u > 0): \\(\\log y = v\\log u\\).\n" +
        "- Differentiate: \\(\\dfrac{1}{y}\\dfrac{dy}{dx} = v'\\log u + v\\dfrac{u'}{u}\\), so \\(\\dfrac{dy}{dx} = u^{v}\\left(v'\\log u + \\dfrac{vu'}{u}\\right)\\).\n" +
        "- \\(\\dfrac{d}{dx}x^{x} = x^{x}(1 + \\log x)\\).\n" +
        "- **Sums:** for \\(y = u^{v} + p^{q}\\), put \\(y = A + B\\), find \\(\\dfrac{dA}{dx}\\) and \\(\\dfrac{dB}{dx}\\) separately by logs, then add.\n" +
        "- **Towers** like \\(x^{x^{x}}\\): \\(\\log y = x^{x}\\log x\\); differentiate \\(x^{x}\\) by the rule above inside the product rule.",
      formula: {
        label: "Variable to a variable power",
        latex: "y = u^{v} \\;\\Rightarrow\\; \\frac{dy}{dx} = u^{v}\\left(v'\\log u + \\frac{v\\,u'}{u}\\right)",
      },
      authoredExample: {
        prompt: "Differentiate \\(y = (\\sin x)^{x}\\).",
        steps: [
          "\\(\\log y = x\\log\\sin x\\).",
          "\\(\\dfrac{1}{y}\\dfrac{dy}{dx} = \\log\\sin x + x\\cot x\\).",
        ],
        answer: "(sin x)ˣ (log sin x + x cot x)",
      },
      selfCheckExample: {
        prompt: "Differentiate \\(y = x^{2x}\\).",
        steps: ["\\(\\log y = 2x\\log x\\); \\(\\dfrac{1}{y}\\dfrac{dy}{dx} = 2\\log x + 2\\)."],
        answer: "2x^(2x)(1 + log x)",
      },
      practiceSet: [
        { prompt: "Differentiate (log x)ˣ.", answer: "(log x)ˣ (log log x + 1/log x)" },
        { prompt: "Why can't log(A + B) be split for y = xˣ + (sin x)ˣ?", answer: "log(A + B) ≠ log A + log B; differentiate each term by logs separately" },
      ],
      pyqExampleId: "f30203f9-93c1-4490-8eca-80e4b8c232d6",
      traps: [
        {
          title: "Taking the log of a sum",
          body: "log(xˣ + (cos x)^(tan x)) cannot be simplified. Name the two terms A and B and take logs of each one.",
        },
        {
          title: "Dropping y at the end",
          body: "Logs give (1/y)·dy/dx. Multiply back by y, written out in x, for the final answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmcd-logimplicit",
      name: "Logs with implicit equations and infinite towers",
      intuition:
        "When x and y both appear in powers, take logs of both sides to bring the powers down, then differentiate implicitly. An infinite tower x^x^x… contains itself in its own power, so y = x^y, which is an ordinary implicit equation.",
      definition:
        "- \\(x^{y} = e^{x - y}\\): logs give \\(y\\log x = x - y\\), so \\(y = \\dfrac{x}{1 + \\log x}\\), then differentiate.\n" +
        "- \\((\\cos x)^{y} = (\\cos y)^{x}\\): logs give \\(y\\log\\cos x = x\\log\\cos y\\); differentiate both sides implicitly and collect \\(\\dfrac{dy}{dx}\\).\n" +
        "- **Infinite tower:** \\(y = x^{y}\\), so \\(\\log y = y\\log x\\). Differentiating: \\(\\dfrac{1}{y}y' = y'\\log x + \\dfrac{y}{x}\\), so \\(x\\,y' = \\dfrac{y^2}{1 - y\\log x}\\).",
      formula: {
        label: "Infinite tower",
        latex: "y = x^{x^{x^{\\cdots}}} \\;\\Rightarrow\\; y = x^{y} \\;\\Rightarrow\\; \\log y = y\\log x",
      },
      authoredExample: {
        prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(x^{y} = y^{x}\\).",
        steps: [
          "\\(y\\log x = x\\log y\\).",
          "\\(y'\\log x + \\dfrac{y}{x} = \\log y + \\dfrac{x}{y}y'\\).",
          "\\(y'\\left(\\log x - \\dfrac{x}{y}\\right) = \\log y - \\dfrac{y}{x}\\).",
        ],
        answer: "dy/dx = (log y − y/x)/(log x − x/y)",
      },
      selfCheckExample: {
        prompt: "For \\(y = \\sqrt{x + \\sqrt{x + \\sqrt{x + \\cdots}}}\\), what equation does y satisfy?",
        steps: ["The expression under the first root contains y again."],
        answer: "y² = x + y",
      },
      practiceSet: [
        { prompt: "From y² = x + y, find dy/dx.", answer: "1/(2y − 1)" },
      ],
      pyqExampleId: "a6483c85-6597-43c5-8322-7697b194d016",
      traps: [
        {
          title: "Expanding the tower",
          body: "Do not try to differentiate x^x^x… term by term. Replace the tail by y and work with y = xʸ.",
        },
      ],
    },
  ],
};
