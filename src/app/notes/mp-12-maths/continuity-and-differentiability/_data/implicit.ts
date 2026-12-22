import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_CD_IMPLICIT_NOTE: SubtopicNote = {
  subtopicName: "Derivatives of Implicit and Inverse Trigonometric Functions",
  title: "Implicit Equations and Inverse Trigonometric Functions",
  oneLineDefinition:
    "Differentiate an equation in x and y term by term, giving every y term a factor dy/dx, and simplify an inverse trigonometric function by a substitution before differentiating it.",
  whyItMatters:
    "4 questions, all written answers. One is sin⁻¹(2x/(1 + x²)), done by putting x = tan θ (2023, an OR). The other three are implicit equations, one in each paper from 2024 to 2026: 2x + 3y = sin x (2024), 2x + 3y = sin y (2025) and y + sin y = cos x (2026, an OR). The 2024 and 2025 equations differ in one letter, and that letter decides whether dy/dx appears on the right side.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmcd-implicit",
      name: "Implicit differentiation",
      intuition:
        "When x and y are mixed in one equation, there is no need to solve for y. Differentiate both sides with respect to x as they stand. y is a function of x, so every term in y brings a factor dy/dx by the chain rule.",
      definition:
        "- Differentiate every term of both sides with respect to x.\n" +
        "- A term in x alone is differentiated as usual, with no \\(\\dfrac{dy}{dx}\\): \\(\\dfrac{d}{dx}\\sin x = \\cos x\\).\n" +
        "- A term in y gets a factor \\(\\dfrac{dy}{dx}\\): \\(\\dfrac{d}{dx}\\sin y = \\cos y\\,\\dfrac{dy}{dx}\\) and \\(\\dfrac{d}{dx}y^2 = 2y\\,\\dfrac{dy}{dx}\\).\n" +
        "- A product of x and y needs the product rule: \\(\\dfrac{d}{dx}(x^2y) = 2xy + x^2\\dfrac{dy}{dx}\\).\n" +
        "- Bring every \\(\\dfrac{dy}{dx}\\) term to one side, take \\(\\dfrac{dy}{dx}\\) out as a common factor and divide. Say where the divisor is not zero.",
      formula: {
        label: "A function of y",
        latex: "\\frac{d}{dx}g(y) = g'(y)\\,\\frac{dy}{dx}",
      },
      authoredExample: {
        prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(x^3 + x^2y + y^3 = 9\\).",
        steps: [
          "Differentiate each term: \\(3x^2 + \\left(2xy + x^2\\dfrac{dy}{dx}\\right) + 3y^2\\dfrac{dy}{dx} = 0\\).",
          "Collect the \\(\\dfrac{dy}{dx}\\) terms: \\((x^2 + 3y^2)\\dfrac{dy}{dx} = -(3x^2 + 2xy)\\).",
          "Divide by \\(x^2 + 3y^2\\).",
        ],
        answer: "\\(\\dfrac{dy}{dx} = -\\dfrac{3x^2 + 2xy}{x^2 + 3y^2}\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(x^2 + y^2 = 25\\).",
        steps: ["\\(2x + 2y\\dfrac{dy}{dx} = 0\\)."],
        answer: "\\(\\dfrac{dy}{dx} = -\\dfrac{x}{y}\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(xy = \\cos x\\).", answer: "\\(-\\dfrac{y + \\sin x}{x}\\)" },
        {
          prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(x^2 - xy + y^2 = 12\\).",
          answer: "\\(\\dfrac{y - 2x}{2y - x}\\)",
        },
      ],
      pyqExampleId: "ead251c2-c04f-48d4-81ff-8ed601bf3df3",
      traps: [
        {
          title: "Which letter is inside the sine",
          body: "In \\(5x - 4y = \\cos x\\) the right side has no \\(\\dfrac{dy}{dx}\\); in \\(5x - 4y = \\cos y\\) it does. The MP paper set both kinds in 2024 and 2025, so read the letter before you differentiate.",
        },
        {
          title: "A y term with no dy/dx",
          body: "\\(\\dfrac{d}{dx}y^3 = 3y^2\\dfrac{dy}{dx}\\), not \\(3y^2\\). y depends on x, so its derivative always carries the factor.",
        },
        {
          title: "An unfinished answer",
          body: "An answer that still has \\(\\dfrac{dy}{dx}\\) on both sides is not finished. Collect the terms, take \\(\\dfrac{dy}{dx}\\) out and divide.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmcd-invtrig",
      name: "Inverse trigonometric functions and the substitution trick",
      intuition:
        "The derivative of an inverse trigonometric function comes from writing it the other way round, such as tan y = x, and differentiating implicitly. A messy inverse function often turns into a multiple of tan⁻¹x once you put x = tan θ.",
      definition:
        "- \\(\\dfrac{d}{dx}\\sin^{-1}x = \\dfrac{1}{\\sqrt{1 - x^2}}\\) and \\(\\dfrac{d}{dx}\\cos^{-1}x = -\\dfrac{1}{\\sqrt{1 - x^2}}\\), for \\(-1 < x < 1\\).\n" +
        "- \\(\\dfrac{d}{dx}\\tan^{-1}x = \\dfrac{1}{1 + x^2}\\) for every real x.\n" +
        "- With an inside function u, multiply by \\(\\dfrac{du}{dx}\\): \\(\\dfrac{d}{dx}\\tan^{-1}u = \\dfrac{1}{1 + u^2}\\dfrac{du}{dx}\\).\n" +
        "- **Substitution:** with \\(x = \\tan\\theta\\), \\(\\dfrac{2x}{1 + x^2} = \\sin 2\\theta\\), \\(\\dfrac{1 - x^2}{1 + x^2} = \\cos 2\\theta\\), \\(\\dfrac{2x}{1 - x^2} = \\tan 2\\theta\\) and \\(\\dfrac{3x - x^3}{1 - 3x^2} = \\tan 3\\theta\\).\n" +
        "- An identity such as \\(\\sin^{-1}(\\sin 2\\theta) = 2\\theta\\) holds only while the angle stays between \\(-\\dfrac{\\pi}{2}\\) and \\(\\dfrac{\\pi}{2}\\), so write the range of x you are working in.",
      formula: {
        label: "tan⁻¹ and sin⁻¹",
        latex: "\\frac{d}{dx}\\tan^{-1}x = \\frac{1}{1 + x^2}, \\qquad \\frac{d}{dx}\\sin^{-1}x = \\frac{1}{\\sqrt{1 - x^2}}",
      },
      authoredExample: {
        prompt: "Find the derivative of \\(\\tan^{-1}x\\), starting from \\(\\tan y = x\\).",
        steps: [
          "Let \\(y = \\tan^{-1}x\\), so \\(\\tan y = x\\).",
          "Differentiate with respect to x: \\(\\sec^2 y\\,\\dfrac{dy}{dx} = 1\\).",
          "\\(\\dfrac{dy}{dx} = \\dfrac{1}{\\sec^2 y} = \\dfrac{1}{1 + \\tan^2 y} = \\dfrac{1}{1 + x^2}\\).",
        ],
        answer: "\\(\\dfrac{d}{dx}\\tan^{-1}x = \\dfrac{1}{1 + x^2}\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\dfrac{d}{dx}\\sin^{-1}(x^2)\\).",
        steps: ["\\(\\dfrac{1}{\\sqrt{1 - (x^2)^2}}\\cdot 2x\\)."],
        answer: "\\(\\dfrac{2x}{\\sqrt{1 - x^4}}\\)",
      },
      practiceSet: [
        {
          prompt:
            "Find \\(\\dfrac{dy}{dx}\\) if \\(y = \\tan^{-1}\\dfrac{3x - x^3}{1 - 3x^2}\\), \\(-\\dfrac{1}{\\sqrt{3}} < x < \\dfrac{1}{\\sqrt{3}}\\).",
          answer: "\\(y = 3\\tan^{-1}x\\), so \\(\\dfrac{dy}{dx} = \\dfrac{3}{1 + x^2}\\)",
        },
        { prompt: "Find \\(\\dfrac{d}{dx}\\tan^{-1}(2x)\\).", answer: "\\(\\dfrac{2}{1 + 4x^2}\\)" },
      ],
      pyqExampleId: "e49fdf25-6895-4860-859d-dd5432f8a083",
      traps: [
        {
          title: "The minus sign of cos⁻¹",
          body: "\\(\\dfrac{d}{dx}\\cos^{-1}x = -\\dfrac{1}{\\sqrt{1 - x^2}}\\): the same root as for \\(\\sin^{-1}x\\), with a minus sign in front.",
        },
        {
          title: "Differentiating the long fraction directly",
          body: "Differentiating an inverse function of a long fraction term by term takes many lines and invites a slip. Try the substitution first; the answer often comes in one line.",
        },
        {
          title: "Leaving out the range",
          body: "\\(\\sin^{-1}(\\sin 3\\theta) = 3\\theta\\) only while \\(3\\theta\\) lies between \\(-\\dfrac{\\pi}{2}\\) and \\(\\dfrac{\\pi}{2}\\). Outside that range the derivative changes sign, so state the range of x in a written answer.",
        },
      ],
    },
  ],
};
