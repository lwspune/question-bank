import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_CD_IMPLICIT_NOTE: SubtopicNote = {
  subtopicName: "Derivatives of Implicit and Inverse Trigonometric Functions",
  title: "Implicit Functions and Inverse Trigonometric Derivatives",
  oneLineDefinition:
    "Differentiate an equation in x and y term by term, treating y as a function of x, and know the six inverse trigonometric derivatives.",
  whyItMatters:
    "18 questions: 1 in 2023, 7 in 2024, 4 in 2025 and 6 in 2026, with 13 MCQs and 5 two-mark answers. The infinite root √(sin x + √(sin x + ...)) was set in 2024 and again in 2026. Seven MCQs ask the standard inverse derivatives or a constant sum such as sec⁻¹x + cosec⁻¹x; five questions need a substitution first, such as sin⁻¹(3x − 4x³) or tan⁻¹((1 − cos x)/sin x). The written answers differentiate x + y = xy³, y = sin(xy) and x cos y = sin(x + y) implicitly, and simplify two inverse functions first (2024, 2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmcd-implicit",
      name: "Implicit differentiation",
      intuition:
        "When y is tangled with x, do not try to solve for y. Differentiate both sides as they stand; every y term picks up a dy/dx through the chain rule.",
      definition:
        "- Differentiate both sides with respect to x. A term in y gets a factor \\(\\dfrac{dy}{dx}\\): \\(\\dfrac{d}{dx}y^3 = 3y^2\\dfrac{dy}{dx}\\).\n" +
        "- A product of x and y needs the product rule: \\(\\dfrac{d}{dx}(xy) = y + x\\dfrac{dy}{dx}\\).\n" +
        "- Collect the \\(\\dfrac{dy}{dx}\\) terms on one side, take it out as a factor, and divide.\n" +
        "- An infinite expression that repeats itself: the tail is y again, so write the equation in y, square it, then differentiate.",
      formula: {
        label: "A function of y",
        latex: "\\frac{d}{dx}f(y) = f'(y)\\,\\frac{dy}{dx}",
      },
      authoredExample: {
        prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(x^2 + xy + y^2 = 7\\).",
        steps: [
          "\\(2x + \\left(y + x\\dfrac{dy}{dx}\\right) + 2y\\dfrac{dy}{dx} = 0\\).",
          "\\(\\dfrac{dy}{dx}(x + 2y) = -(2x + y)\\).",
        ],
        answer: "\\(\\dfrac{dy}{dx} = -\\dfrac{2x + y}{x + 2y}\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(x^3 + y^3 = 3axy\\).",
        steps: ["\\(3x^2 + 3y^2\\dfrac{dy}{dx} = 3a\\left(y + x\\dfrac{dy}{dx}\\right)\\)."],
        answer: "\\(\\dfrac{dy}{dx} = \\dfrac{ay - x^2}{y^2 - ax}\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(y = \\cos(x + y)\\).", answer: "\\(-\\dfrac{\\sin(x + y)}{1 + \\sin(x + y)}\\)" },
        { prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(x^2y = 4\\).", answer: "\\(-\\dfrac{2y}{x}\\)" },
      ],
      pyqExampleId: "2ce947b8-a06f-4867-a48f-61bab2deaa61",
      traps: [
        {
          title: "A y term without dy/dx",
          body: "\\(\\dfrac{d}{dx}y^2 = 2y\\dfrac{dy}{dx}\\), not \\(2y\\). y depends on x, so the chain rule always applies.",
        },
        {
          title: "xy differentiated as one variable",
          body: "\\(\\dfrac{d}{dx}(xy) = y + x\\dfrac{dy}{dx}\\). Writing only \\(x\\dfrac{dy}{dx}\\) or only y loses half the product rule.",
        },
        {
          title: "The infinite root",
          body: "If \\(y = \\sqrt{x + \\sqrt{x + \\ldots}}\\), then \\(y^2 = x + y\\), so \\(2y\\dfrac{dy}{dx} = 1 + \\dfrac{dy}{dx}\\). Forgetting the \\(\\dfrac{dy}{dx}\\) on the right gives \\(\\dfrac{1}{2y}\\) instead of \\(\\dfrac{1}{2y - 1}\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmcd-invtrig",
      name: "The six inverse trigonometric derivatives",
      intuition:
        "Each inverse function's derivative comes from differentiating sin y = x (or the like) implicitly. The three co-functions are the negatives of the first three.",
      definition:
        "- \\(\\dfrac{d}{dx}\\sin^{-1}x = \\dfrac{1}{\\sqrt{1 - x^2}}\\), \\(\\dfrac{d}{dx}\\cos^{-1}x = -\\dfrac{1}{\\sqrt{1 - x^2}}\\).\n" +
        "- \\(\\dfrac{d}{dx}\\tan^{-1}x = \\dfrac{1}{1 + x^2}\\), \\(\\dfrac{d}{dx}\\cot^{-1}x = -\\dfrac{1}{1 + x^2}\\).\n" +
        "- \\(\\dfrac{d}{dx}\\sec^{-1}x = \\dfrac{1}{x\\sqrt{x^2 - 1}}\\), \\(\\dfrac{d}{dx}\\operatorname{cosec}^{-1}x = -\\dfrac{1}{x\\sqrt{x^2 - 1}}\\) (for \\(x > 1\\)).\n" +
        "- With an inner function u, multiply by \\(u'\\).\n" +
        "- \\(\\sin^{-1}x + \\cos^{-1}x\\), \\(\\tan^{-1}x + \\cot^{-1}x\\) and \\(\\sec^{-1}x + \\operatorname{cosec}^{-1}x\\) each equal \\(\\dfrac{\\pi}{2}\\), so each sum has derivative 0.",
      formula: {
        label: "tan⁻¹ and sin⁻¹",
        latex: "\\frac{d}{dx}\\tan^{-1}x = \\frac{1}{1 + x^2}, \\qquad \\frac{d}{dx}\\sin^{-1}x = \\frac{1}{\\sqrt{1 - x^2}}",
      },
      authoredExample: {
        prompt: "Find \\(\\dfrac{d}{dx}(\\sin^{-1}3x + \\tan^{-1}x^2)\\).",
        steps: [
          "\\(\\dfrac{1}{\\sqrt{1 - 9x^2}}\\cdot 3\\) for the first term.",
          "\\(\\dfrac{1}{1 + x^4}\\cdot 2x\\) for the second.",
        ],
        answer: "\\(\\dfrac{3}{\\sqrt{1 - 9x^2}} + \\dfrac{2x}{1 + x^4}\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\dfrac{d}{dx}\\cos^{-1}\\dfrac{x}{2}\\).",
        steps: ["\\(-\\dfrac{1}{\\sqrt{1 - x^2/4}}\\cdot\\dfrac{1}{2}\\)."],
        answer: "\\(-\\dfrac{1}{\\sqrt{4 - x^2}}\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\dfrac{d}{dx}\\sec^{-1}2x\\) for \\(x > \\dfrac{1}{2}\\).", answer: "\\(\\dfrac{1}{x\\sqrt{4x^2 - 1}}\\)" },
        { prompt: "Find \\(\\dfrac{d}{dx}(\\sin^{-1}x + \\cos^{-1}x)\\).", answer: "0" },
      ],
      pyqExampleId: "b34916af-f704-4b49-8e6c-57434fc2b6eb",
      traps: [
        {
          title: "The co-functions carry a minus sign",
          body: "\\(\\cos^{-1}\\), \\(\\cot^{-1}\\) and \\(\\operatorname{cosec}^{-1}\\) have negative derivatives. The positive option is always printed beside the right one.",
        },
        {
          title: "The inner derivative",
          body: "\\(\\dfrac{d}{dx}\\sin^{-1}5x = \\dfrac{5}{\\sqrt{1 - 25x^2}}\\). Both the 5 in front and the 25 under the root are needed.",
        },
        {
          title: "sec⁻¹ is not sin⁻¹",
          body: "\\(\\dfrac{d}{dx}\\sec^{-1}x = \\dfrac{1}{x\\sqrt{x^2 - 1}}\\): the root is \\(x^2 - 1\\), with an x outside it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmcd-invsub",
      name: "Simplifying an inverse function before differentiating",
      intuition:
        "An inverse function of a messy expression is often just a multiple of x or of tan⁻¹x in disguise. A trigonometric substitution shows it, and the derivative becomes one line.",
      definition:
        "- Put \\(x = \\sin\\theta\\), \\(\\cos\\theta\\) or \\(\\tan\\theta\\) so that the inside becomes one function of a multiple angle.\n" +
        "- \\(\\sin^{-1}(2x\\sqrt{1 - x^2}) = 2\\sin^{-1}x\\) for \\(|x| \\le \\dfrac{1}{\\sqrt{2}}\\); \\(\\sin^{-1}(3x - 4x^3) = 3\\sin^{-1}x\\) for \\(|x| \\le \\dfrac{1}{2}\\).\n" +
        "- \\(\\tan^{-1}\\dfrac{2x}{1 - x^2} = \\sin^{-1}\\dfrac{2x}{1 + x^2} = 2\\tan^{-1}x\\) for \\(|x| < 1\\), and \\(\\cos^{-1}\\dfrac{1 - x^2}{1 + x^2} = 2\\tan^{-1}x\\) for \\(0 \\le x\\).\n" +
        "- Half angles: \\(\\dfrac{1 - \\cos x}{\\sin x} = \\tan\\dfrac{x}{2}\\) and \\(\\dfrac{1 + \\cos x}{\\sin x} = \\cot\\dfrac{x}{2}\\).\n" +
        "- The derivative of u with respect to v is \\(\\dfrac{du/dx}{dv/dx}\\).",
      formula: {
        label: "Derivative with respect to another function",
        latex: "\\frac{du}{dv} = \\frac{du/dx}{dv/dx}",
      },
      authoredExample: {
        prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(y = \\cos^{-1}\\dfrac{1 - x^2}{1 + x^2}\\), \\(0 < x < 1\\).",
        steps: [
          "Put \\(x = \\tan\\theta\\): \\(\\dfrac{1 - \\tan^2\\theta}{1 + \\tan^2\\theta} = \\cos 2\\theta\\).",
          "\\(y = \\cos^{-1}(\\cos 2\\theta) = 2\\theta = 2\\tan^{-1}x\\).",
        ],
        answer: "\\(\\dfrac{2}{1 + x^2}\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(y = \\tan^{-1}\\dfrac{1 + \\cos x}{\\sin x}\\), \\(0 < x < \\pi\\).",
        steps: ["\\(\\dfrac{1 + \\cos x}{\\sin x} = \\cot\\dfrac{x}{2} = \\tan\\left(\\dfrac{\\pi}{2} - \\dfrac{x}{2}\\right)\\), so \\(y = \\dfrac{\\pi}{2} - \\dfrac{x}{2}\\)."],
        answer: "\\(-\\dfrac{1}{2}\\)",
      },
      practiceSet: [
        {
          prompt: "Find \\(\\dfrac{dy}{dx}\\) if \\(y = \\tan^{-1}\\sqrt{\\dfrac{1 - \\cos x}{1 + \\cos x}}\\), \\(0 < x < \\pi\\).",
          answer: "\\(\\dfrac{1}{2}\\)",
        },
        {
          prompt: "Differentiate \\(\\sin^{-1}\\dfrac{2x}{1 + x^2}\\) with respect to \\(\\tan^{-1}x\\), \\(|x| < 1\\).",
          answer: "2",
        },
      ],
      pyqExampleId: "b40fd3b1-a554-4a6f-93be-a77fd9d23ae0",
      traps: [
        {
          title: "The range of the identity",
          body: "\\(\\sin^{-1}(\\sin 3\\theta) = 3\\theta\\) only while \\(3\\theta\\) stays in \\(\\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right]\\). Write the range of x in a written answer.",
        },
        {
          title: "Differentiating the inside wrongly",
          body: "Without the substitution, \\(\\dfrac{d}{dx}\\sin^{-1}u = \\dfrac{u'}{\\sqrt{1 - u^2}}\\). An option with \\(\\dfrac{1}{\\sqrt{1 - u^2}}\\) alone has left out \\(u'\\).",
        },
        {
          title: "du/dv is not du/dx",
          body: "To differentiate u with respect to v, divide \\(\\dfrac{du}{dx}\\) by \\(\\dfrac{dv}{dx}\\). Giving \\(\\dfrac{du}{dx}\\) alone answers a different question.",
        },
      ],
    },
  ],
};
