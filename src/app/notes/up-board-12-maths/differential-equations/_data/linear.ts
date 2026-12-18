import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_DE_LINEAR_NOTE: SubtopicNote = {
  subtopicName: "Linear Differential Equations",
  title: "Linear Differential Equations",
  oneLineDefinition:
    "dy/dx + Py = Q, with P and Q functions of x, is solved by multiplying by the integrating factor e^(∫P dx), which turns the left side into the derivative of y times that factor.",
  whyItMatters:
    "24 questions: 4 in 2023, 8 each in 2024 and 2025, and 4 in 2026. One equation, (tan⁻¹y − x)dy = (1 + y²)dx, came five times (2023, twice in 2024, twice in 2025), and y dx − (x + 2y²)dy = 0 three times (2024, twice in 2025); both are linear in x, not in y. Six have dy/dx + y cot x = Q: Q = 2x + x²cot x in 2023, 2024 and 2025, 4x cosec x in 2023 and 2026, and 2x in 2024. x dy/dx + 2y = x² came in 2024, 2025 and 2026, the last asking only for the integrating factor.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmde-linear-x",
      name: "dy/dx + Py = Q",
      intuition:
        "Multiplying by the integrating factor makes the left side one exact derivative, (y × IF)′. Then a single integration finishes the job.",
      definition:
        "- Put the equation in the form \\(\\dfrac{dy}{dx} + Py = Q\\): divide by the coefficient of dy/dx first.\n" +
        "- \\(\\text{IF} = e^{\\int P\\,dx}\\). Use \\(e^{\\log f} = f\\): for example \\(e^{\\int \\cot x\\,dx} = \\sin x\\) and \\(e^{\\int \\frac{3}{x}dx} = x^3\\).\n" +
        "- Solution: \\(y \\cdot \\text{IF} = \\int Q \\cdot \\text{IF}\\,dx + C\\).\n" +
        "- For a particular solution, find C from the given values.",
      formula: {
        label: "Integrating factor",
        latex: "y \\cdot e^{\\int P\\,dx} = \\int Q\\,e^{\\int P\\,dx}\\,dx + C",
      },
      authoredExample: {
        prompt: "Solve \\(\\dfrac{dy}{dx} + \\dfrac{y}{x} = x\\).",
        steps: [
          "\\(P = \\dfrac{1}{x}\\), so \\(\\text{IF} = e^{\\log x} = x\\).",
          "\\(xy = \\int x \\cdot x\\,dx = \\dfrac{x^3}{3} + C\\).",
        ],
        answer: "xy = x³/3 + C",
      },
      selfCheckExample: {
        prompt: "Find the integrating factor of \\(\\dfrac{dy}{dx} + y\\tan x = \\sec x\\).",
        steps: ["\\(e^{\\int \\tan x\\,dx} = e^{\\log\\sec x}\\)."],
        answer: "sec x",
      },
      practiceSet: [
        { prompt: "Solve dy/dx + 2y = e^(−x).", answer: "y = e^(−x) + Ce^(−2x)" },
        { prompt: "Solve dy/dx + y = 2.", answer: "y = 2 + Ce^(−x)" },
      ],
      pyqExampleId: "9c92519d-57bd-45d2-9cd4-14bbf767f8f9",
      traps: [
        {
          title: "Reading P before dividing",
          body: "x dy/dx + 3y = x⁴ must become dy/dx + (3/x)y = x³ before P and Q are read.",
        },
        {
          title: "IF missing on the right",
          body: "Q is multiplied by the integrating factor too, before integrating.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmde-linear-y",
      name: "Linear in x: dx/dy + Px = Q",
      intuition:
        "Some equations are linear in x rather than in y: x appears only to the first power, while y appears in harder forms such as tan⁻¹y or y². Write dx/dy and swap the roles of x and y.",
      definition:
        "- If the equation can be written as \\(\\dfrac{dx}{dy} + P(y)\\,x = Q(y)\\), it is linear in x.\n" +
        "- Signs to look for: x appears alone and to power 1, while y appears inside \\(\\tan^{-1}y\\), \\(y^2\\) and similar.\n" +
        "- \\(\\text{IF} = e^{\\int P\\,dy}\\); the solution is \\(x \\cdot \\text{IF} = \\int Q \\cdot \\text{IF}\\,dy + C\\).\n" +
        "- For \\(\\dfrac{dx}{dy} + \\dfrac{x}{1 + y^2} = \\dfrac{\\tan^{-1}y}{1 + y^2}\\), the IF is \\(e^{\\tan^{-1}y}\\), and \\(t = \\tan^{-1}y\\) finishes the integral by parts.",
      formula: {
        label: "Integrating factor in y",
        latex: "x \\cdot e^{\\int P\\,dy} = \\int Q\\,e^{\\int P\\,dy}\\,dy + C",
      },
      authoredExample: {
        prompt: "Solve \\(y\\,dx - (x + y^3)\\,dy = 0\\).",
        steps: [
          "\\(\\dfrac{dx}{dy} = \\dfrac{x + y^3}{y}\\), so \\(\\dfrac{dx}{dy} - \\dfrac{x}{y} = y^2\\).",
          "\\(\\text{IF} = e^{-\\log y} = \\dfrac{1}{y}\\). Then \\(\\dfrac{x}{y} = \\int y\\,dy = \\dfrac{y^2}{2} + C\\).",
        ],
        answer: "x = y³/2 + Cy",
      },
      selfCheckExample: {
        prompt: "Write \\(y\\,dx + (x - y^3)\\,dy = 0\\) in the form \\(\\dfrac{dx}{dy} + Px = Q\\).",
        steps: ["Divide by \\(y\\,dy\\) and rearrange."],
        answer: "dx/dy + x/y = y²",
      },
      practiceSet: [
        { prompt: "Find the integrating factor of dx/dy + x/y = y².", answer: "y" },
        { prompt: "Solve dx/dy + x = eʸ.", answer: "x = eʸ/2 + Ce^(−y)" },
      ],
      pyqExampleId: "98e55a4a-6d67-4c65-b808-00cca2c5150d",
      traps: [
        {
          title: "Forcing the dy/dx form",
          body: "(tan⁻¹y − x)dy = (1 + y²)dx is not linear in y. Written as dx/dy it is linear in x.",
        },
        {
          title: "Integrating in the wrong variable",
          body: "In the x-linear form, P and Q are functions of y, so both integrals are taken with respect to y.",
        },
      ],
    },
  ],
};
