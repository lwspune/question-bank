import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_DE_SEPARABLE_NOTE: SubtopicNote = {
  subtopicName: "Variables Separable",
  title: "Variables Separable",
  oneLineDefinition:
    "When dy/dx is a function of x times a function of y, move every y to one side and every x to the other, then integrate both sides.",
  whyItMatters:
    "13 questions, the most in this chapter: 5 in 2023, 4 in 2024, 1 in 2025 and 3 in 2026, eight MCQs and five 2-mark answers. dy/dx = e^(x+y) alone was set four times (a 2024 MCQ and 2-mark answer, a 2025 2-mark answer, a 2026 MCQ), always with the answer eˣ + e⁻ʸ = c.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmde-separate",
      name: "Already separated: integrate term by term",
      intuition:
        "If each term holds only x with dx or only y with dy, the work is done: integrate each term and put one constant on the right.",
      definition:
        "- \\(f(x)\\,dx + g(y)\\,dy = 0 \\Rightarrow \\int f(x)\\,dx + \\int g(y)\\,dy = c\\).\n" +
        "- \\(\\int e^{ax}\\,dx = \\dfrac{1}{a}e^{ax}\\) and \\(\\int x^n\\,dx = \\dfrac{x^{n+1}}{n + 1}\\).\n" +
        "- A constant multiple can be absorbed: \\(\\dfrac{x^3}{3} + \\dfrac{y^3}{3} = c\\) is the same as \\(x^3 + y^3 = k\\).",
      formula: {
        label: "Separated form",
        latex: "f(x)\\,dx + g(y)\\,dy = 0 \\;\\Rightarrow\\; \\int f(x)\\,dx + \\int g(y)\\,dy = c",
      },
      authoredExample: {
        prompt: "Solve \\(\\cos x\\,dx + e^{2y}\\,dy = 0\\).",
        steps: [
          "\\(\\int \\cos x\\,dx = \\sin x\\), \\(\\int e^{2y}\\,dy = \\dfrac{1}{2}e^{2y}\\).",
          "Add and set equal to a constant.",
        ],
        answer: "\\(\\sin x + \\dfrac{1}{2}e^{2y} = c\\)",
      },
      selfCheckExample: {
        prompt: "Solve \\(x\\,dx + y\\,dy = 0\\).",
        steps: ["\\(\\dfrac{x^2}{2} + \\dfrac{y^2}{2} = c\\)."],
        answer: "\\(x^2 + y^2 = k\\)",
      },
      practiceSet: [
        { prompt: "Solve \\(\\dfrac{dy}{dx} = \\dfrac{x}{y}\\).", answer: "\\(y^2 - x^2 = k\\)" },
        { prompt: "Solve \\(\\sin x\\,dx + dy = 0\\).", answer: "\\(y = \\cos x + c\\)" },
      ],
      pyqExampleId: "b0ddbb85-4860-4e76-b93c-afc0d44afb90",
      traps: [
        {
          title: "Dropping the 1/a",
          body: "\\(\\int e^{3x}\\,dx = \\dfrac{1}{3}e^{3x}\\). The option \\(e^{3x} + e^{4y} = k\\) forgets both fractions, and they cannot be absorbed into k because they differ.",
        },
        {
          title: "Logs added into a sum",
          body: "\\(\\log x + \\log y = \\log k\\) gives \\(\\log(xy) = \\log k\\), so \\(xy = k\\), not \\(x + y = k\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmde-exponent",
      name: "Splitting an exponential",
      intuition:
        "e to a sum is a product: eˣ⁺ʸ = eˣ · eʸ. Once it is a product, divide by the y factor and the variables separate.",
      definition:
        "- \\(e^{ax + by} = e^{ax}e^{by}\\), so \\(\\dfrac{dy}{dx} = e^{ax + by}\\) gives \\(e^{-by}\\,dy = e^{ax}\\,dx\\).\n" +
        "- \\(\\int e^{-y}\\,dy = -e^{-y}\\): keep the minus sign.\n" +
        "- If the equation is given as \\(\\log\\left(\\dfrac{dy}{dx}\\right) = \\ldots\\), take e of both sides first.",
      formula: {
        label: "Exponential of a sum",
        latex: "\\frac{dy}{dx} = e^{x + y} \\;\\Rightarrow\\; e^{x} + e^{-y} = c",
      },
      authoredExample: {
        prompt: "Solve \\(\\dfrac{dy}{dx} = e^{x - y}\\).",
        steps: [
          "\\(\\dfrac{dy}{dx} = e^x e^{-y}\\), so \\(e^{y}\\,dy = e^x\\,dx\\).",
          "Integrate both sides: \\(e^y = e^x + c\\).",
        ],
        answer: "\\(e^y = e^x + c\\)",
      },
      selfCheckExample: {
        prompt: "Solve \\(\\dfrac{dy}{dx} = e^{2x}e^{y}\\).",
        steps: ["\\(e^{-y}\\,dy = e^{2x}\\,dx\\), so \\(-e^{-y} = \\dfrac{1}{2}e^{2x} + c\\)."],
        answer: "\\(\\dfrac{1}{2}e^{2x} + e^{-y} = k\\)",
      },
      practiceSet: [
        { prompt: "Solve \\(\\dfrac{dy}{dx} = 2^{x + y}\\).", answer: "\\(2^x + 2^{-y} = k\\)" },
        { prompt: "Solve \\(\\dfrac{dy}{dx} = e^{3x - 2y}\\).", answer: "\\(3e^{2y} = 2e^{3x} + k\\)" },
      ],
      pyqExampleId: "5d40c258-db12-458d-b267-aa70a1e3254d",
      traps: [
        {
          title: "eˣ + eʸ = c",
          body: "Moving \\(e^y\\) across divides by it, which leaves \\(e^{-y}\\). The option \\(e^x + e^y = c\\) is printed both times this equation came as an MCQ.",
        },
        {
          title: "Losing the minus from the integral",
          body: "\\(\\int e^{-y}\\,dy = -e^{-y}\\). Then \\(-e^{-y} = e^x + c_1\\) becomes \\(e^x + e^{-y} = c\\), with the constant renamed.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmde-logform",
      name: "Answers through logarithms",
      intuition:
        "Separating y gives dy/y, which integrates to log y. Write the constant as log C too, and the logs combine into one clean equation.",
      definition:
        "- \\(\\int \\dfrac{dy}{y} = \\log|y|\\), \\(\\int \\tan y\\,dy = -\\log|\\cos y|\\), \\(\\int \\cot y\\,dy = \\log|\\sin y|\\).\n" +
        "- Write the constant as \\(\\log C\\), then combine: \\(\\log y = 2\\log x + \\log C \\Rightarrow y = Cx^2\\).\n" +
        "- Factor y out first if it is spread over terms: \\(x\\dfrac{dy}{dx} - y = 2x^2y\\) is \\(x\\dfrac{dy}{dx} = y(1 + 2x^2)\\).",
      formula: {
        label: "Logarithmic integral",
        latex: "\\int \\frac{dy}{y} = \\log|y| + c",
      },
      authoredExample: {
        prompt: "Solve \\(x\\dfrac{dy}{dx} = 3y\\).",
        steps: [
          "\\(\\dfrac{dy}{y} = \\dfrac{3\\,dx}{x}\\).",
          "\\(\\log|y| = 3\\log|x| + \\log C = \\log|Cx^3|\\).",
        ],
        answer: "\\(y = Cx^3\\)",
      },
      selfCheckExample: {
        prompt: "Solve \\(\\dfrac{dy}{dx} = -\\dfrac{y}{x}\\).",
        steps: ["\\(\\log y = -\\log x + \\log C\\)."],
        answer: "\\(xy = C\\)",
      },
      practiceSet: [
        { prompt: "Solve \\(\\dfrac{dy}{dx} = y\\cos x\\).", answer: "\\(y = Ce^{\\sin x}\\)" },
        { prompt: "Solve \\(\\dfrac{dy}{dx} = y\\tan x\\).", answer: "\\(y = C\\sec x\\)" },
      ],
      pyqExampleId: "840a6038-fd9e-4ac4-ac93-a6f69ee7f316",
      traps: [
        {
          title: "Integral of tan y",
          body: "\\(\\int \\tan y\\,dy = -\\log|\\cos y|\\), so \\(x\\dfrac{dy}{dx} = \\cot y\\) gives \\(x\\cos y = k\\). Using \\(+\\log|\\cos y|\\) gives the printed option \\(x\\sec y = k\\).",
        },
        {
          title: "Plain c next to logs",
          body: "\\(\\log y = \\log x + c\\) is correct but leaves \\(y = e^c x\\). Writing \\(\\log C\\) at once gives \\(y = Cx\\) in one step.",
        },
      ],
    },
  ],
};
