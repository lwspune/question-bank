import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_CD_IMPLICIT_NOTE: SubtopicNote = {
  subtopicName: "Derivatives of Implicit and Inverse Trigonometric Functions",
  title: "Implicit Functions and Inverse Trigonometric Derivatives",
  oneLineDefinition:
    "When x and y are tied together in one equation, differentiate every term with respect to x and give each y term a factor dy/dx; an inverse trigonometric function is often simplified by a substitution first.",
  whyItMatters:
    "4 questions. Three are MCQs of the two latest papers: dy/dx for x² + y² = 2 (2025), for 2x + 3y = sin y (2026), and for cos⁻¹((1 − x²)/(1 + x²)) with 0 < x < 1 (2026). The fourth is a written question of the 2020 paper on an endless root, y = √(log x + √(log x + …)), solved by seeing that the part under the first root is y again.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmcd-implicit",
      name: "Differentiating an equation in x and y",
      intuition:
        "You do not need y on its own. Differentiate the whole equation as it stands. Because y depends on x, any term built from y picks up an extra factor dy/dx by the chain rule.",
      definition:
        "- Differentiate both sides term by term with respect to x.\n" +
        "- A term in x only is differentiated as usual. A term in y is differentiated in y and then multiplied by \\(\\dfrac{dy}{dx}\\): \\(\\dfrac{d}{dx}\\cos y = -\\sin y\\,\\dfrac{dy}{dx}\\).\n" +
        "- A term where x and y are multiplied needs the product rule: \\(\\dfrac{d}{dx}(xy) = y + x\\dfrac{dy}{dx}\\).\n" +
        "- Gather the \\(\\dfrac{dy}{dx}\\) terms on one side, take \\(\\dfrac{dy}{dx}\\) out as a common factor and divide.\n" +
        "- **An endless expression:** if the part that repeats inside is y itself, replace it by y. That gives an ordinary equation in x and y, which you then differentiate implicitly.",
      formula: {
        label: "A function of y",
        latex: "\\frac{d}{dx}\\,\\phi(y) = \\phi'(y)\\,\\frac{dy}{dx}",
      },
      authoredExample: {
        prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(x^2y + 3y^2 = 4x\\).",
        steps: [
          "Product rule on \\(x^2y\\): \\(2xy + x^2\\dfrac{dy}{dx}\\). Chain rule on \\(3y^2\\): \\(6y\\dfrac{dy}{dx}\\).",
          "So \\(2xy + x^2\\dfrac{dy}{dx} + 6y\\dfrac{dy}{dx} = 4\\).",
          "Gather: \\((x^2 + 6y)\\dfrac{dy}{dx} = 4 - 2xy\\).",
        ],
        answer: "\\(\\dfrac{dy}{dx} = \\dfrac{4 - 2xy}{x^2 + 6y}\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(xy + y^2 = 7\\).",
        steps: ["\\(y + x\\dfrac{dy}{dx} + 2y\\dfrac{dy}{dx} = 0\\)."],
        answer: "\\(\\dfrac{dy}{dx} = -\\dfrac{y}{x + 2y}\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(y^2 = 8x\\).", answer: "\\(2y\\dfrac{dy}{dx} = 8\\), so \\(\\dfrac{dy}{dx} = \\dfrac{4}{y}\\)" },
        {
          prompt:
            "If \\(y = \\sqrt{\\sin x + \\sqrt{\\sin x + \\sqrt{\\sin x + \\ldots}}}\\), find \\(\\dfrac{dy}{dx}\\).",
          answer: "\\(y^2 = \\sin x + y\\), so \\(\\dfrac{dy}{dx} = \\dfrac{\\cos x}{2y - 1}\\)",
        },
      ],
      pyqExampleId: "caa6d9d7-3018-4b88-8960-d0f5d09227d5",
      traps: [
        {
          title: "A y term with no dy/dx",
          body: "\\(\\dfrac{d}{dx}\\tan y = \\sec^2 y\\,\\dfrac{dy}{dx}\\), not \\(\\sec^2 y\\). In an MCQ the wrong options are often built by leaving this factor out.",
        },
        {
          title: "Two right answers that look different",
          body: "Moving a term across changes its sign, so \\(\\dfrac{a}{\\cos y - b}\\) and \\(-\\dfrac{a}{b - \\cos y}\\) are the same answer. Simplify an option before you reject it.",
        },
        {
          title: "Squaring the endless root",
          body: "Square first, keeping the y that replaces the repeating part: \\(y^2 = (\\text{first term}) + y\\). Dropping that y loses the \\(2y - 1\\) in the final answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmcd-invsub",
      name: "Inverse trigonometric functions by substitution",
      intuition:
        "Learn the derivatives of sin⁻¹x, cos⁻¹x and tan⁻¹x by heart. When an inverse function holds a fraction built from x and x², try x = tan θ. The fraction often becomes sin 2θ, cos 2θ or tan 2θ, and the whole function becomes a simple multiple of θ.",
      definition:
        "- \\(\\dfrac{d}{dx}\\sin^{-1}x = \\dfrac{1}{\\sqrt{1 - x^2}}\\) and \\(\\dfrac{d}{dx}\\cos^{-1}x = -\\dfrac{1}{\\sqrt{1 - x^2}}\\), for \\(-1 < x < 1\\).\n" +
        "- \\(\\dfrac{d}{dx}\\tan^{-1}x = \\dfrac{1}{1 + x^2}\\) and \\(\\dfrac{d}{dx}\\cot^{-1}x = -\\dfrac{1}{1 + x^2}\\), for every real x.\n" +
        "- With \\(x = \\tan\\theta\\): \\(\\dfrac{2x}{1 + x^2} = \\sin 2\\theta\\), \\(\\dfrac{1 - x^2}{1 + x^2} = \\cos 2\\theta\\) and \\(\\dfrac{2x}{1 - x^2} = \\tan 2\\theta\\).\n" +
        "- With \\(x = \\sin\\theta\\): \\(2x\\sqrt{1 - x^2} = \\sin 2\\theta\\) and \\(3x - 4x^3 = \\sin 3\\theta\\).\n" +
        "- A step such as \\(\\cos^{-1}(\\cos 2\\theta) = 2\\theta\\) needs \\(2\\theta\\) to lie between 0 and \\(\\pi\\); for \\(\\sin^{-1}\\) and \\(\\tan^{-1}\\) the angle must lie between \\(-\\dfrac{\\pi}{2}\\) and \\(\\dfrac{\\pi}{2}\\). The range of x given in the question tells you it does.",
      formula: {
        label: "With x = tan θ",
        latex: "\\tan^{-1}\\frac{2x}{1 - x^2} = 2\\tan^{-1}x, \\quad -1 < x < 1",
      },
      authoredExample: {
        prompt:
          "Find \\(\\dfrac{dy}{dx}\\) if \\(y = \\sin^{-1}\\left(2x\\sqrt{1 - x^2}\\right)\\), \\(-\\dfrac{1}{\\sqrt{2}} < x < \\dfrac{1}{\\sqrt{2}}\\).",
        steps: [
          "Put \\(x = \\sin\\theta\\). The range of x gives \\(-\\dfrac{\\pi}{4} < \\theta < \\dfrac{\\pi}{4}\\), so \\(\\cos\\theta > 0\\).",
          "\\(2x\\sqrt{1 - x^2} = 2\\sin\\theta\\cos\\theta = \\sin 2\\theta\\), with \\(-\\dfrac{\\pi}{2} < 2\\theta < \\dfrac{\\pi}{2}\\).",
          "So \\(y = 2\\theta = 2\\sin^{-1}x\\).",
        ],
        answer: "\\(\\dfrac{dy}{dx} = \\dfrac{2}{\\sqrt{1 - x^2}}\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\dfrac{d}{dx}\\cos^{-1}(3x)\\).",
        steps: ["\\(-\\dfrac{1}{\\sqrt{1 - (3x)^2}}\\cdot 3\\)."],
        answer: "\\(-\\dfrac{3}{\\sqrt{1 - 9x^2}}\\)",
      },
      practiceSet: [
        {
          prompt:
            "Find \\(\\dfrac{dy}{dx}\\) if \\(y = \\sin^{-1}(3x - 4x^3)\\), \\(-\\dfrac{1}{2} < x < \\dfrac{1}{2}\\).",
          answer: "\\(y = 3\\sin^{-1}x\\), so \\(\\dfrac{dy}{dx} = \\dfrac{3}{\\sqrt{1 - x^2}}\\)",
        },
        {
          prompt: "Find \\(\\dfrac{d}{dx}\\tan^{-1}\\sqrt{x}\\), \\(x > 0\\).",
          answer: "\\(\\dfrac{1}{1 + x}\\cdot\\dfrac{1}{2\\sqrt{x}} = \\dfrac{1}{2\\sqrt{x}(1 + x)}\\)",
        },
      ],
      pyqExampleId: "764620cf-0d6b-40db-8b63-701be8cea9b7",
      traps: [
        {
          title: "Which ones carry a minus sign",
          body: "Of the four, only \\(\\cos^{-1}x\\) and \\(\\cot^{-1}x\\) have a minus sign in front of their derivatives. Swapping the signs of \\(\\sin^{-1}x\\) and \\(\\cos^{-1}x\\) is the commonest one-mark loss here.",
        },
        {
          title: "Skipping the range of θ",
          body: "In a written answer, state the range of θ that follows from the range of x before you write the inverse function as a multiple of θ. Without it the step is not justified.",
        },
        {
          title: "Dropping the multiple",
          body: "After the substitution, y is a multiple of \\(\\tan^{-1}x\\) or \\(\\sin^{-1}x\\), and its derivative keeps that multiple. An MCQ often has an option without it, for the student who drops it.",
        },
      ],
    },
  ],
};
