import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_DE_LINEAR_NOTE: SubtopicNote = {
  subtopicName: "Linear Differential Equations",
  title: "Linear Differential Equations",
  oneLineDefinition:
    "An equation dy/dx + Py = Q, with P and Q constants or functions of x only, is solved by multiplying it by the integrating factor e raised to the integral of P.",
  whyItMatters:
    "4 questions, every one a 5-mark Part D question, one in each paper. 2024's Q49 asked the particular solution of (1 + x²)dy/dx + 2xy = 1/(1 + x²) with y = 0 at x = 1, and 2025's Q45 solved cos²x dy/dx + y = tan x (both NCERT Exercise 9.5). The two 2026 papers set Q45 as x dy/dx + 2y = x² in March (NCERT's Example 15) and x dy/dx − y = 2x² in April.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kamde-factor",
      name: "Standard form and the integrating factor",
      intuition:
        "The integrating factor is the one multiplier that turns the left side into the derivative of y times that multiplier. Then the left side can be integrated in one step. It is built from P alone, once dy/dx stands with coefficient 1.",
      definition:
        "- Bring the equation to the form \\(\\dfrac{dy}{dx} + Py = Q\\). If \\(\\dfrac{dy}{dx}\\) has a coefficient, divide every term, the right side included, by it.\n" +
        "- **Integrating factor**: \\(\\text{I.F.} = e^{\\int P\\,dx}\\). The sign in front of y is part of P.\n" +
        "- Use \\(e^{\\log f(x)} = f(x)\\): \\(P = \\dfrac{k}{x}\\) gives \\(x^k\\), and \\(P = \\dfrac{f'(x)}{f(x)}\\) gives \\(f(x)\\).\n" +
        "- The general solution is \\(y \\cdot \\text{I.F.} = \\int (Q \\times \\text{I.F.})\\,dx + C\\). Divide by the I.F. at the end, the constant too.",
      formula: {
        label: "Linear equation and its solution",
        latex: "\\frac{dy}{dx} + Py = Q,\\quad \\text{I.F.} = e^{\\int P\\,dx},\\quad y \\cdot \\text{I.F.} = \\int Q \\cdot \\text{I.F.}\\,dx + C",
      },
      authoredExample: {
        prompt: "Find the general solution of \\(x\\dfrac{dy}{dx} + 3y = \\dfrac{4}{x}\\) \\((x > 0)\\).",
        steps: [
          "Dividing by x: \\(\\dfrac{dy}{dx} + \\dfrac{3}{x}y = \\dfrac{4}{x^2}\\), linear with \\(P = \\dfrac{3}{x}\\), \\(Q = \\dfrac{4}{x^2}\\).",
          "\\(\\text{I.F.} = e^{\\int \\frac{3}{x}dx} = e^{3\\log x} = x^3\\).",
          "Solution: \\(y \\cdot x^3 = \\int \\dfrac{4}{x^2} \\cdot x^3\\,dx = \\int 4x\\,dx\\).",
          "\\(x^3y = 2x^2 + C\\).",
          "Dividing by \\(x^3\\): \\(y = \\dfrac{2}{x} + \\dfrac{C}{x^3}\\).",
        ],
        answer: "\\(y = \\dfrac{2}{x} + Cx^{-3}\\)",
      },
      selfCheckExample: {
        prompt: "Find the integrating factor of \\(\\dfrac{dy}{dx} + 4x^3y = x^3\\).",
        steps: ["\\(P = 4x^3\\), and \\(\\int 4x^3\\,dx = x^4\\)."],
        answer: "\\(e^{x^4}\\)",
      },
      practiceSet: [
        { prompt: "Find the integrating factor of \\(\\dfrac{dy}{dx} + y\\cot x = \\sin 2x\\).", answer: "\\(\\sin x\\)" },
        {
          prompt: "Find the integrating factor of \\((x + 1)\\dfrac{dy}{dx} + y = x\\) \\((x > -1)\\).",
          answer: "\\(x + 1\\)",
          method: "Divide by \\(x + 1\\) first: \\(P = \\dfrac{1}{x + 1}\\).",
        },
        { prompt: "Find the general solution of \\(\\dfrac{dy}{dx} + 4y = 8\\).", answer: "\\(y = 2 + Ce^{-4x}\\)" },
      ],
      pyqExampleId: "d384d088-fd75-4741-94a9-edb7d001576a",
      traps: [
        {
          title: "Reading P before dividing",
          body: "In \\(x\\dfrac{dy}{dx} + 4y = 6x^3\\), P is not 4. Divide every term by x: \\(P = \\dfrac{4}{x}\\) and the right side becomes \\(6x^2\\).",
        },
        {
          title: "Turning a negative log into a negative number",
          body: "\\(e^{-3\\log x} = e^{\\log x^{-3}} = x^{-3}\\), not \\(-x^3\\). The minus moves into the power of x.",
        },
        {
          title: "Not dividing the constant",
          body: "From \\(y\\,x^4 = x^5 + C\\) the answer is \\(y = x + Cx^{-4}\\). Writing \\(y = x + C\\) loses the answer mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamde-bysubs",
      name: "When the right side needs a substitution and parts",
      intuition:
        "After multiplying by the integrating factor, the integral on the right can be a product such as a power of x times an exponential. Substitute to make it simple, then integrate by parts, then put the old variable back.",
      definition:
        "- Write \\(\\int Q \\cdot \\text{I.F.}\\,dx\\) and look at its shape before integrating.\n" +
        "- If the I.F. is \\(e^{f(x)}\\) and \\(f'(x)\\) appears in Q, put \\(t = f(x)\\), \\(dt = f'(x)\\,dx\\).\n" +
        "- Integrate by parts: \\(\\int t\\,e^{t}\\,dt = t\\,e^{t} - e^{t} = e^{t}(t - 1)\\).\n" +
        "- Put the old variable back, add C, and divide by the I.F.",
      formula: {
        label: "By parts with an exponential",
        latex: "\\int t\\,e^{t}\\,dt = e^{t}(t - 1) + C",
      },
      authoredExample: {
        prompt: "Solve \\(\\dfrac{dy}{dx} + 2xy = 2x^3\\).",
        steps: [
          "Linear with \\(P = 2x\\), \\(Q = 2x^3\\). \\(\\text{I.F.} = e^{\\int 2x\\,dx} = e^{x^2}\\).",
          "Solution: \\(y\\,e^{x^2} = \\int 2x^3 e^{x^2}\\,dx\\).",
          "Put \\(t = x^2\\), \\(dt = 2x\\,dx\\): \\(\\int 2x^3 e^{x^2}\\,dx = \\int t\\,e^{t}\\,dt = e^{t}(t - 1) + C\\).",
          "So \\(y\\,e^{x^2} = e^{x^2}(x^2 - 1) + C\\).",
          "Dividing by \\(e^{x^2}\\): \\(y = x^2 - 1 + Ce^{-x^2}\\).",
        ],
        answer: "\\(y = x^2 - 1 + Ce^{-x^2}\\)",
      },
      selfCheckExample: {
        prompt: "Find the general solution of \\(\\dfrac{dy}{dx} + y = x\\).",
        steps: [
          "\\(\\text{I.F.} = e^{x}\\), so \\(y\\,e^{x} = \\int x\\,e^{x}\\,dx = e^{x}(x - 1) + C\\).",
        ],
        answer: "\\(y = x - 1 + Ce^{-x}\\)",
      },
      practiceSet: [
        { prompt: "Find the general solution of \\(\\dfrac{dy}{dx} + 2y = 4x\\).", answer: "\\(y = 2x - 1 + Ce^{-2x}\\)" },
        { prompt: "Find the general solution of \\(\\dfrac{dy}{dx} - y = -x\\).", answer: "\\(y = x + 1 + Ce^{x}\\)" },
      ],
      pyqExampleId: "a2ebed24-abff-4e50-ba85-ee7ae5f216ca",
      traps: [
        {
          title: "The sign in integration by parts",
          body: "\\(\\int u\\,e^{u}\\,du = u\\,e^{u} - e^{u}\\), not \\(u\\,e^{u} + e^{u}\\). Differentiate your answer once to check it gives \\(u\\,e^{u}\\) back.",
        },
        {
          title: "Leaving the answer in t",
          body: "After a substitution \\(t = x^2\\), the final answer must be in x. An answer such as \\(y = t - 1 + Ce^{-t}\\) is not finished.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamde-condition",
      name: "A particular solution from a given condition",
      intuition:
        "Solve as usual to get the general solution with C. The given pair of values of x and y then fixes C, and the answer is the one solution that passes through that point.",
      definition:
        "- Solve the linear equation fully: \\(y \\cdot \\text{I.F.} = \\int Q \\cdot \\text{I.F.}\\,dx + C\\).\n" +
        "- Put the given values of x and y into this line and find C.\n" +
        "- Write the solution again with that value of C. Keep exact values such as \\(\\pi\\) and \\(\\log 2\\); do not turn them into decimals.\n" +
        "- In a 5 mark answer the standard form, the I.F., the integral, the value of C and the final line each carry marks.",
      formula: {
        label: "Fixing the constant",
        latex: "y \\cdot \\text{I.F.} = \\int Q \\cdot \\text{I.F.}\\,dx + C,\\quad y = y_0 \\text{ at } x = x_0 \\;\\Rightarrow\\; C",
      },
      authoredExample: {
        prompt: "Find the particular solution of \\(\\dfrac{dy}{dx} + 3y = e^{-x}\\), given that \\(y = 2\\) when \\(x = 0\\).",
        steps: [
          "Linear with \\(P = 3\\), \\(Q = e^{-x}\\). \\(\\text{I.F.} = e^{3x}\\).",
          "Solution: \\(y\\,e^{3x} = \\int e^{-x}e^{3x}\\,dx = \\int e^{2x}\\,dx = \\dfrac{e^{2x}}{2} + C\\).",
          "Put \\(x = 0\\), \\(y = 2\\): \\(2 = \\dfrac{1}{2} + C\\), so \\(C = \\dfrac{3}{2}\\).",
          "So \\(y\\,e^{3x} = \\dfrac{e^{2x}}{2} + \\dfrac{3}{2}\\), that is \\(y = \\dfrac{e^{-x} + 3e^{-3x}}{2}\\).",
        ],
        answer: "\\(y = \\dfrac{1}{2}\\left(e^{-x} + 3e^{-3x}\\right)\\)",
      },
      selfCheckExample: {
        prompt: "Find the particular solution of \\(\\dfrac{dy}{dx} - 5y = 10\\), given that \\(y = 4\\) when \\(x = 0\\).",
        steps: [
          "\\(\\text{I.F.} = e^{-5x}\\), so \\(y\\,e^{-5x} = \\int 10e^{-5x}\\,dx = -2e^{-5x} + C\\), and \\(y = -2 + Ce^{5x}\\).",
          "At \\(x = 0\\): \\(4 = -2 + C\\), so \\(C = 6\\).",
        ],
        answer: "\\(y = 6e^{5x} - 2\\)",
      },
      practiceSet: [
        { prompt: "Find the particular solution of \\(\\dfrac{dy}{dx} + 2y = 0\\), given \\(y = 5\\) when \\(x = 0\\).", answer: "\\(y = 5e^{-2x}\\)" },
        {
          prompt: "The general solution of a differential equation is \\(y = x^3 + Cx\\). Find the particular solution through \\((2, 14)\\).",
          answer: "\\(y = x^3 + 3x\\)",
          method: "\\(14 = 8 + 2C\\), so \\(C = 3\\).",
        },
      ],
      pyqExampleId: "4cee642c-7ce9-4126-9b00-6ab32c7866e3",
      traps: [
        {
          title: "Getting the sign of C wrong",
          body: "From \\(0 = \\dfrac{\\pi}{3} + C\\), the constant is \\(C = -\\dfrac{\\pi}{3}\\). Moving a term across the equals sign changes its sign.",
        },
        {
          title: "Turning an inverse tangent into a decimal",
          body: "\\(\\tan^{-1}\\sqrt{3} = \\dfrac{\\pi}{3}\\). Keep it as \\(\\dfrac{\\pi}{3}\\) in the answer; 1.047 is only an approximation, not the exact answer asked for.",
        },
        {
          title: "Ending with the general solution",
          body: "When a condition is given, the last line must have a number in place of C. The general solution alone does not earn the final mark.",
        },
      ],
    },
  ],
};
