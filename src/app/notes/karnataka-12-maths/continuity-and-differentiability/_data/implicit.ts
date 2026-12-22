import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_CD_IMPLICIT_NOTE: SubtopicNote = {
  subtopicName: "Derivatives of Implicit and Inverse Trigonometric Functions",
  title: "Implicit Equations and Inverse Trigonometric Functions",
  oneLineDefinition:
    "Differentiate an equation in x and y term by term, giving every term in y a factor dy/dx; an inverse trigonometric function has its derivative only inside the open interval where the root in its formula is not zero.",
  whyItMatters:
    "7 questions. Five are implicit equations: 2x + 3y = sin y as a 2-mark question twice (2024 and 2026 Exam 2), √x + √y = √10 to show a relation (2025, 2 marks), and two one-mark parts, the slope of xy = 81 at x = 9 (2026 Exam 2, a blank) and dy/dx for x − y = π (2026 Exam 1, an MCQ). Two are one-mark inverse trigonometric parts: the derivative of sin⁻¹(cos x) (2025, a blank) and the interval where the derivative of sin⁻¹x exists (2026 Exam 1, an MCQ).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kamcd-implicit",
      name: "Implicit differentiation",
      intuition:
        "Often x and y are tangled in one equation and pulling y out is hard or impossible. You do not need to. y still depends on x, so differentiate both sides as they stand, and each time you differentiate something made of y the chain rule adds dy/dx.",
      definition:
        "- Differentiate every term on both sides with respect to x.\n" +
        "- A term in x alone is differentiated as usual and carries no \\(\\dfrac{dy}{dx}\\).\n" +
        "- A term in y carries a factor \\(\\dfrac{dy}{dx}\\): \\(\\dfrac{d}{dx}\\cos y = -\\sin y\\,\\dfrac{dy}{dx}\\), \\(\\dfrac{d}{dx}y^3 = 3y^2\\dfrac{dy}{dx}\\).\n" +
        "- A product of x and y needs the product rule: \\(\\dfrac{d}{dx}(xy^2) = y^2 + 2xy\\dfrac{dy}{dx}\\).\n" +
        "- Gather the \\(\\dfrac{dy}{dx}\\) terms on one side, take \\(\\dfrac{dy}{dx}\\) out as a factor and divide.\n" +
        "- If y comes out easily (as in \\(xy = k\\) or \\(x + y = k\\) for a constant k), making y the subject is just as good.",
      formula: {
        label: "Differentiating a function of y",
        latex: "\\frac{d}{dx}g(y) = g'(y)\\,\\frac{dy}{dx}",
      },
      authoredExample: {
        prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(xy^2 - x^3 = 6\\).",
        steps: [
          "Product rule on \\(xy^2\\): \\(y^2 + 2xy\\dfrac{dy}{dx}\\).",
          "Differentiate the rest: \\(y^2 + 2xy\\dfrac{dy}{dx} - 3x^2 = 0\\).",
          "Collect: \\(2xy\\dfrac{dy}{dx} = 3x^2 - y^2\\).",
        ],
        answer: "\\(\\dfrac{dy}{dx} = \\dfrac{3x^2 - y^2}{2xy}\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(y^3 = 2x + 1\\).",
        steps: ["\\(3y^2\\dfrac{dy}{dx} = 2\\)."],
        answer: "\\(\\dfrac{dy}{dx} = \\dfrac{2}{3y^2}\\)",
      },
      practiceSet: [
        {
          prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(\\sin(xy) = x\\).",
          answer: "\\(\\cos(xy)\\left(y + x\\dfrac{dy}{dx}\\right) = 1\\), so \\(\\dfrac{dy}{dx} = \\dfrac{\\sec(xy) - y}{x}\\)",
        },
        {
          prompt: "Find the slope of \\(x^2 + y^2 = 25\\) at the point \\((3, 4)\\).",
          answer: "\\(\\dfrac{dy}{dx} = -\\dfrac{x}{y} = -\\dfrac{3}{4}\\)",
        },
      ],
      pyqExampleId: "7900337d-26aa-4564-97aa-9813fe815ee2",
      traps: [
        {
          title: "Is the trigonometric term in x or in y?",
          body: "A sine of y gives \\(\\cos y\\,\\dfrac{dy}{dx}\\), and that term must be moved across to join the other \\(\\dfrac{dy}{dx}\\) term. A sine of x gives plain \\(\\cos x\\). Read the letter before you differentiate.",
        },
        {
          title: "A y term without dy/dx",
          body: "\\(\\dfrac{d}{dx}y^4 = 4y^3\\dfrac{dy}{dx}\\), not \\(4y^3\\). Leaving out the factor treats y as a constant, which it is not.",
        },
        {
          title: "Show that: end on the exact form asked",
          body: "When the question says 'show that \\(\\dfrac{dy}{dx} + \\ldots = 0\\)', finding \\(\\dfrac{dy}{dx}\\) is not the last step. Write the final line in the very form printed, or the last mark is lost.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamcd-invtrig",
      name: "Derivatives of inverse trigonometric functions and where they exist",
      intuition:
        "An inverse trigonometric function is differentiated by turning it round: from y = cos⁻¹x write cos y = x and differentiate implicitly. The answer has a square root in the bottom, and the derivative lives only where that root is a positive number.",
      definition:
        "- \\(\\dfrac{d}{dx}\\sin^{-1}x = \\dfrac{1}{\\sqrt{1 - x^2}}\\) and \\(\\dfrac{d}{dx}\\cos^{-1}x = -\\dfrac{1}{\\sqrt{1 - x^2}}\\), both for \\(x \\in (-1, 1)\\).\n" +
        "- \\(\\dfrac{d}{dx}\\tan^{-1}x = \\dfrac{1}{1 + x^2}\\) for every real x.\n" +
        "- At \\(x = \\pm 1\\) the root \\(\\sqrt{1 - x^2}\\) is 0, so the derivative of \\(\\sin^{-1}x\\) does not exist there, although \\(\\sin^{-1}x\\) itself is defined there.\n" +
        "- With an inside function u, multiply by \\(\\dfrac{du}{dx}\\) (the chain rule).\n" +
        "- Simplify first when you can: for \\(0 < x < \\pi\\), \\(\\sin^{-1}(\\cos x) = \\dfrac{\\pi}{2} - x\\), whose derivative is \\(-1\\).",
      formula: {
        label: "Inverse sine and inverse cosine",
        latex: "\\frac{d}{dx}\\sin^{-1}x = \\frac{1}{\\sqrt{1 - x^2}}, \\qquad \\frac{d}{dx}\\cos^{-1}x = -\\frac{1}{\\sqrt{1 - x^2}}",
      },
      authoredExample: {
        prompt: "Starting from \\(\\cos y = x\\), find the derivative of \\(\\cos^{-1}x\\) and say where it exists.",
        steps: [
          "Let \\(y = \\cos^{-1}x\\), so \\(\\cos y = x\\) with \\(0 \\le y \\le \\pi\\).",
          "Differentiate with respect to x: \\(-\\sin y\\,\\dfrac{dy}{dx} = 1\\), so \\(\\dfrac{dy}{dx} = -\\dfrac{1}{\\sin y}\\).",
          "For y in this range \\(\\sin y \\ge 0\\), so \\(\\sin y = \\sqrt{1 - \\cos^2 y} = \\sqrt{1 - x^2}\\).",
          "This is not zero only when \\(x \\ne \\pm 1\\).",
        ],
        answer: "\\(\\dfrac{d}{dx}\\cos^{-1}x = -\\dfrac{1}{\\sqrt{1 - x^2}}\\), for \\(-1 < x < 1\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\dfrac{d}{dx}\\tan^{-1}(x^3)\\).",
        steps: ["\\(\\dfrac{1}{1 + (x^3)^2}\\cdot 3x^2\\)."],
        answer: "\\(\\dfrac{3x^2}{1 + x^6}\\)",
      },
      practiceSet: [
        {
          prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(y = \\cos^{-1}(\\cos x)\\), \\(0 < x < \\pi\\).",
          answer: "\\(y = x\\) in this range, so \\(\\dfrac{dy}{dx} = 1\\)",
        },
        {
          prompt: "Find \\(\\dfrac{d}{dx}\\sin^{-1}\\dfrac{x}{3}\\), \\(-3 < x < 3\\).",
          answer: "\\(\\dfrac{1}{\\sqrt{1 - x^2/9}}\\cdot\\dfrac{1}{3} = \\dfrac{1}{\\sqrt{9 - x^2}}\\)",
        },
      ],
      pyqExampleId: "8a50c625-a60b-4975-8b02-cc02f1f758d6",
      traps: [
        {
          title: "Square brackets at the ends",
          body: "The inverse sine is defined on a closed interval, but its derivative is not: at each end the root in the bottom becomes zero. The interval for the derivative is open, with round brackets.",
        },
        {
          title: "Domain or range?",
          body: "The angles that the inverse sine gives back form its range. A question about where the derivative exists is asking about the inputs x, so the answer is part of the domain, not the range.",
        },
        {
          title: "Differentiating a messy inverse directly",
          body: "For \\(\\sin^{-1}(\\cos x)\\) or \\(\\cos^{-1}(\\sin x)\\), write the inside as a sine or cosine of an angle in the right range first. The expression becomes a line in x, and its derivative is a constant.",
        },
      ],
    },
  ],
};
