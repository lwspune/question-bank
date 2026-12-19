import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_CD_PARAMETRIC_NOTE: SubtopicNote = {
  subtopicName: "Derivatives of Functions in Parametric Form",
  title: "Derivatives of Functions in Parametric Form",
  oneLineDefinition:
    "When x and y are both given in terms of a parameter t or θ, dy/dx is dy/dt divided by dx/dt.",
  whyItMatters:
    "6 questions: 2 each in 2023, 2024 and 2026, half MCQs and half 2-mark answers. x = a(1 − cos θ), y = a(θ + sin θ) was set twice (written in 2023, an MCQ in 2026), with answer cot(θ/2). The others are a cos²θ with b sin²θ, a sec θ with b tan θ, √(1 + t²) with √(1 − t²), and the parabola x = at², y = 2at.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmcd-param",
      name: "dy/dx from a parameter",
      intuition:
        "Both x and y move as the parameter changes. Divide how fast y changes by how fast x changes, and the parameter's own speed cancels.",
      definition:
        "- If \\(x = f(t)\\) and \\(y = g(t)\\), then \\(\\dfrac{dy}{dx} = \\dfrac{dy/dt}{dx/dt}\\), provided \\(\\dfrac{dx}{dt} \\neq 0\\).\n" +
        "- Find the two derivatives separately, each with the chain rule, then divide.\n" +
        "- Simplify the answer: common factors cancel, and \\(1 + \\cos\\theta = 2\\cos^2\\dfrac{\\theta}{2}\\), \\(1 - \\cos\\theta = 2\\sin^2\\dfrac{\\theta}{2}\\), \\(\\sin\\theta = 2\\sin\\dfrac{\\theta}{2}\\cos\\dfrac{\\theta}{2}\\) turn ratios into half-angle functions.\n" +
        "- The answer may stay in terms of the parameter.",
      formula: {
        label: "Parametric derivative",
        latex: "\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt}",
      },
      authoredExample: {
        prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(x = a\\cos^3\\theta\\), \\(y = a\\sin^3\\theta\\).",
        steps: [
          "\\(\\dfrac{dx}{d\\theta} = -3a\\cos^2\\theta\\sin\\theta\\) and \\(\\dfrac{dy}{d\\theta} = 3a\\sin^2\\theta\\cos\\theta\\).",
          "\\(\\dfrac{dy}{dx} = \\dfrac{3a\\sin^2\\theta\\cos\\theta}{-3a\\cos^2\\theta\\sin\\theta}\\).",
        ],
        answer: "\\(-\\tan\\theta\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(x = 2t + 1\\), \\(y = t^2 - 3\\).",
        steps: ["\\(\\dfrac{dy}{dt} = 2t\\), \\(\\dfrac{dx}{dt} = 2\\)."],
        answer: "t",
      },
      practiceSet: [
        { prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(x = a(\\theta - \\sin\\theta)\\), \\(y = a(1 - \\cos\\theta)\\).", answer: "\\(\\cot\\dfrac{\\theta}{2}\\)" },
        { prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(x = ct\\), \\(y = \\dfrac{c}{t}\\).", answer: "\\(-\\dfrac{1}{t^2}\\)" },
      ],
      pyqExampleId: "c1ce88c2-5785-4614-b2a0-445b023ec202",
      traps: [
        {
          title: "Dividing the wrong way",
          body: "It is \\(\\dfrac{dy/dt}{dx/dt}\\), y on top. The upside-down answer is a common wrong option.",
        },
        {
          title: "The sign of the cos derivative",
          body: "\\(\\dfrac{d}{d\\theta}(1 - \\cos\\theta) = \\sin\\theta\\) and \\(\\dfrac{d}{d\\theta}\\cos^2\\theta = -2\\cos\\theta\\sin\\theta\\). A lost minus sign flips the answer.",
        },
        {
          title: "Leaving a ratio unsimplified",
          body: "\\(\\dfrac{1 + \\cos\\theta}{\\sin\\theta}\\) is right but the options print \\(\\cot\\dfrac{\\theta}{2}\\). Use the half-angle forms to match.",
        },
      ],
    },
  ],
};
