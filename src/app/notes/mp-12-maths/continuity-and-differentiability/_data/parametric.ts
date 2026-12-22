import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_CD_PARAMETRIC_NOTE: SubtopicNote = {
  subtopicName: "Derivatives of Functions in Parametric Form",
  title: "Parametric Forms and One Function with Respect to Another",
  oneLineDefinition:
    "When x and y are both given through a parameter, dy/dx is dy/dt divided by dx/dt; the derivative of u with respect to v is found the same way, with x as the parameter.",
  whyItMatters:
    "4 questions, all written ORs: x = a cos θ, y = a sin θ (2024), x = a cos θ, y = b sin θ (2025), the derivative of sin(x²) with respect to x² (2023) and the derivative of sin²x with respect to e^(cos x) (2026). The last two are the same division with x as the parameter.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmcd-param",
      name: "dy/dx from a parameter",
      intuition:
        "When x and y are both given through a third variable, the parameter, find how each one changes with the parameter and divide. The rate of the parameter cancels out.",
      definition:
        "- If \\(x = f(t)\\) and \\(y = g(t)\\), then \\(\\dfrac{dy}{dx} = \\dfrac{dy/dt}{dx/dt}\\), whenever \\(\\dfrac{dx}{dt} \\ne 0\\).\n" +
        "- This is the chain rule: \\(\\dfrac{dy}{dt} = \\dfrac{dy}{dx}\\cdot\\dfrac{dx}{dt}\\).\n" +
        "- Write the two derivatives on separate lines, then divide and cancel common factors.\n" +
        "- The answer is usually left in terms of the parameter.",
      formula: {
        label: "Parametric form",
        latex: "\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt}",
      },
      authoredExample: {
        prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(x = t + \\dfrac{1}{t}\\) and \\(y = t - \\dfrac{1}{t}\\).",
        steps: [
          "\\(\\dfrac{dx}{dt} = 1 - \\dfrac{1}{t^2} = \\dfrac{t^2 - 1}{t^2}\\).",
          "\\(\\dfrac{dy}{dt} = 1 + \\dfrac{1}{t^2} = \\dfrac{t^2 + 1}{t^2}\\).",
          "\\(\\dfrac{dy}{dx} = \\dfrac{t^2 + 1}{t^2}\\div\\dfrac{t^2 - 1}{t^2}\\).",
        ],
        answer: "\\(\\dfrac{dy}{dx} = \\dfrac{t^2 + 1}{t^2 - 1}\\), for \\(t^2 \\ne 1\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(x = 5t^2\\) and \\(y = 10t\\).",
        steps: ["\\(\\dfrac{dy}{dt} = 10\\) and \\(\\dfrac{dx}{dt} = 10t\\)."],
        answer: "\\(\\dfrac{1}{t}\\)",
      },
      practiceSet: [
        {
          prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(x = 2\\cos^2\\theta\\) and \\(y = 2\\sin^2\\theta\\).",
          answer: "\\(\\dfrac{4\\sin\\theta\\cos\\theta}{-4\\cos\\theta\\sin\\theta} = -1\\)",
        },
        {
          prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(x = \\theta + \\sin\\theta\\) and \\(y = 1 - \\cos\\theta\\).",
          answer: "\\(\\dfrac{\\sin\\theta}{1 + \\cos\\theta} = \\tan\\dfrac{\\theta}{2}\\)",
        },
      ],
      pyqExampleId: "0fcd6228-8f8e-49f5-b4e4-fe1c8c4cc89d",
      traps: [
        {
          title: "Dividing the wrong way",
          body: "y's derivative goes on top: \\(\\dfrac{dy/d\\theta}{dx/d\\theta}\\). The upside-down fraction is the derivative of x with respect to y.",
        },
        {
          title: "The sign of the cosine's derivative",
          body: "\\(\\dfrac{d}{d\\theta}(p\\cos\\theta) = -p\\sin\\theta\\). Losing this minus sign turns a negative answer into a positive one.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmcd-wrtfn",
      name: "One function with respect to another",
      intuition:
        "To differentiate u with respect to v when both are functions of x, treat x as the parameter: differentiate each with respect to x and divide.",
      definition:
        "- \\(\\dfrac{du}{dv} = \\dfrac{du/dx}{dv/dx}\\), whenever \\(\\dfrac{dv}{dx} \\ne 0\\).\n" +
        "- Name the two functions u and v first. The one you differentiate (u) goes on top, over the one you differentiate with respect to (v).\n" +
        "- Cancel common factors, and state any value of x you had to leave out to cancel.",
      formula: {
        label: "u with respect to v",
        latex: "\\frac{du}{dv} = \\frac{du/dx}{dv/dx}",
      },
      authoredExample: {
        prompt: "Differentiate \\(\\tan x\\) with respect to \\(\\sec x\\).",
        steps: [
          "Let \\(u = \\tan x\\) and \\(v = \\sec x\\).",
          "\\(\\dfrac{du}{dx} = \\sec^2 x\\) and \\(\\dfrac{dv}{dx} = \\sec x\\tan x\\).",
          "\\(\\dfrac{du}{dv} = \\dfrac{\\sec^2 x}{\\sec x\\tan x} = \\dfrac{\\sec x}{\\tan x} = \\dfrac{1}{\\sin x}\\).",
        ],
        answer: "\\(\\operatorname{cosec} x\\)",
      },
      selfCheckExample: {
        prompt: "Differentiate \\(x^3\\) with respect to \\(x^2\\).",
        steps: ["\\(\\dfrac{3x^2}{2x}\\), for \\(x \\ne 0\\)."],
        answer: "\\(\\dfrac{3x}{2}\\)",
      },
      practiceSet: [
        {
          prompt: "Differentiate \\(\\log x\\) with respect to \\(e^x\\).",
          answer: "\\(\\dfrac{1/x}{e^x} = \\dfrac{1}{x\\,e^x}\\)",
        },
        { prompt: "Differentiate \\(\\sin x\\) with respect to \\(\\cos x\\).", answer: "\\(-\\cot x\\)" },
      ],
      pyqExampleId: "72cae150-c625-4e28-9e74-e720e4f78006",
      traps: [
        {
          title: "Top and bottom swapped",
          body: "'Differentiate \\(x^4\\) with respect to \\(\\log x\\)' puts \\(4x^3\\) over \\(\\dfrac{1}{x}\\), giving \\(4x^4\\). Turning the fraction over answers the opposite question.",
        },
        {
          title: "Answering with du/dx alone",
          body: "The derivative with respect to v is not \\(\\dfrac{du}{dx}\\). Both derivatives must be found and divided.",
        },
      ],
    },
  ],
};
