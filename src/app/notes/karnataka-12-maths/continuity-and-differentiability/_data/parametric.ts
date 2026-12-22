import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_CD_PARAMETRIC_NOTE: SubtopicNote = {
  subtopicName: "Derivatives of Functions in Parametric Form",
  title: "Derivatives in Parametric Form",
  oneLineDefinition:
    "When x and y are both given in terms of a parameter, dy/dx is dy/dt divided by dx/dt, simplified to a single expression in the parameter.",
  whyItMatters:
    "4 questions, all written. One is a 2-mark pair, x = sin t and y = cos 2t (2026 Exam 1). Three are 3-mark answers: the pair a(θ + sin θ), a(1 − cos θ) (2024), its twin a(θ − sin θ), a(1 − cos θ) (2026 Exam 2), and x = a(cos t + log tan(t/2)), y = a sin t (2025). Each of the three ends with a half-angle or Pythagoras step that turns the quotient into one trigonometric ratio.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kamcd-param",
      name: "dy/dx through a parameter",
      intuition:
        "Picture a point moving along a curve as time t runs on. You know how fast x changes with t and how fast y changes with t. Dividing one rate by the other tells you how y changes against x, and the time cancels out.",
      definition:
        "- If \\(x = f(t)\\) and \\(y = g(t)\\), then \\(\\dfrac{dy}{dx} = \\dfrac{dy/dt}{dx/dt}\\), wherever \\(\\dfrac{dx}{dt} \\ne 0\\).\n" +
        "- It comes from the chain rule: \\(\\dfrac{dy}{dt} = \\dfrac{dy}{dx}\\cdot\\dfrac{dx}{dt}\\).\n" +
        "- A board answer shows three lines: \\(\\dfrac{dx}{dt}\\), \\(\\dfrac{dy}{dt}\\), then the quotient, simplified.\n" +
        "- Leave the answer in terms of the parameter unless the question asks for x and y.",
      formula: {
        label: "Parametric form",
        latex: "\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt}",
      },
      authoredExample: {
        prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(x = \\sec t\\) and \\(y = \\tan t\\).",
        steps: [
          "\\(\\dfrac{dx}{dt} = \\sec t\\tan t\\).",
          "\\(\\dfrac{dy}{dt} = \\sec^2 t\\).",
          "\\(\\dfrac{dy}{dx} = \\dfrac{\\sec^2 t}{\\sec t\\tan t} = \\dfrac{\\sec t}{\\tan t} = \\dfrac{1/\\cos t}{\\sin t/\\cos t} = \\dfrac{1}{\\sin t}\\).",
        ],
        answer: "\\(\\dfrac{dy}{dx} = \\operatorname{cosec} t\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(x = \\log t\\) and \\(y = t^2\\), \\(t > 0\\).",
        steps: ["\\(\\dfrac{dy}{dt} = 2t\\) and \\(\\dfrac{dx}{dt} = \\dfrac{1}{t}\\)."],
        answer: "\\(2t^2\\)",
      },
      practiceSet: [
        {
          prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(x = 4\\cos t\\) and \\(y = 3\\sin t\\).",
          answer: "\\(\\dfrac{3\\cos t}{-4\\sin t} = -\\dfrac{3}{4}\\cot t\\)",
        },
        {
          prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(x = t^2\\) and \\(y = 2\\sin t\\).",
          answer: "\\(\\dfrac{2\\cos t}{2t} = \\dfrac{\\cos t}{t}\\)",
        },
      ],
      pyqExampleId: "fa1d2cd3-a142-447c-9173-6f4cb9f2ad7d",
      traps: [
        {
          title: "The fraction upside down",
          body: "The derivative of y goes on top. \\(\\dfrac{dx/dt}{dy/dt}\\) is the rate of x against y, the opposite of what is asked.",
        },
        {
          title: "Losing the minus sign of the cosine",
          body: "\\(\\dfrac{d}{dt}\\cos(kt) = -k\\sin(kt)\\). The minus sign and the factor k both come out; dropping either changes the answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamcd-halfangle",
      name: "Finishing with a half-angle or Pythagoras step",
      intuition:
        "Many board pairs give a quotient like sin θ over 1 minus cos θ. It looks unfinished, and it is. The half-angle formulas turn the top and the bottom into products that share a factor, and after cancelling you are left with a single tangent or cotangent.",
      definition:
        "- Half-angle forms: \\(1 - \\cos\\theta = 2\\sin^2\\dfrac{\\theta}{2}\\), \\(1 + \\cos\\theta = 2\\cos^2\\dfrac{\\theta}{2}\\), \\(\\sin\\theta = 2\\sin\\dfrac{\\theta}{2}\\cos\\dfrac{\\theta}{2}\\).\n" +
        "- So \\(\\dfrac{\\sin\\theta}{1 + \\cos\\theta} = \\tan\\dfrac{\\theta}{2}\\) and \\(\\dfrac{\\sin\\theta}{1 - \\cos\\theta} = \\cot\\dfrac{\\theta}{2}\\).\n" +
        "- For \\(x = a(\\theta \\pm \\sin\\theta)\\), \\(\\dfrac{dx}{d\\theta} = a(1 \\pm \\cos\\theta)\\): the sign in x decides whether the answer is a tangent or a cotangent.\n" +
        "- A log of a tangent: \\(\\dfrac{d}{dt}\\log\\tan\\dfrac{t}{2} = \\dfrac{1}{\\tan(t/2)}\\cdot\\dfrac{1}{2}\\sec^2\\dfrac{t}{2} = \\dfrac{1}{\\sin t}\\).\n" +
        "- Pythagoras: \\(\\dfrac{1}{\\sin t} - \\sin t = \\dfrac{1 - \\sin^2 t}{\\sin t} = \\dfrac{\\cos^2 t}{\\sin t}\\).",
      formula: {
        label: "The two half-angle quotients",
        latex: "\\frac{\\sin\\theta}{1 + \\cos\\theta} = \\tan\\frac{\\theta}{2}, \\qquad \\frac{\\sin\\theta}{1 - \\cos\\theta} = \\cot\\frac{\\theta}{2}",
      },
      authoredExample: {
        prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(x = 1 - \\cos\\theta\\) and \\(y = \\theta - \\sin\\theta\\).",
        steps: [
          "\\(\\dfrac{dx}{d\\theta} = \\sin\\theta\\).",
          "\\(\\dfrac{dy}{d\\theta} = 1 - \\cos\\theta\\).",
          "\\(\\dfrac{dy}{dx} = \\dfrac{1 - \\cos\\theta}{\\sin\\theta} = \\dfrac{2\\sin^2\\frac{\\theta}{2}}{2\\sin\\frac{\\theta}{2}\\cos\\frac{\\theta}{2}}\\).",
          "Cancel \\(2\\sin\\dfrac{\\theta}{2}\\).",
        ],
        answer: "\\(\\dfrac{dy}{dx} = \\tan\\dfrac{\\theta}{2}\\)",
      },
      selfCheckExample: {
        prompt: "Simplify \\(\\dfrac{1 - \\cos 2\\theta}{\\sin 2\\theta}\\).",
        steps: ["\\(\\dfrac{2\\sin^2\\theta}{2\\sin\\theta\\cos\\theta}\\)."],
        answer: "\\(\\tan\\theta\\)",
      },
      practiceSet: [
        {
          prompt:
            "Find \\(\\dfrac{dy}{dx}\\) if \\(x = a(\\cos\\theta + \\theta\\sin\\theta)\\) and \\(y = a(\\sin\\theta - \\theta\\cos\\theta)\\).",
          answer: "\\(\\dfrac{dx}{d\\theta} = a\\theta\\cos\\theta\\), \\(\\dfrac{dy}{d\\theta} = a\\theta\\sin\\theta\\), so \\(\\tan\\theta\\)",
        },
        {
          prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(x = 2\\theta - \\sin 2\\theta\\) and \\(y = 1 - \\cos 2\\theta\\).",
          answer: "\\(\\dfrac{2\\sin 2\\theta}{2 - 2\\cos 2\\theta} = \\dfrac{\\sin 2\\theta}{1 - \\cos 2\\theta} = \\cot\\theta\\)",
        },
      ],
      pyqExampleId: "f3a1973c-139e-4fdd-9d4b-d706ee02d151",
      traps: [
        {
          title: "Stopping at the raw quotient",
          body: "A quotient of sine over one plus or minus cosine is not the finished answer in a 3-mark question. The half-angle step that turns it into one ratio is where the last mark sits.",
        },
        {
          title: "Mixing up the two half-angle forms",
          body: "One minus cosine gives twice a sine squared; one plus cosine gives twice a cosine squared. Swap them and a tangent becomes a cotangent.",
        },
        {
          title: "Plus or minus inside x",
          body: "The pairs with \\(\\theta + \\sin\\theta\\) and \\(\\theta - \\sin\\theta\\) look alike but differentiate to \\(1 + \\cos\\theta\\) and \\(1 - \\cos\\theta\\). Copy the sign from the question before you start.",
        },
      ],
    },
  ],
};
