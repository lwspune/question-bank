import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_CD_LOGDIFF_NOTE: SubtopicNote = {
  subtopicName: "Logarithmic Differentiation",
  title: "Logarithmic Differentiation",
  oneLineDefinition:
    "When x sits in both the base and the power, take logs of both sides first, differentiate, and multiply back by y.",
  whyItMatters:
    "2 questions, both 3-mark written answers with a variable power: (log x) raised to cos x (2024) and x raised to sin x (2026 Exam 1). The three steps, take logs, differentiate with the product rule, multiply back by y, carry every question of this kind.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kamcd-logdiff",
      name: "Taking logs to bring a variable power down",
      intuition:
        "With x in both the base and the power, the power rule fails (the power is not fixed) and the exponential rule fails (the base is not fixed). Taking logs turns the power into an ordinary factor in front, and then the product rule finishes the job.",
      definition:
        "- For \\(y = [u(x)]^{v(x)}\\) with \\(u(x) > 0\\), take logs: \\(\\log y = v\\log u\\).\n" +
        "- Differentiate both sides with respect to x: the left side gives \\(\\dfrac{1}{y}\\dfrac{dy}{dx}\\), the right side needs the product rule.\n" +
        "- Multiply by y and write y back in terms of x.\n" +
        "- Logs also turn a long product or quotient into a sum and difference of logs, which is quicker than the product rule many times over.\n" +
        "- For a sum of such terms, never take the log of the whole sum. Call each term u and v, differentiate each by logs, and add.",
      formula: {
        label: "Logarithmic differentiation",
        latex: "\\frac{dy}{dx} = y\\left[\\frac{v}{u}\\,\\frac{du}{dx} + \\log u\\,\\frac{dv}{dx}\\right]",
      },
      authoredExample: {
        prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(y = x^{\\log x}\\), \\(x > 0\\).",
        steps: [
          "Take logs: \\(\\log y = \\log x\\cdot\\log x = (\\log x)^2\\).",
          "Differentiate: \\(\\dfrac{1}{y}\\dfrac{dy}{dx} = 2\\log x\\cdot\\dfrac{1}{x}\\).",
          "Multiply by y: \\(\\dfrac{dy}{dx} = x^{\\log x}\\cdot\\dfrac{2\\log x}{x}\\).",
        ],
        answer: "\\(\\dfrac{dy}{dx} = 2x^{\\log x - 1}\\log x\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(y = x^{x^2}\\), \\(x > 0\\).",
        steps: ["\\(\\log y = x^2\\log x\\), so \\(\\dfrac{1}{y}\\dfrac{dy}{dx} = 2x\\log x + x\\)."],
        answer: "\\(\\dfrac{dy}{dx} = x^{x^2 + 1}(2\\log x + 1)\\)",
      },
      practiceSet: [
        {
          prompt: "Differentiate \\((x - 1)(x - 2)(x - 3)\\), \\(x > 3\\), by taking logs.",
          answer:
            "\\((x - 1)(x - 2)(x - 3)\\left[\\dfrac{1}{x - 1} + \\dfrac{1}{x - 2} + \\dfrac{1}{x - 3}\\right]\\)",
        },
        {
          prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(y = x^x + x^3\\), \\(x > 0\\).",
          answer: "\\(x^x(1 + \\log x) + 3x^2\\)",
        },
      ],
      pyqExampleId: "e5cee7dd-d820-404a-87a4-45e8817a40f6",
      traps: [
        {
          title: "The power rule on a power that moves",
          body: "\\(\\dfrac{d}{dx}x^{\\tan x}\\) is not \\(\\tan x\\cdot x^{\\tan x - 1}\\). That rule is for a fixed power only. Take logs.",
        },
        {
          title: "Stopping at (1/y) dy/dx",
          body: "The line \\(\\dfrac{1}{y}\\dfrac{dy}{dx} = \\ldots\\) is half the answer. Multiply by y and put the original function back in place of y; that last line carries a mark.",
        },
        {
          title: "The log of a sum",
          body: "\\(\\log(u + v)\\) does not split into \\(\\log u + \\log v\\). For a sum of two variable powers, treat each term on its own and add the two derivatives.",
        },
      ],
    },
  ],
};
