import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_DE_LINEAR_NOTE: SubtopicNote = {
  subtopicName: "Linear Differential Equations",
  title: "Linear Differential Equations",
  oneLineDefinition:
    "An equation dy/dx + Py = Q, with P and Q constants or functions of x only, is solved by multiplying through by the integrating factor e^(∫P dx).",
  whyItMatters:
    "6 questions, the most in this chapter. x dy/dx + 2y = x², NCERT's Example 15, was set twice: Q17 for 3 marks in 2023 and Q22 for 4 marks in 2025. The 2024 OR of Q17 asked dy/dx + y/x = x² for 3 marks. The other three are one-mark parts: a 2023 true or false line on the integrating factor of dy/dx − y = cos x, the integrating factor of dy/dx + 2y = sin x in 2024, and in 2026 the general solution of the type dx/dy + P₁x = Q₁.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmde-factor",
      name: "Finding the integrating factor",
      intuition:
        "The integrating factor is chosen so that, after multiplying, the left side becomes the derivative of y times that factor. It depends only on P, the coefficient of y, once dy/dx stands alone with coefficient 1.",
      definition:
        "- Write the equation as \\(\\dfrac{dy}{dx} + Py = Q\\). If \\(\\dfrac{dy}{dx}\\) has a coefficient, divide the whole equation by it first.\n" +
        "- **Integrating factor**: \\(\\text{I.F.} = e^{\\int P\\,dx}\\). The sign in front of y belongs to P.\n" +
        "- Use \\(e^{\\log f(x)} = f(x)\\): \\(P = \\dfrac{k}{x}\\) gives \\(x^k\\), \\(P = \\tan x\\) gives \\(\\sec x\\), \\(P = \\cot x\\) gives \\(\\sin x\\).\n" +
        "- Q plays no part in the integrating factor.",
      formula: {
        label: "Integrating factor",
        latex: "\\frac{dy}{dx} + Py = Q \\;\\Rightarrow\\; \\text{I.F.} = e^{\\int P\\,dx}",
      },
      authoredExample: {
        prompt: "Find the integrating factor of \\(x\\dfrac{dy}{dx} - 4y = x^5\\) \\((x > 0)\\).",
        steps: [
          "Divide by x: \\(\\dfrac{dy}{dx} - \\dfrac{4}{x}y = x^4\\), so \\(P = -\\dfrac{4}{x}\\).",
          "\\(\\int P\\,dx = -4\\log x = \\log x^{-4}\\).",
          "\\(\\text{I.F.} = e^{\\log x^{-4}} = x^{-4}\\).",
        ],
        answer: "\\(\\dfrac{1}{x^4}\\)",
      },
      selfCheckExample: {
        prompt: "Find the integrating factor of \\(\\dfrac{dy}{dx} + y\\tan x = \\cos x\\).",
        steps: ["\\(P = \\tan x\\), and \\(\\int \\tan x\\,dx = \\log|\\sec x|\\)."],
        answer: "\\(\\sec x\\)",
      },
      practiceSet: [
        { prompt: "Find the integrating factor of \\(\\dfrac{dy}{dx} + 3x^2y = x^2\\).", answer: "\\(e^{x^3}\\)" },
        { prompt: "Find the integrating factor of \\((1 + x^2)\\dfrac{dy}{dx} + 2xy = 1\\).", answer: "\\(1 + x^2\\)" },
      ],
      pyqExampleId: "194582dd-6271-41b1-97c7-8d00989e95f2",
      traps: [
        {
          title: "Losing the sign of P",
          body: "\\(\\dfrac{dy}{dx} - y = \\cos x\\) has \\(P = -1\\), so the factor is \\(e^{-x}\\). The 2023 true or false line is True; \\(e^{x}\\) would be the slip.",
        },
        {
          title: "Letting Q into the factor",
          body: "For \\(\\dfrac{dy}{dx} + 5y = \\cos x\\) the factor is \\(e^{5x}\\). Nothing from the right side enters it.",
        },
        {
          title: "Stopping at the integral",
          body: "The factor is \\(e^{\\int P\\,dx}\\), not \\(\\int P\\,dx\\). For \\(P = \\dfrac{3}{x}\\), \\(3\\log x\\) is half done: the factor is \\(x^3\\).",
        },
        {
          title: "Not dividing first",
          body: "In \\((1 + x^2)\\dfrac{dy}{dx} + 2xy = 1\\), P is not 2x. Divide by \\(1 + x^2\\) first: \\(P = \\dfrac{2x}{1 + x^2}\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmde-linsol",
      name: "Solving dy/dx + Py = Q",
      intuition:
        "Once both sides are multiplied by the integrating factor, the left side is the derivative of y times the factor. So integrate the right side, Q times the factor, add C, and divide by the factor.",
      definition:
        "- **Steps for a 3 or 4 mark answer:**\n" +
        "- Write the equation as \\(\\dfrac{dy}{dx} + Py = Q\\) and name P and Q.\n" +
        "- Find \\(\\text{I.F.} = e^{\\int P\\,dx}\\).\n" +
        "- Write the solution as \\(y \\cdot \\text{I.F.} = \\int (Q \\times \\text{I.F.})\\,dx + C\\).\n" +
        "- Integrate, add C, then divide by the I.F. so that C is divided too.",
      formula: {
        label: "General solution of a linear equation",
        latex: "y \\cdot e^{\\int P\\,dx} = \\int \\left(Q\\, e^{\\int P\\,dx}\\right)dx + C",
      },
      authoredExample: {
        prompt: "Find the general solution of \\(\\dfrac{dy}{dx} - y = e^{2x}\\).",
        steps: [
          "This is linear with \\(P = -1\\) and \\(Q = e^{2x}\\).",
          "\\(\\text{I.F.} = e^{\\int -1\\,dx} = e^{-x}\\).",
          "Solution: \\(y\\,e^{-x} = \\int e^{2x}\\,e^{-x}\\,dx = \\int e^{x}\\,dx\\).",
          "\\(y\\,e^{-x} = e^{x} + C\\).",
          "Multiplying by \\(e^{x}\\): \\(y = e^{2x} + Ce^{x}\\).",
        ],
        answer: "\\(y = e^{2x} + Ce^{x}\\)",
      },
      selfCheckExample: {
        prompt: "Find the general solution of \\(\\dfrac{dy}{dx} + y\\cot x = 2\\cos x\\).",
        steps: [
          "\\(\\text{I.F.} = \\sin x\\).",
          "\\(y\\sin x = \\int 2\\sin x\\cos x\\,dx = \\sin^2 x + C\\).",
        ],
        answer: "\\(y = \\sin x + C\\,\\text{cosec}\\,x\\)",
      },
      practiceSet: [
        { prompt: "Find the general solution of \\(\\dfrac{dy}{dx} - 2y = 6\\).", answer: "\\(y = -3 + Ce^{2x}\\)" },
        { prompt: "Find the general solution of \\(\\dfrac{dy}{dx} + 2xy = 2x\\).", answer: "\\(y = 1 + Ce^{-x^2}\\)" },
      ],
      pyqExampleId: "28b7ef5f-7d8f-4a14-9bdc-81468ca1c04d",
      traps: [
        {
          title: "Integrating Q alone",
          body: "The right side is \\(\\int Q \\times \\text{I.F.}\\,dx\\). For \\(\\dfrac{dy}{dx} + 3y = e^{x}\\) it is \\(\\int e^{4x}\\,dx = \\dfrac{e^{4x}}{4}\\), not \\(e^{x}\\).",
        },
        {
          title: "C not divided",
          body: "From \\(y\\,e^{3x} = \\dfrac{e^{4x}}{4} + C\\), dividing gives \\(y = \\dfrac{e^{x}}{4} + Ce^{-3x}\\). Writing \\(\\dfrac{e^{x}}{4} + C\\) loses the mark for the answer.",
        },
        {
          title: "Reading P before dividing",
          body: "In \\(x\\dfrac{dy}{dx} + 3y = 1\\), P is \\(\\dfrac{3}{x}\\), not 3. Divide the whole equation by x first, the right side included.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmde-xform",
      name: "The form dx/dy + P₁x = Q₁",
      intuition:
        "Sometimes x, not y, appears only to the first power. Then treat x as the unknown and y as the variable: the same method works with x and y swapping roles.",
      definition:
        "- A linear equation can also be of the form \\(\\dfrac{dx}{dy} + P_1x = Q_1\\), where \\(P_1\\) and \\(Q_1\\) are constants or functions of y only.\n" +
        "- \\(\\text{I.F.} = e^{\\int P_1\\,dy}\\): the integral is with respect to y.\n" +
        "- General solution: \\(x \\cdot \\text{I.F.} = \\int (Q_1 \\times \\text{I.F.})\\,dy + C\\).\n" +
        "- Use this form when the equation is linear in x but not in y, as in NCERT's Example 16, \\(y\\,dx - (x + 2y^2)\\,dy = 0\\).",
      formula: {
        label: "General solution of the x-form",
        latex: "x \\cdot e^{\\int P_1\\,dy} = \\int \\left(Q_1\\, e^{\\int P_1\\,dy}\\right)dy + C",
      },
      authoredExample: {
        prompt: "Find the general solution of \\(\\dfrac{dx}{dy} + 2x = e^{-y}\\).",
        steps: [
          "This is linear in x with \\(P_1 = 2\\) and \\(Q_1 = e^{-y}\\).",
          "\\(\\text{I.F.} = e^{\\int 2\\,dy} = e^{2y}\\).",
          "Solution: \\(x\\,e^{2y} = \\int e^{-y}\\,e^{2y}\\,dy = \\int e^{y}\\,dy = e^{y} + C\\).",
          "Dividing by \\(e^{2y}\\): \\(x = e^{-y} + Ce^{-2y}\\).",
        ],
        answer: "\\(x = e^{-y} + Ce^{-2y}\\)",
      },
      selfCheckExample: {
        prompt: "Find the integrating factor of \\(\\dfrac{dx}{dy} - \\dfrac{x}{y} = y^2\\) \\((y > 0)\\).",
        steps: ["\\(P_1 = -\\dfrac{1}{y}\\), so \\(\\int P_1\\,dy = -\\log y\\)."],
        answer: "\\(\\dfrac{1}{y}\\)",
      },
      practiceSet: [
        { prompt: "Find the integrating factor of \\(\\dfrac{dx}{dy} + x\\cot y = 1\\).", answer: "\\(\\sin y\\)" },
        { prompt: "Find the general solution of \\(\\dfrac{dx}{dy} + \\dfrac{x}{y} = 3y\\).", answer: "\\(x = y^2 + \\dfrac{C}{y}\\)" },
      ],
      pyqExampleId: "0a3bc989-fcb4-4afc-a4aa-6c80437c44f0",
      traps: [
        {
          title: "Integrating with respect to x",
          body: "In the x-form both integrals are with respect to y: \\(\\int P_1\\,dy\\) and \\(\\int Q_1 \\times \\text{I.F.}\\,dy\\). An answer with \\(e^{\\int P_1\\,dx}\\) is the wrong option.",
        },
        {
          title: "Multiplying y instead of x",
          body: "The left side is \\(x \\cdot \\text{I.F.}\\), not \\(y \\cdot \\text{I.F.}\\): the unknown here is x.",
        },
      ],
    },
  ],
};
