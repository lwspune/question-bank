import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_CD_PARAMETRIC_NOTE: SubtopicNote = {
  subtopicName: "Derivatives of Functions in Parametric Form",
  title: "Derivatives in Parametric Form",
  oneLineDefinition:
    "When x and y are both given in terms of a parameter such as θ, dy/dx is dy/dθ divided by dx/dθ, provided dx/dθ is not zero.",
  whyItMatters:
    "1 question: the 2026 written answer asking for dy/dx when x = cos θ − cos 2θ and y = sin θ − sin 2θ. Each of the two derivatives needs the chain rule on its 2θ term, which brings a factor 2, and the minus signs have to be kept straight before you divide.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmcd-param",
      name: "dy/dx through a parameter",
      intuition:
        "Sometimes a curve is described by giving x and y separately in terms of a third variable, such as an angle θ or a number t. Find how fast each one changes with that variable. Their ratio is how fast y changes with x.",
      definition:
        "- If \\(x = f(\\theta)\\) and \\(y = g(\\theta)\\), then \\(\\dfrac{dy}{dx} = \\dfrac{dy/d\\theta}{dx/d\\theta}\\), provided \\(\\dfrac{dx}{d\\theta} \\ne 0\\).\n" +
        "- It comes from the chain rule: \\(\\dfrac{dy}{d\\theta} = \\dfrac{dy}{dx}\\cdot\\dfrac{dx}{d\\theta}\\).\n" +
        "- Each derivative may need the chain rule on its own: \\(\\dfrac{d}{d\\theta}\\sin k\\theta = k\\cos k\\theta\\) and \\(\\dfrac{d}{d\\theta}\\cos k\\theta = -k\\sin k\\theta\\).\n" +
        "- Write \\(\\dfrac{dx}{d\\theta}\\) and \\(\\dfrac{dy}{d\\theta}\\) on separate lines, then divide. Leave the answer in the parameter.",
      formula: {
        label: "Parametric form",
        latex: "\\frac{dy}{dx} = \\frac{dy/d\\theta}{dx/d\\theta}",
      },
      authoredExample: {
        prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(x = 2t^2\\) and \\(y = t^3 - t\\).",
        steps: [
          "\\(\\dfrac{dx}{dt} = 4t\\).",
          "\\(\\dfrac{dy}{dt} = 3t^2 - 1\\).",
          "\\(\\dfrac{dy}{dx} = \\dfrac{dy/dt}{dx/dt}\\), for \\(t \\ne 0\\).",
        ],
        answer: "\\(\\dfrac{dy}{dx} = \\dfrac{3t^2 - 1}{4t}\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(x = 3\\sin 4\\theta\\) and \\(y = 3\\cos 4\\theta\\).",
        steps: ["\\(\\dfrac{dx}{d\\theta} = 12\\cos 4\\theta\\) and \\(\\dfrac{dy}{d\\theta} = -12\\sin 4\\theta\\)."],
        answer: "\\(-\\tan 4\\theta\\)",
      },
      practiceSet: [
        {
          prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(x = \\theta^2 + 1\\) and \\(y = \\sin\\theta\\).",
          answer: "\\(\\dfrac{\\cos\\theta}{2\\theta}\\)",
        },
        {
          prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(x = \\log t\\) and \\(y = t^2 + 3\\), \\(t > 0\\).",
          answer: "\\(\\dfrac{2t}{1/t} = 2t^2\\)",
        },
      ],
      pyqExampleId: "617fe2a7-48b0-4d38-ad79-8a42c133aa22",
      traps: [
        {
          title: "Dividing the wrong way up",
          body: "The derivative of y goes on top. The upside-down ratio \\(\\dfrac{dx/d\\theta}{dy/d\\theta}\\) is \\(\\dfrac{dx}{dy}\\), the answer to a different question.",
        },
        {
          title: "No factor from a multiple angle",
          body: "\\(\\dfrac{d}{d\\theta}\\cos 5\\theta = -5\\sin 5\\theta\\). Writing \\(-\\sin 5\\theta\\) drops the factor from the inside angle.",
        },
        {
          title: "A sign slip in a difference of terms",
          body: "The derivative of \\(-\\cos k\\theta\\) is \\(+k\\sin k\\theta\\), and of \\(-\\sin k\\theta\\) is \\(-k\\cos k\\theta\\). Find each term's derivative with its own sign before you combine them.",
        },
      ],
    },
  ],
};
