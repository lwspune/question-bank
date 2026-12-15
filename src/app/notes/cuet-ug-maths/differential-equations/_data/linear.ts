import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_MA_DE_LINEAR_NOTE: SubtopicNote = {
  subtopicName: "Homogeneous and Linear Equations",
  title: "Homogeneous and Linear Equations",
  oneLineDefinition:
    "Recognising a homogeneous equation and solving it with y = vx, and solving a linear equation with an integrating factor.",
  whyItMatters:
    "This page has 7 questions, at least one every year. One asks whether an equation is homogeneous or linear and for its solution. Three ask for an integrating factor, two of them matching four equations with their factors. Three ask which equations are linear, for the general solution of the linear form, and for the solution of one equation.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetmde-homogeneous",
      name: "Homogeneous equations",
      intuition:
        "An equation is homogeneous when dy/dx depends only on the ratio y/x, not on x and y separately. Then the substitution y = vx, with v a new function of x, turns it into an equation in v and x whose variables separate.",
      definition:
        "- \\(\\dfrac{dy}{dx} = F\\Big(\\dfrac{y}{x}\\Big)\\) is **homogeneous**. Test: replacing x by λx and y by λy leaves the right side unchanged.\n" +
        "- A ratio of two expressions of the same degree, such as \\(\\dfrac{x^2 + y^2}{2xy}\\), is homogeneous. So is a log of y minus a log of x, which is a log of y/x.\n" +
        "- Put \\(y = vx\\), so \\(\\dfrac{dy}{dx} = v + x\\dfrac{dv}{dx}\\). Then separate v and x.\n" +
        "- At the end put back \\(v = \\dfrac{y}{x}\\), and use any starting value to find the constant.",
      formula: {
        label: "Substitution for a homogeneous equation",
        latex: "y = vx, \\qquad \\frac{dy}{dx} = v + x\\frac{dv}{dx}",
      },
      authoredExample: {
        prompt: "Solve \\(\\dfrac{dy}{dx} = \\dfrac{x + y}{x}\\).",
        steps: [
          "The right side is \\(1 + \\dfrac{y}{x}\\): homogeneous. Put y = vx.",
          "\\(v + x\\dfrac{dv}{dx} = 1 + v\\), so \\(dv = \\dfrac{dx}{x}\\) and \\(v = \\log|x| + C\\).",
          "Put back v = y/x.",
        ],
        answer: "\\(y = x\\log|x| + Cx\\)",
      },
      selfCheckExample: {
        prompt: "Is \\(\\dfrac{dy}{dx} = \\dfrac{x^2 + y^2}{2xy}\\) homogeneous?",
        steps: [
          "Top and bottom both have degree 2. Divide each by x²: the right side becomes a function of y/x.",
        ],
        answer: "Yes",
      },
      practiceSet: [
        { prompt: "Is \\(\\dfrac{dy}{dx} = \\dfrac{x + y + 1}{x}\\) homogeneous?", answer: "No: the 1 has degree 0" },
        { prompt: "With y = vx, what does dy/dx become?", answer: "\\(v + x\\dfrac{dv}{dx}\\)" },
        { prompt: "Solve \\(\\dfrac{dy}{dx} = \\dfrac{y}{x}\\).", answer: "y = Cx" },
      ],
      pyqExampleId: "eaf5eff1-ffa9-4d3b-a65f-16ff7325a553",
      traps: [
        {
          title: "Homogeneous is not linear",
          body: "A linear equation has y and dy/dx to the first power with no product of them. A homogeneous one can hold y², a product of y with y′, or a log of y, and still be homogeneous.",
        },
        {
          title: "dy/dx changes too",
          body: "With y = vx, dy/dx is v + x dv/dx, not dv/dx. Missing the v term stops the variables from separating.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetmde-integrating-factor",
      name: "The integrating factor",
      intuition:
        "A linear equation dy/dx + Py = Q becomes easy once both sides are multiplied by the right function: the left side then turns into the derivative of a single product. That function, the integrating factor, is e raised to the integral of P. Finding P correctly is most of the work.",
      definition:
        "- First divide so that dy/dx stands alone with coefficient 1: \\(\\dfrac{dy}{dx} + Py = Q\\).\n" +
        "- Then the integrating factor is \\(e^{\\int P\\,dx}\\).\n" +
        "- Simplify with \\(e^{\\log f} = f\\): P = k/x gives \\(x^k\\); P = −1/x gives 1/x; a constant P = k gives \\(e^{kx}\\); P = tan x gives sec x; P = cot x gives sin x.\n" +
        "- The sign of P matters: a term −ky gives P = −k.",
      formula: {
        label: "Integrating factor",
        latex: "\\frac{dy}{dx} + Py = Q \\ \\Rightarrow \\ \\text{IF} = e^{\\int P\\,dx}",
      },
      authoredExample: {
        prompt: "Find the integrating factor of \\(\\dfrac{dy}{dx} + y\\tan x = \\sec x\\).",
        steps: [
          "P = tan x, and \\(\\int \\tan x\\,dx = \\log|\\sec x|\\).",
          "\\(e^{\\log \\sec x} = \\sec x\\).",
        ],
        answer: "sec x",
      },
      selfCheckExample: {
        prompt: "Find the integrating factor of \\(\\dfrac{dy}{dx} - \\dfrac{2y}{x} = x\\).",
        steps: [
          "\\(P = -\\dfrac{2}{x}\\), \\(\\int P\\,dx = -2\\log x\\).",
        ],
        answer: "\\(\\dfrac{1}{x^2}\\)",
      },
      practiceSet: [
        { prompt: "IF of \\(\\dfrac{dy}{dx} + 2y = e^x\\).", answer: "\\(e^{2x}\\)" },
        { prompt: "IF of \\(\\dfrac{dy}{dx} + y\\cot x = 1\\).", answer: "sin x" },
        { prompt: "IF of \\((1 + x^2)\\dfrac{dy}{dx} + 2xy = 1\\).", answer: "\\(1 + x^2\\)" },
      ],
      pyqExampleId: "a73b2d48-acc7-494c-8f28-ad5a3279cb1d",
      traps: [
        {
          title: "Divide first",
          body: "When dy/dx has a coefficient, P is the coefficient of y divided by it. Reading P straight off gives the wrong factor.",
        },
        {
          title: "Move everything into place",
          body: "An equation written with dx and dy, such as x dy = (y + x²) dx, must be rearranged to dy/dx + Py = Q first. The y term changes sign as it crosses.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetmde-linear-solve",
      name: "Solving a linear equation",
      intuition:
        "Multiplying dy/dx + Py = Q by the integrating factor makes the left side the derivative of y times that factor. Integrating both sides then gives the solution in one line. The same method works with x and y swapped, when x is the unknown function of y.",
      definition:
        "- An equation is **linear** in y when y and dy/dx appear only to the first power and are never multiplied together.\n" +
        "- General solution: \\(y \\cdot \\text{IF} = \\displaystyle\\int Q \\cdot \\text{IF}\\,dx + C\\).\n" +
        "- In the other direction, \\(\\dfrac{dx}{dy} + P(y)\\,x = Q(y)\\) is linear in x: its factor is \\(e^{\\int P\\,dy}\\), and \\(x \\cdot \\text{IF} = \\displaystyle\\int Q \\cdot \\text{IF}\\,dy + C\\).\n" +
        "- After integrating, divide everything on the right, the constant included, by the factor.",
      formula: {
        label: "Solution of a linear equation",
        latex: "y \\cdot e^{\\int P\\,dx} = \\int Q\\,e^{\\int P\\,dx}\\,dx + C",
      },
      authoredExample: {
        prompt: "Solve \\(\\dfrac{dy}{dx} + y = e^{-x}\\).",
        steps: [
          "P = 1, so the factor is \\(e^x\\).",
          "\\(y e^x = \\displaystyle\\int e^{-x} e^x\\,dx = x + C\\).",
        ],
        answer: "\\(y = (x + C)e^{-x}\\)",
      },
      selfCheckExample: {
        prompt: "Solve \\(\\dfrac{dy}{dx} + \\dfrac{y}{x} = x^2\\).",
        steps: [
          "Factor: x. Then \\(xy = \\displaystyle\\int x^3\\,dx\\).",
        ],
        answer: "\\(xy = \\dfrac{x^4}{4} + C\\)",
      },
      practiceSet: [
        { prompt: "Solve \\(\\dfrac{dy}{dx} + 2y = 4\\).", answer: "\\(y = 2 + Ce^{-2x}\\)" },
        { prompt: "Is \\(y\\dfrac{dy}{dx} + x = 0\\) linear?", answer: "No: y multiplies dy/dx" },
        { prompt: "Factor of \\(\\dfrac{dx}{dy} + \\dfrac{x}{y} = y\\).", answer: "y" },
      ],
      pyqExampleId: "6b30e741-cf0b-44d5-83c9-893afc3a3423",
      traps: [
        {
          title: "The constant gets divided too",
          body: "From y·IF = F(x) + C, the solution is y = (F(x) + C)/IF. Adding C after dividing gives a different family of curves.",
        },
        {
          title: "dx or dy",
          body: "When x is the unknown, every integral is with respect to y. Mixing dx into the dx/dy form gives the wrong factor.",
        },
      ],
    },
  ],
};
