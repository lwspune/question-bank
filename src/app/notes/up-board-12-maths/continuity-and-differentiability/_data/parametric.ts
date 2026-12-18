import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_CD_PARAMETRIC_NOTE: SubtopicNote = {
  subtopicName: "Derivatives of Functions in Parametric Form",
  title: "Derivatives in Parametric Form",
  oneLineDefinition:
    "When x and y are both given in terms of a parameter t, dy/dx is dy/dt divided by dx/dt; the same division differentiates one function with respect to another.",
  whyItMatters:
    "10 questions: 4 in 2023, 3 in 2024 and 3 in 2026. The cycloid-type pairs x = a(θ ± sin θ), y = a(1 ∓ cos θ) came twice in 2024, and x = a(cos t + log tan(t/2)), y = a sin t in 2023. Others ask for the value at a point: a quadratic pair at (2, −1) in 2024 and x = a sin³t, y = b cos³t at t = π/2 in 2026. In 2026 sin²x was differentiated with respect to e^(cos x).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmcd-parametric",
      name: "dy/dx from a parameter",
      intuition:
        "As t changes, x and y both change at their own rates. The slope of the curve is how fast y changes compared with x, which is the ratio of the two rates: dy/dt over dx/dt. Simplify with trigonometric identities at the end, and put in a value of t if one is asked for.",
      definition:
        "- \\(\\dfrac{dy}{dx} = \\dfrac{dy/dt}{dx/dt}\\), provided \\(\\dfrac{dx}{dt} \\ne 0\\).\n" +
        "- For pairs like \\(x = a(\\theta + \\sin\\theta)\\), \\(y = a(1 - \\cos\\theta)\\): differentiate each, divide, then simplify with half-angle identities.\n" +
        "- Half-angle identities help: \\(1 - \\cos\\theta = 2\\sin^2\\dfrac{\\theta}{2}\\), \\(1 + \\cos\\theta = 2\\cos^2\\dfrac{\\theta}{2}\\), \\(\\sin\\theta = 2\\sin\\dfrac{\\theta}{2}\\cos\\dfrac{\\theta}{2}\\).\n" +
        "- **At a point (x, y):** first find the value of t that gives that point, then substitute it in dy/dx.\n" +
        "- \\(\\dfrac{d}{dt}\\log\\tan\\dfrac{t}{2} = \\dfrac{1}{\\sin t}\\).",
      formula: {
        label: "Parametric derivative",
        latex: "\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt}",
      },
      authoredExample: {
        prompt: "\\(x = 3\\cos t\\), \\(y = 3\\sin t\\). Find \\(\\dfrac{dy}{dx}\\) at \\(t = \\dfrac{\\pi}{4}\\).",
        steps: [
          "\\(\\dfrac{dx}{dt} = -3\\sin t\\), \\(\\dfrac{dy}{dt} = 3\\cos t\\).",
          "\\(\\dfrac{dy}{dx} = -\\cot t = -1\\) at \\(t = \\dfrac{\\pi}{4}\\).",
        ],
        answer: "−1",
      },
      selfCheckExample: {
        prompt: "\\(x = 2t\\), \\(y = t^3\\). Find \\(\\dfrac{dy}{dx}\\).",
        steps: ["\\(\\dfrac{3t^2}{2}\\)."],
        answer: "3t²/2",
      },
      practiceSet: [
        { prompt: "x = t + 1/t, y = t − 1/t. Find dy/dx.", answer: "(t² + 1)/(t² − 1)" },
        { prompt: "x = e^t, y = e^(2t). Find dy/dx in terms of x.", answer: "2e^t = 2x" },
      ],
      pyqExampleId: "47edc287-1deb-4a55-b355-f275d911bb21",
      traps: [
        {
          title: "Dividing the wrong way",
          body: "dy/dx is (dy/dt) ÷ (dx/dt). Inverting it gives dx/dy, a different answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmcd-wrt",
      name: "Differentiating one function with respect to another",
      intuition:
        "\"Differentiate u with respect to v\" treats x as the hidden parameter: both u and v are functions of x, so du/dv is du/dx over dv/dx, exactly as in parametric form.",
      definition:
        "- \\(\\dfrac{du}{dv} = \\dfrac{du/dx}{dv/dx}\\).\n" +
        "- Find each derivative with respect to x, divide, and simplify.\n" +
        "- If one of them simplifies first (such as an inverse function that is a multiple of \\(\\tan^{-1}x\\)), simplify before differentiating.",
      formula: {
        label: "With respect to a function",
        latex: "\\frac{du}{dv} = \\frac{du/dx}{dv/dx}",
      },
      authoredExample: {
        prompt: "Differentiate \\(x^3\\) with respect to \\(x^2\\).",
        steps: ["\\(\\dfrac{3x^2}{2x} = \\dfrac{3x}{2}\\)."],
        answer: "3x/2",
      },
      selfCheckExample: {
        prompt: "Differentiate \\(\\sin x\\) with respect to \\(\\cos x\\).",
        steps: ["\\(\\dfrac{\\cos x}{-\\sin x}\\)."],
        answer: "−cot x",
      },
      practiceSet: [
        { prompt: "Differentiate eˣ with respect to log x.", answer: "x eˣ" },
      ],
      pyqExampleId: "4751e2c2-7393-4d63-b1db-065160ec23bd",
      traps: [
        {
          title: "Differentiating u with respect to x only",
          body: "The question names a second function. Divide by its derivative; d(sin²x)/dx alone is not the answer.",
        },
      ],
    },
  ],
};
