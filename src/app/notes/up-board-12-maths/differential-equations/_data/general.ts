import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_DE_GENERAL_NOTE: SubtopicNote = {
  subtopicName: "General and Particular Solutions",
  title: "General and Particular Solutions",
  oneLineDefinition:
    "A family of curves with n arbitrary constants satisfies a differential equation of order n, found by differentiating n times and eliminating the constants.",
  whyItMatters:
    "9 questions: 3 in 2023, 5 in 2025 and 1 in 2026. Six form the differential equation of a family: y = a sin(x + b) in 2023 and 2025, y = A sin x + B cos x and y² = a(b² − x²) in 2023, and y = 2mx and y = 2ce^(2x)/(1 + ce^(2x)) in 2025. Three verify a solution or count constants: a cos x + b sin x satisfies d²y/dx² + y = 0 (2026), the e^(ax) cos bx family (2025), and the number of arbitrary constants for a fifth-order equation (a 2025 MCQ).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmde-form",
      name: "Forming the equation of a family of curves",
      intuition:
        "Each arbitrary constant takes one differentiation to remove. With two constants, differentiate twice, then combine the three equations so that both constants disappear.",
      definition:
        "- Count the arbitrary constants: n of them give an equation of order n.\n" +
        "- Differentiate the family n times.\n" +
        "- Eliminate the constants. Often the second derivative is a multiple of y itself (as with sin and cos), or dividing two equations cancels a constant.\n" +
        "- With one constant c, solve the family for c and differentiate that, so c disappears at once.",
      formula: {
        label: "Constants and order",
        latex: "n \\text{ arbitrary constants} \\Rightarrow \\text{a differential equation of order } n",
      },
      authoredExample: {
        prompt: "Form the differential equation of \\(y = Ae^{2x} + Be^{-2x}\\).",
        steps: [
          "\\(y' = 2Ae^{2x} - 2Be^{-2x}\\), \\(y'' = 4Ae^{2x} + 4Be^{-2x} = 4y\\).",
        ],
        answer: "d²y/dx² − 4y = 0",
      },
      selfCheckExample: {
        prompt: "Form the differential equation of \\(y = mx + 3\\).",
        steps: ["\\(m = \\dfrac{dy}{dx}\\); substitute back."],
        answer: "y = x dy/dx + 3",
      },
      practiceSet: [
        { prompt: "Form the differential equation of \\(y = ae^{3x}\\).", answer: "dy/dx = 3y" },
        { prompt: "Form the differential equation of the circles \\(x^2 + y^2 = r^2\\).", answer: "x + y dy/dx = 0" },
      ],
      pyqExampleId: "7c36a468-ef5d-4930-a0c1-81dca7698633",
      traps: [
        {
          title: "A constant left in",
          body: "If a or b survives in the answer, the work is not finished. The equation must hold for the whole family.",
        },
        {
          title: "Differentiating too often",
          body: "Two constants need exactly two differentiations. A third one raises the order for nothing.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmde-verify",
      name: "Verifying a solution, and arbitrary constants",
      intuition:
        "To check a solution, differentiate it as often as the equation needs and substitute. If both sides agree for every x, it is a solution.",
      definition:
        "- Find \\(y'\\) (and \\(y''\\) if needed) from the given function.\n" +
        "- Substitute into the left side and simplify; it must reduce to the right side.\n" +
        "- The **general solution** of an order-n equation has exactly n arbitrary constants; a **particular solution** has none.\n" +
        "- For \\(y = e^{ax}(\\ldots)\\), write \\(y' = ay + e^{ax}(\\ldots)\\) to keep the algebra short.",
      formula: {
        label: "Constants in the general solution",
        latex: "\\text{order } n \\Rightarrow n \\text{ arbitrary constants in the general solution}",
      },
      authoredExample: {
        prompt: "Verify that \\(y = e^{3x}\\) is a solution of \\(\\dfrac{d^2y}{dx^2} - 9y = 0\\).",
        steps: ["\\(y'' = 9e^{3x}\\), so \\(y'' - 9y = 9e^{3x} - 9e^{3x} = 0\\)."],
        answer: "It is a solution",
      },
      selfCheckExample: {
        prompt: "How many arbitrary constants are in the general solution of a third-order equation?",
        steps: ["One for each order."],
        answer: "3",
      },
      practiceSet: [
        { prompt: "Verify that y = x² + 2x satisfies d²y/dx² = 2.", answer: "y″ = 2, so it does" },
        { prompt: "Is y = sin 2x a solution of y″ + 4y = 0?", answer: "Yes" },
      ],
      pyqExampleId: "09f35622-a417-4444-9610-0a20d5cf7f5c",
      traps: [
        {
          title: "Checking at one point",
          body: "A solution must satisfy the equation for every x, not just at one value.",
        },
        {
          title: "Constants that merge",
          body: "In y = a e^(x + b) the two constants combine into one, a·eᵇ, so the family needs an equation of order 1, not 2.",
        },
      ],
    },
  ],
};
