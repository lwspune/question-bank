import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_CD_SECOND_NOTE: SubtopicNote = {
  subtopicName: "Second Order Derivatives",
  title: "Second Order Derivatives and Showing a Relation",
  oneLineDefinition:
    "The second derivative is the derivative of the first derivative; in a show-that question, clear any fraction in dy/dx before differentiating again.",
  whyItMatters:
    "3 questions, all written, one in each paper from 2024 to 2026, and every one asks you to show a relation: y = 3 cos(log x) + 4 sin(log x) (2024), y = sin⁻¹x (2025) and y = (tan⁻¹x)² (2026). Each is won by multiplying the first derivative across before differentiating again.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmcd-second",
      name: "The second derivative and a relation in y",
      intuition:
        "The second derivative is the derivative of the first derivative. In a show-that question, find y′ and y″, put them into the left side and simplify until it becomes the right side.",
      definition:
        "- \\(\\dfrac{d^2y}{dx^2} = \\dfrac{d}{dx}\\left(\\dfrac{dy}{dx}\\right)\\), also written \\(f''(x)\\), \\(y''\\) or \\(y_2\\).\n" +
        "- To show a relation: find \\(\\dfrac{dy}{dx}\\), then \\(\\dfrac{d^2y}{dx^2}\\), substitute both into the left side and simplify to the right side. Write every line.\n" +
        "- When the function comes back after two steps (sine and cosine, or \\(e^{x}\\) and \\(e^{-x}\\)), write the second derivative in terms of y.\n" +
        "- If the first derivative carries a factor such as \\(\\dfrac{1}{x}\\), multiply it across before differentiating again. It saves a quotient rule.",
      formula: {
        label: "Second order derivative",
        latex: "\\frac{d^2y}{dx^2} = \\frac{d}{dx}\\left(\\frac{dy}{dx}\\right)",
      },
      authoredExample: {
        prompt:
          "If \\(y = 4e^{x} + e^{-2x}\\), show that \\(\\dfrac{d^2y}{dx^2} + \\dfrac{dy}{dx} - 2y = 0\\).",
        steps: [
          "\\(\\dfrac{dy}{dx} = 4e^{x} - 2e^{-2x}\\).",
          "\\(\\dfrac{d^2y}{dx^2} = 4e^{x} + 4e^{-2x}\\).",
          "Left side: \\((4e^{x} + 4e^{-2x}) + (4e^{x} - 2e^{-2x}) - 2(4e^{x} + e^{-2x})\\).",
          "The \\(e^{x}\\) terms: \\(4 + 4 - 8 = 0\\). The \\(e^{-2x}\\) terms: \\(4 - 2 - 2 = 0\\).",
        ],
        answer: "The left side is 0, as required.",
      },
      selfCheckExample: {
        prompt: "Find \\(\\dfrac{d^2y}{dx^2}\\) if \\(y = x^4 + \\sin 2x\\).",
        steps: ["\\(\\dfrac{dy}{dx} = 4x^3 + 2\\cos 2x\\), then differentiate again."],
        answer: "\\(12x^2 - 4\\sin 2x\\)",
      },
      practiceSet: [
        {
          prompt: "If \\(y = A\\sin 5x + B\\cos 5x\\), express \\(\\dfrac{d^2y}{dx^2}\\) in terms of y.",
          answer: "\\(-25y\\)",
        },
        { prompt: "Find \\(\\dfrac{d^2y}{dx^2}\\) if \\(y = x\\log x\\).", answer: "\\(\\dfrac{1}{x}\\)" },
      ],
      pyqExampleId: "728faaf6-9240-4edd-9f50-3c021a0d6756",
      traps: [
        {
          title: "Only the answer line",
          body: "A show-that answer earns its marks in the lines: \\(y'\\), \\(y''\\), the substitution and the simplification. Writing 'hence shown' after skipping them loses most of the marks.",
        },
        {
          title: "Differentiating a product again",
          body: "After multiplying across, \\(x\\dfrac{dy}{dx}\\) is a product. Its derivative is \\(x\\dfrac{d^2y}{dx^2} + \\dfrac{dy}{dx}\\), not \\(x\\dfrac{d^2y}{dx^2}\\) alone.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmcd-clear",
      name: "Clear the fraction, then differentiate again",
      intuition:
        "When dy/dx is a fraction, such as 1 over a root, do not differentiate the fraction. Multiply across first so that one side is a product, then differentiate both sides once more with the product rule.",
      definition:
        "- Write the first derivative with no fraction: \\(\\dfrac{dy}{dx} = \\dfrac{1}{1 + x^2}\\) becomes \\((1 + x^2)\\dfrac{dy}{dx} = 1\\).\n" +
        "- Differentiate both sides with the product rule: \\((1 + x^2)\\dfrac{d^2y}{dx^2} + 2x\\dfrac{dy}{dx} = 0\\).\n" +
        "- If a square root is left, multiply through by it, or square both sides first.\n" +
        "- Compare with the relation asked, and multiply by any factor it still needs.",
      formula: {
        label: "Clearing the fraction",
        latex: "p(x)\\frac{dy}{dx} = q(x) \\;\\Rightarrow\\; p(x)\\frac{d^2y}{dx^2} + p'(x)\\frac{dy}{dx} = q'(x)",
      },
      authoredExample: {
        prompt:
          "If \\(y = e^{\\tan^{-1}x}\\), show that \\((1 + x^2)\\dfrac{d^2y}{dx^2} + (2x - 1)\\dfrac{dy}{dx} = 0\\).",
        steps: [
          "\\(\\dfrac{dy}{dx} = e^{\\tan^{-1}x}\\cdot\\dfrac{1}{1 + x^2} = \\dfrac{y}{1 + x^2}\\).",
          "Clear the fraction: \\((1 + x^2)\\dfrac{dy}{dx} = y\\).",
          "Differentiate both sides: \\((1 + x^2)\\dfrac{d^2y}{dx^2} + 2x\\dfrac{dy}{dx} = \\dfrac{dy}{dx}\\).",
          "Bring \\(\\dfrac{dy}{dx}\\) to the left: \\((1 + x^2)\\dfrac{d^2y}{dx^2} + (2x - 1)\\dfrac{dy}{dx} = 0\\).",
        ],
        answer: "The relation is shown.",
      },
      selfCheckExample: {
        prompt:
          "If \\(y = e^{2\\sin^{-1}x}\\), show that \\((1 - x^2)\\dfrac{d^2y}{dx^2} - x\\dfrac{dy}{dx} - 4y = 0\\).",
        steps: [
          "\\(\\sqrt{1 - x^2}\\,\\dfrac{dy}{dx} = 2y\\). Square: \\((1 - x^2)\\left(\\dfrac{dy}{dx}\\right)^2 = 4y^2\\).",
          "Differentiate: \\(-2x\\left(\\dfrac{dy}{dx}\\right)^2 + 2(1 - x^2)\\dfrac{dy}{dx}\\dfrac{d^2y}{dx^2} = 8y\\dfrac{dy}{dx}\\), then divide by \\(2\\dfrac{dy}{dx}\\).",
        ],
        answer: "\\((1 - x^2)\\dfrac{d^2y}{dx^2} - x\\dfrac{dy}{dx} - 4y = 0\\)",
      },
      practiceSet: [
        {
          prompt:
            "If \\(y = \\log\\left(x + \\sqrt{1 + x^2}\\right)\\), show that \\((1 + x^2)\\dfrac{d^2y}{dx^2} + x\\dfrac{dy}{dx} = 0\\).",
          answer:
            "\\(\\dfrac{dy}{dx} = \\dfrac{1}{\\sqrt{1 + x^2}}\\); square to \\((1 + x^2)\\left(\\dfrac{dy}{dx}\\right)^2 = 1\\), differentiate and divide by \\(2\\dfrac{dy}{dx}\\)",
        },
        {
          prompt: "If \\(y = e^{x^2}\\), show that \\(\\dfrac{d^2y}{dx^2} - 2x\\dfrac{dy}{dx} - 2y = 0\\).",
          answer: "\\(\\dfrac{dy}{dx} = 2xy\\), so \\(\\dfrac{d^2y}{dx^2} = 2y + 2x\\dfrac{dy}{dx}\\)",
        },
      ],
      pyqExampleId: "b922b445-5430-4b3b-b38c-adf50def0517",
      traps: [
        {
          title: "Differentiating the fraction directly",
          body: "Taking the derivative of \\(\\dfrac{1}{\\sqrt{1 - x^2}}\\) works, but it is long and the relation is hard to see. Clearing the fraction first leads straight to it.",
        },
        {
          title: "The derivative of a square root",
          body: "\\(\\dfrac{d}{dx}\\sqrt{1 - x^2} = \\dfrac{-x}{\\sqrt{1 - x^2}}\\). The minus sign from the inside is where the minus sign in the final relation comes from.",
        },
        {
          title: "Multiplying only one term at the end",
          body: "If the relation asked has a higher power of the bracket in front than your line has, multiply every term of the equation by that bracket once more, including the right side.",
        },
      ],
    },
  ],
};
