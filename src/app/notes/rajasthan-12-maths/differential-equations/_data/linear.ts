import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_DE_LINEAR_NOTE: SubtopicNote = {
  subtopicName: "Linear Differential Equations",
  title: "Linear Differential Equations",
  oneLineDefinition:
    "An equation dy/dx + Py = Q, where P and Q are constants or functions of x only, is solved by multiplying it by the integrating factor e^(∫P dx); with x and y swapped the same method solves dx/dy + P₁x = Q₁.",
  whyItMatters:
    "7 questions, the most in this chapter. NCERT's Example 16 came as y dx − (x + 2y²) dy = 0, the 2023 OR, as y dx − x dy − 2y² dy = 0 in 2025, and again in 2026 already rewritten as dx/dy − x/y = 2y. The 2026 OR was NCERT's Example 17, dy/dx + y cot x = 2x + x² cot x with y = 0 at x = π/2. A 2025 blank asked the integrating factor of dy/dx + y = x. The 2020 paper, set on the old syllabus, had two 3-mark questions built on tan⁻¹y.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmde-if",
      name: "The integrating factor",
      intuition:
        "The integrating factor is the multiplier that turns the left side into the derivative of one product, y times the factor. To find it, first get dy/dx on its own with coefficient 1; the factor then comes from P, the number or function multiplying y.",
      definition:
        "- First write the equation as \\(\\dfrac{dy}{dx} + Py = Q\\). If something multiplies \\(\\dfrac{dy}{dx}\\), divide every term by that first.\n" +
        "- **Integrating factor**: \\(\\text{I.F.} = e^{\\int P\\,dx}\\). The sign in front of the y term is part of P.\n" +
        "- Simplify with \\(e^{\\log f(x)} = f(x)\\): \\(\\int \\dfrac{2x}{x^2 + 4}dx = \\log(x^2 + 4)\\) gives the factor \\(x^2 + 4\\); \\(\\int \\tan x\\,dx = \\log\\sec x\\) gives \\(\\sec x\\).\n" +
        "- Q, the right side, never enters the integrating factor.",
      formula: {
        label: "Integrating factor",
        latex: "\\frac{dy}{dx} + Py = Q \\;\\Rightarrow\\; \\text{I.F.} = e^{\\int P\\,dx}",
      },
      authoredExample: {
        prompt: "Find the integrating factor of \\((x^2 + 4)\\dfrac{dy}{dx} + 2xy = 1\\).",
        steps: [
          "Divide by \\(x^2 + 4\\): \\(\\dfrac{dy}{dx} + \\dfrac{2x}{x^2 + 4}y = \\dfrac{1}{x^2 + 4}\\).",
          "So \\(P = \\dfrac{2x}{x^2 + 4}\\) and \\(\\int P\\,dx = \\log(x^2 + 4)\\).",
          "\\(\\text{I.F.} = e^{\\log(x^2 + 4)} = x^2 + 4\\).",
        ],
        answer: "\\(x^2 + 4\\)",
      },
      selfCheckExample: {
        prompt: "Find the integrating factor of \\(\\dfrac{dy}{dx} + 2y\\tan x = \\sin x\\).",
        steps: ["\\(P = 2\\tan x\\), and \\(\\int 2\\tan x\\,dx = 2\\log\\sec x = \\log\\sec^2 x\\)."],
        answer: "\\(\\sec^2 x\\)",
      },
      practiceSet: [
        { prompt: "Find the integrating factor of \\(\\dfrac{dy}{dx} - \\dfrac{y}{x} = \\log x\\) \\((x > 0)\\).", answer: "\\(\\dfrac{1}{x}\\)" },
        { prompt: "Find the integrating factor of \\(\\dfrac{dy}{dx} + 4x^3y = x\\).", answer: "\\(e^{x^4}\\)" },
      ],
      pyqExampleId: "9452e93d-ce5a-4b97-a40e-df66f22ad8a7",
      traps: [
        {
          title: "Dropping the sign of P",
          body: "\\(\\dfrac{dy}{dx} - 5y = x^2\\) has \\(P = -5\\), so the factor is \\(e^{-5x}\\). Writing \\(e^{5x}\\) is the usual quick slip.",
        },
        {
          title: "Writing the integral instead of the factor",
          body: "\\(\\int P\\,dx\\) is only half the job. For \\(P = \\dfrac{4}{x}\\), \\(4\\log x\\) must still be raised as a power of e: the factor is \\(x^4\\).",
        },
        {
          title: "Reading P before dividing",
          body: "In \\(x\\dfrac{dy}{dx} + 2y = x^3\\), P is not 2. Divide the whole equation by x first: \\(P = \\dfrac{2}{x}\\), and the factor is \\(x^2\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmde-solve",
      name: "Solving dy/dx + Py = Q, with a given condition",
      intuition:
        "After multiplying by the integrating factor, the left side is exactly the derivative of y times the factor. So one integration of the right side, Q times the factor, finishes the job. A given point then fixes C.",
      definition:
        "- **Steps, one a line:**\n" +
        "- Write the equation in the form \\(\\dfrac{dy}{dx} + Py = Q\\) and name P and Q.\n" +
        "- Find \\(\\text{I.F.} = e^{\\int P\\,dx}\\).\n" +
        "- Write \\(y \\cdot \\text{I.F.} = \\int (Q \\times \\text{I.F.})\\,dx + C\\) and integrate.\n" +
        "- Divide by the I.F., dividing C too.\n" +
        "- For a particular solution, put in the given x and y, find C and write the final equation.\n" +
        "- Before integrating by parts, look for a product-rule derivative: \\(\\int (3x^2e^{x} + x^3e^{x})\\,dx = x^3e^{x} + C\\) at sight.",
      formula: {
        label: "Solution of a linear equation",
        latex: "y \\cdot e^{\\int P\\,dx} = \\int \\left(Q\\,e^{\\int P\\,dx}\\right)dx + C",
      },
      authoredExample: {
        prompt: "Solve \\(\\dfrac{dy}{dx} + 2y = 4x\\), given that \\(y = 3\\) when \\(x = 0\\).",
        steps: [
          "Linear in y with \\(P = 2\\), \\(Q = 4x\\).",
          "\\(\\text{I.F.} = e^{\\int 2\\,dx} = e^{2x}\\).",
          "\\(ye^{2x} = \\int 4xe^{2x}\\,dx = 4\\left(\\dfrac{xe^{2x}}{2} - \\dfrac{e^{2x}}{4}\\right) + C = 2xe^{2x} - e^{2x} + C\\).",
          "Dividing by \\(e^{2x}\\): \\(y = 2x - 1 + Ce^{-2x}\\).",
          "At \\(x = 0\\), \\(y = 3\\): \\(3 = -1 + C\\), so \\(C = 4\\).",
          "The particular solution is \\(y = 2x - 1 + 4e^{-2x}\\).",
        ],
        answer: "\\(y = 2x - 1 + 4e^{-2x}\\)",
      },
      selfCheckExample: {
        prompt: "Find the general solution of \\(\\dfrac{dy}{dx} + y\\tan x = \\sec x\\).",
        steps: [
          "\\(\\text{I.F.} = e^{\\log\\sec x} = \\sec x\\).",
          "\\(y\\sec x = \\int \\sec^2 x\\,dx = \\tan x + C\\).",
        ],
        answer: "\\(y = \\sin x + C\\cos x\\)",
      },
      practiceSet: [
        { prompt: "Find the general solution of \\(\\dfrac{dy}{dx} + 3y = 6\\).", answer: "\\(y = 2 + Ce^{-3x}\\)" },
        {
          prompt: "Find the particular solution of \\(x\\dfrac{dy}{dx} + y = 2x\\) \\((x > 0)\\), given that \\(y = 4\\) when \\(x = 1\\).",
          answer: "\\(xy = x^2 + 3\\), that is \\(y = x + \\dfrac{3}{x}\\)",
        },
      ],
      pyqExampleId: "fe82f31a-c5a3-4a70-ad4e-259ae0521059",
      traps: [
        {
          title: "Integrating Q without the factor",
          body: "The right side is \\(\\int Q \\times \\text{I.F.}\\,dx\\). For \\(\\dfrac{dy}{dx} + 4y = e^{x}\\) that is \\(\\int e^{5x}\\,dx = \\dfrac{e^{5x}}{5}\\), not \\(e^{x}\\).",
        },
        {
          title: "Forgetting to divide C",
          body: "From \\(ye^{4x} = \\dfrac{e^{5x}}{5} + C\\), dividing gives \\(y = \\dfrac{e^{x}}{5} + Ce^{-4x}\\). Leaving \\(+\\,C\\) on its own is wrong.",
        },
        {
          title: "No final equation",
          body: "For a particular solution the last line must be the equation with the value of C in it, not just the value of C.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmde-xlinear",
      name: "When x is the unknown: dx/dy + P₁x = Q₁",
      intuition:
        "Some equations are not linear in y, because y appears squared or inside a function, but x appears only to the first power. Treat x as the unknown and y as the variable: the method is the same with the letters swapped.",
      definition:
        "- The form is \\(\\dfrac{dx}{dy} + P_1x = Q_1\\), where \\(P_1\\) and \\(Q_1\\) are constants or functions of y only.\n" +
        "- \\(\\text{I.F.} = e^{\\int P_1\\,dy}\\), and the solution is \\(x \\cdot \\text{I.F.} = \\int (Q_1 \\times \\text{I.F.})\\,dy + C\\).\n" +
        "- Every integral here is with respect to y.\n" +
        "- One equation can be printed in several ways. \\(y\\,dx - (x + 2y^2)\\,dy = 0\\), \\(y\\,dx - x\\,dy - 2y^2\\,dy = 0\\) and \\(\\dfrac{dx}{dy} - \\dfrac{x}{y} = 2y\\) are the same equation, and the board set it in 2023, 2025 and 2026.\n" +
        "- Test: if x and \\(\\dfrac{dx}{dy}\\) appear only to the first power and are not multiplied together, divide to get \\(\\dfrac{dx}{dy}\\) alone.",
      formula: {
        label: "Solution of the x-form",
        latex: "x \\cdot e^{\\int P_1\\,dy} = \\int \\left(Q_1\\,e^{\\int P_1\\,dy}\\right)dy + C",
      },
      authoredExample: {
        prompt: "Find the general solution of \\(y\\,dx + (x - y^3)\\,dy = 0\\) \\((y > 0)\\).",
        steps: [
          "Rewrite: \\(y\\dfrac{dx}{dy} = y^3 - x\\), so \\(\\dfrac{dx}{dy} + \\dfrac{x}{y} = y^2\\). This is linear in x.",
          "\\(P_1 = \\dfrac{1}{y}\\), so \\(\\text{I.F.} = e^{\\int \\frac{1}{y}dy} = e^{\\log y} = y\\).",
          "\\(xy = \\int y^2 \\cdot y\\,dy = \\int y^3\\,dy = \\dfrac{y^4}{4} + C\\).",
          "Dividing by y: \\(x = \\dfrac{y^3}{4} + \\dfrac{C}{y}\\).",
        ],
        answer: "\\(x = \\dfrac{y^3}{4} + \\dfrac{C}{y}\\)",
      },
      selfCheckExample: {
        prompt: "Find the general solution of \\(\\dfrac{dx}{dy} - 2x = 3\\).",
        steps: [
          "\\(\\text{I.F.} = e^{-2y}\\).",
          "\\(xe^{-2y} = \\int 3e^{-2y}\\,dy = -\\dfrac{3}{2}e^{-2y} + C\\).",
        ],
        answer: "\\(x = -\\dfrac{3}{2} + Ce^{2y}\\)",
      },
      practiceSet: [
        {
          prompt: "Find the general solution of \\(\\dfrac{dx}{dy} + \\dfrac{3x}{y} = y\\) \\((y > 0)\\).",
          answer: "\\(\\text{I.F.} = y^3\\), \\(xy^3 = \\dfrac{y^5}{5} + C\\), so \\(x = \\dfrac{y^2}{5} + \\dfrac{C}{y^3}\\)",
        },
        { prompt: "Find the integrating factor of \\(\\dfrac{dx}{dy} + x\\tan y = \\cos y\\).", answer: "\\(\\sec y\\)" },
      ],
      pyqExampleId: "69472353-3600-4523-8cb8-6cc1fb61dc6f",
      traps: [
        {
          title: "Integrating with respect to x",
          body: "In the x-form, \\(\\int P_1\\,dy\\) and \\(\\int Q_1 \\times \\text{I.F.}\\,dy\\) are both taken with respect to y. Writing \\(e^{\\int P_1\\,dx}\\) gives a wrong factor.",
        },
        {
          title: "Trying the dy/dx form first",
          body: "When y appears squared or inside \\(e^{\\tan^{-1}y}\\) next to dy, the equation is not linear in y. Do not force \\(\\dfrac{dy}{dx}\\); turn it into \\(\\dfrac{dx}{dy}\\).",
        },
        {
          title: "Multiplying y by the factor",
          body: "The left side is \\(x \\cdot \\text{I.F.}\\), because x is the unknown. Writing \\(y \\cdot \\text{I.F.}\\) out of habit spoils the rest of the answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmde-reduce",
      name: "A substitution that makes it linear (2020, old syllabus)",
      intuition:
        "Sometimes the equation is not linear in y, but it is linear in a function of y, such as tan⁻¹y or log y. If that function's derivative already sits in front of dy/dx, call the function t and the equation becomes an ordinary linear one in t.",
      definition:
        "- The 2020 paper set this on the old RBSE syllabus. Learn the idea, but give it less time than the integrating factor itself.\n" +
        "- Look for a pair: \\(\\tan^{-1}y\\) with \\(\\dfrac{1}{1 + y^2}\\dfrac{dy}{dx}\\), \\(\\log y\\) with \\(\\dfrac{1}{y}\\dfrac{dy}{dx}\\), \\(\\sin y\\) with \\(\\cos y\\dfrac{dy}{dx}\\).\n" +
        "- Divide first if needed so that the pair appears, then put t for the function: its derivative is \\(\\dfrac{dt}{dx}\\).\n" +
        "- Solve \\(\\dfrac{dt}{dx} + Pt = Q\\) with the integrating factor, then put the function of y back in place of t.",
      formula: {
        label: "The substitution",
        latex: "t = f(y),\\ \\frac{dt}{dx} = f'(y)\\frac{dy}{dx} \\;\\Rightarrow\\; \\frac{dt}{dx} + Pt = Q",
      },
      authoredExample: {
        prompt: "Solve \\(\\dfrac{1}{y}\\dfrac{dy}{dx} + \\dfrac{\\log y}{x} = 1\\) \\((x > 0,\\ y > 0)\\).",
        steps: [
          "Put \\(t = \\log y\\), so \\(\\dfrac{dt}{dx} = \\dfrac{1}{y}\\dfrac{dy}{dx}\\).",
          "The equation becomes \\(\\dfrac{dt}{dx} + \\dfrac{t}{x} = 1\\), linear in t with \\(P = \\dfrac{1}{x}\\).",
          "\\(\\text{I.F.} = e^{\\log x} = x\\), so \\(tx = \\int x\\,dx = \\dfrac{x^2}{2} + C\\).",
          "So \\(t = \\dfrac{x}{2} + \\dfrac{C}{x}\\), and putting back \\(t = \\log y\\): \\(\\log y = \\dfrac{x}{2} + \\dfrac{C}{x}\\).",
        ],
        answer: "\\(\\log y = \\dfrac{x}{2} + \\dfrac{C}{x}\\)",
      },
      selfCheckExample: {
        prompt: "Which substitution turns \\(\\sec^2 y\\dfrac{dy}{dx} + x\\tan y = x\\) into a linear equation, and what is that equation?",
        steps: ["\\(\\dfrac{d}{dx}(\\tan y) = \\sec^2 y\\dfrac{dy}{dx}\\)."],
        answer: "\\(t = \\tan y\\), giving \\(\\dfrac{dt}{dx} + xt = x\\)",
      },
      practiceSet: [
        {
          prompt: "Solve \\(e^{y}\\dfrac{dy}{dx} + e^{y} = 2\\) by putting \\(t = e^{y}\\).",
          answer: "\\(\\dfrac{dt}{dx} + t = 2\\), so \\(e^{y} = 2 + Ce^{-x}\\)",
        },
        {
          prompt: "Write the linear equation in \\(t = \\sin y\\) for \\(\\cos y\\dfrac{dy}{dx} + \\dfrac{\\sin y}{x} = x\\).",
          answer: "\\(\\dfrac{dt}{dx} + \\dfrac{t}{x} = x\\)",
        },
      ],
      pyqExampleId: "b6ac1122-265b-4c7e-ac7f-c711f4c3347e",
      traps: [
        {
          title: "Substituting before the pair is in place",
          body: "\\(\\dfrac{dt}{dx}\\) replaces the whole product \\(f'(y)\\dfrac{dy}{dx}\\), never \\(\\dfrac{dy}{dx}\\) alone. Divide the equation so that the product appears, then substitute.",
        },
        {
          title: "Leaving the answer in t",
          body: "t was your own letter. The final line must be in x and y: put \\(\\log y\\) (or \\(\\tan^{-1}y\\)) back in place of t.",
        },
      ],
    },
  ],
};
