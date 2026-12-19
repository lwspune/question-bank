import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_DE_LINEAR_NOTE: SubtopicNote = {
  subtopicName: "Linear Differential Equations",
  title: "Linear Differential Equations",
  oneLineDefinition:
    "An equation dy/dx + Py = Q, with P and Q functions of x only, is solved by multiplying through by the integrating factor e^(∫P dx).",
  whyItMatters:
    "9 questions: 3 in 2023, 3 in 2024, 1 in 2025 and 2 in 2026, five MCQs, two 2-mark answers and two 5-mark answers. All five MCQs ask only for the integrating factor. The 5-mark answers are (1 + x²)dy/dx + y = tan⁻¹x in 2024 and, in 2025, x dy/dx + y = y² log x, which becomes linear only after putting v = 1/y.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmde-if",
      name: "The integrating factor",
      intuition:
        "Multiplying by e^(∫P dx) turns the left side into the derivative of y times that factor. The factor depends only on P, the coefficient of y, once dy/dx stands alone.",
      definition:
        "- Standard form: \\(\\dfrac{dy}{dx} + Py = Q\\). Divide by the coefficient of \\(\\dfrac{dy}{dx}\\) first.\n" +
        "- \\(\\text{I.F.} = e^{\\int P\\,dx}\\). The sign of P is part of P.\n" +
        "- Useful values: \\(e^{\\log f(x)} = f(x)\\), so \\(P = \\dfrac{k}{x}\\) gives \\(x^k\\); \\(P = \\tan x\\) gives \\(\\sec x\\); \\(P = \\dfrac{1}{1 + x^2}\\) gives \\(e^{\\tan^{-1}x}\\).\n" +
        "- Q plays no part in the integrating factor.",
      formula: {
        label: "Integrating factor",
        latex: "\\text{I.F.} = e^{\\int P\\,dx}",
      },
      authoredExample: {
        prompt: "Find the integrating factor of \\(x\\dfrac{dy}{dx} + 3y = x^2\\).",
        steps: [
          "Divide by x: \\(\\dfrac{dy}{dx} + \\dfrac{3}{x}y = x\\), so \\(P = \\dfrac{3}{x}\\).",
          "\\(\\int P\\,dx = 3\\log x = \\log x^3\\).",
        ],
        answer: "\\(x^3\\)",
      },
      selfCheckExample: {
        prompt: "Find the integrating factor of \\(\\dfrac{dy}{dx} - 3y = e^x\\).",
        steps: ["\\(P = -3\\)."],
        answer: "\\(e^{-3x}\\)",
      },
      practiceSet: [
        { prompt: "Find the integrating factor of \\(\\dfrac{dy}{dx} - \\dfrac{y}{x} = x\\).", answer: "\\(\\dfrac{1}{x}\\)" },
        { prompt: "Find the integrating factor of \\(\\dfrac{dy}{dx} + 2xy = x\\).", answer: "\\(e^{x^2}\\)" },
      ],
      pyqExampleId: "b56397b4-978e-413d-b9b8-73a8ef33a9e9",
      traps: [
        {
          title: "Losing the sign of P",
          body: "\\(\\dfrac{dy}{dx} - y\\sin x = \\cot x\\) has \\(P = -\\sin x\\), and \\(\\int -\\sin x\\,dx = \\cos x\\), so the factor is \\(e^{\\cos x}\\). \\(e^{-\\sin x}\\) and \\(e^{\\sin x}\\) are both printed.",
        },
        {
          title: "Stopping at the integral",
          body: "The factor is \\(e^{\\int P\\,dx}\\), not \\(\\int P\\,dx\\). For \\(P = \\dfrac{2}{x}\\) that is \\(x^2\\); \\(2\\log x\\) is a printed wrong option.",
        },
        {
          title: "Letting Q change the factor",
          body: "For \\(\\dfrac{dy}{dx} + 2y = e^{3x}\\) the factor is \\(e^{2x}\\). The printed \\(e^{3x}\\) is copied from the right side.",
        },
        {
          title: "Not dividing first",
          body: "\\((1 + x^2)\\dfrac{dy}{dx} + y = \\ldots\\) has \\(P = \\dfrac{1}{1 + x^2}\\) only after dividing. Then the factor is \\(e^{\\tan^{-1}x}\\), not \\(\\tan^{-1}x\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmde-linsolve",
      name: "Solving a linear equation",
      intuition:
        "After multiplying by the integrating factor the left side is the derivative of y·I.F., so integrate Q·I.F. on the right and divide by the factor at the end.",
      definition:
        "- Solution: \\(y \\cdot \\text{I.F.} = \\int Q \\cdot \\text{I.F.}\\,dx + C\\).\n" +
        "- Add C before dividing by the factor, so it ends up multiplied by \\(\\dfrac{1}{\\text{I.F.}}\\).\n" +
        "- The integral often needs a substitution or parts: with \\(e^{\\tan^{-1}x}\\), put \\(t = \\tan^{-1}x\\).",
      formula: {
        label: "General solution",
        latex: "y \\cdot e^{\\int P\\,dx} = \\int Q\\, e^{\\int P\\,dx}\\,dx + C",
      },
      authoredExample: {
        prompt: "Solve \\(\\dfrac{dy}{dx} + y = e^x\\).",
        steps: [
          "\\(P = 1\\), so the factor is \\(e^x\\).",
          "\\(ye^x = \\int e^{2x}\\,dx = \\dfrac{1}{2}e^{2x} + C\\).",
          "Divide by \\(e^x\\).",
        ],
        answer: "\\(y = \\dfrac{1}{2}e^x + Ce^{-x}\\)",
      },
      selfCheckExample: {
        prompt: "Solve \\(\\dfrac{dy}{dx} + \\dfrac{y}{x} = 1\\).",
        steps: ["Factor x, so \\(xy = \\int x\\,dx\\)."],
        answer: "\\(xy = \\dfrac{x^2}{2} + C\\)",
      },
      practiceSet: [
        { prompt: "Solve \\(\\dfrac{dy}{dx} + 3y = 6\\).", answer: "\\(y = 2 + Ce^{-3x}\\)" },
        { prompt: "Solve \\(\\dfrac{dy}{dx} + y\\tan x = \\sec x\\).", answer: "\\(y = \\sin x + C\\cos x\\)" },
      ],
      pyqExampleId: "b3d6b3bd-793e-4b1c-8446-3ed99c7d1a3b",
      traps: [
        {
          title: "Integrating Q alone",
          body: "The right side is \\(\\int Q \\cdot \\text{I.F.}\\,dx\\). For \\(\\dfrac{dy}{dx} + 2y\\tan x = \\sin x\\) that is \\(\\int \\sin x\\sec^2 x\\,dx = \\sec x\\), not \\(-\\cos x\\).",
        },
        {
          title: "C left unscaled",
          body: "Dividing \\(y\\sec^2 x = \\sec x + C\\) by \\(\\sec^2 x\\) gives \\(y = \\cos x + C\\cos^2 x\\). Writing \\(+ C\\) alone at the end is wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmde-bernoulli",
      name: "Reducing to linear form",
      intuition:
        "A power of y on the right spoils the linear shape. Divide by that power and rename the leftover power of y; the new variable satisfies a linear equation.",
      definition:
        "- Form: \\(\\dfrac{dy}{dx} + Py = Qy^n\\).\n" +
        "- Divide by \\(y^n\\) and put \\(v = y^{1 - n}\\). For \\(n = 2\\), \\(v = \\dfrac{1}{y}\\) and \\(\\dfrac{dv}{dx} = -\\dfrac{1}{y^2}\\dfrac{dy}{dx}\\).\n" +
        "- Solve the linear equation in v, then put \\(v = y^{1 - n}\\) back.",
      formula: {
        label: "Substitution for n = 2",
        latex: "v = \\frac{1}{y}, \\qquad \\frac{dv}{dx} = -\\frac{1}{y^2}\\frac{dy}{dx}",
      },
      authoredExample: {
        prompt: "Solve \\(\\dfrac{dy}{dx} + \\dfrac{y}{x} = y^2\\).",
        steps: [
          "Divide by \\(y^2\\) and put \\(v = \\dfrac{1}{y}\\): \\(-\\dfrac{dv}{dx} + \\dfrac{v}{x} = 1\\), so \\(\\dfrac{dv}{dx} - \\dfrac{v}{x} = -1\\).",
          "Factor \\(\\dfrac{1}{x}\\): \\(\\dfrac{v}{x} = \\int -\\dfrac{1}{x}\\,dx = -\\log x + C\\).",
          "\\(v = Cx - x\\log x\\).",
        ],
        answer: "\\(\\dfrac{1}{y} = Cx - x\\log x\\)",
      },
      selfCheckExample: {
        prompt: "Which substitution makes \\(\\dfrac{dy}{dx} + y = y^3\\) linear?",
        steps: ["\\(n = 3\\), so \\(v = y^{1 - 3}\\)."],
        answer: "\\(v = \\dfrac{1}{y^2}\\)",
      },
      practiceSet: [
        { prompt: "Solve \\(\\dfrac{dy}{dx} - y = -y^2\\).", answer: "\\(y = \\dfrac{1}{1 + Ce^{-x}}\\)" },
        { prompt: "For \\(\\dfrac{dy}{dx} + Py = Qy^n\\), what is the substitution?", answer: "\\(v = y^{1 - n}\\)" },
      ],
      pyqExampleId: "652f6ff8-16de-40b4-aec8-845579424e6d",
      traps: [
        {
          title: "Losing the minus in dv/dx",
          body: "With \\(v = \\dfrac{1}{y}\\), \\(\\dfrac{1}{y^2}\\dfrac{dy}{dx} = -\\dfrac{dv}{dx}\\). Dropping the minus flips the sign of P and of the answer.",
        },
        {
          title: "Answer left in v",
          body: "\\(v = 1 + \\log x + Cx\\) is halfway. Since \\(v = \\dfrac{1}{y}\\), the answer is \\(y(1 + \\log x + Cx) = 1\\).",
        },
      ],
    },
  ],
};
