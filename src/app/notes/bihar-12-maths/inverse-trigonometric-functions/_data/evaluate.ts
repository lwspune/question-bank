import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_IT_EVALUATE_NOTE: SubtopicNote = {
  subtopicName: "Evaluating Inverse Trigonometric Expressions",
  title: "Evaluating Inverse Trigonometric Expressions",
  oneLineDefinition:
    "An inverse function undoes its trigonometric function only inside the principal branch; outside it, find the angle in the branch with the same value.",
  whyItMatters:
    "14 questions: 2 in 2023, 4 in 2024, 3 in 2025 and 5 in 2026, all MCQs but one 2-mark answer. Seven are a function and its inverse stacked together, and cos⁻¹(cos 7π/6) = 5π/6 was set in both 2024 and 2026. Four ask for a trigonometric ratio of an inverse, like sin(cos⁻¹ 3/5) = 4/5, and three add principal values.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmit-selfinverse",
      name: "f(f⁻¹ x) and f⁻¹(f θ)",
      intuition:
        "sin(sin⁻¹x) always gives back x. But sin⁻¹(sin θ) gives back θ only if θ is already in sin⁻¹'s range; otherwise it gives the angle in that range with the same sine.",
      definition:
        "- \\(\\sin(\\sin^{-1}x) = x\\) and \\(\\cos(\\cos^{-1}x) = x\\) for \\(-1 \\le x \\le 1\\); \\(\\tan(\\tan^{-1}x) = x\\) for every x.\n" +
        "- \\(\\sin^{-1}(\\sin\\theta) = \\theta\\) only for \\(\\theta \\in \\left[-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right]\\). For \\(\\dfrac{\\pi}{2} < \\theta \\le \\pi\\), use \\(\\sin\\theta = \\sin(\\pi - \\theta)\\).\n" +
        "- \\(\\cos^{-1}(\\cos\\theta) = \\theta\\) only for \\(\\theta \\in [0, \\pi]\\). For \\(\\pi < \\theta < 2\\pi\\), use \\(\\cos\\theta = \\cos(2\\pi - \\theta)\\).\n" +
        "- \\(\\tan^{-1}(\\tan\\theta)\\): add or subtract \\(\\pi\\) until the angle lies in \\(\\left(-\\dfrac{\\pi}{2}, \\dfrac{\\pi}{2}\\right)\\).\n" +
        "- A mixed pair like \\(\\cot^{-1}(\\tan\\theta)\\): write \\(\\tan\\theta = \\cot\\left(\\dfrac{\\pi}{2} - \\theta\\right)\\) first.",
      formula: {
        label: "Bringing the angle into range",
        latex: "\\sin\\theta = \\sin(\\pi - \\theta),\\quad \\cos\\theta = \\cos(2\\pi - \\theta),\\quad \\tan\\theta = \\tan(\\theta \\pm \\pi)",
      },
      authoredExample: {
        prompt: "Find \\(\\sin^{-1}\\left(\\sin\\dfrac{3\\pi}{5}\\right)\\).",
        steps: [
          "\\(\\dfrac{3\\pi}{5}\\) is more than \\(\\dfrac{\\pi}{2}\\), so it is outside the range of sin⁻¹.",
          "\\(\\sin\\dfrac{3\\pi}{5} = \\sin\\left(\\pi - \\dfrac{3\\pi}{5}\\right) = \\sin\\dfrac{2\\pi}{5}\\), and \\(\\dfrac{2\\pi}{5}\\) is in range.",
        ],
        answer: "\\(\\dfrac{2\\pi}{5}\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\cos\\left(\\cos^{-1}\\dfrac{1}{3}\\right)\\).",
        steps: ["\\(\\dfrac{1}{3}\\) lies in \\([-1, 1]\\)."],
        answer: "\\(\\dfrac{1}{3}\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\tan^{-1}\\left(\\tan\\dfrac{2\\pi}{3}\\right)\\).", answer: "\\(-\\dfrac{\\pi}{3}\\)" },
        { prompt: "Find \\(\\cos^{-1}\\left(\\cos\\dfrac{13\\pi}{6}\\right)\\).", answer: "\\(\\dfrac{\\pi}{6}\\)" },
        { prompt: "Find \\(\\tan^{-1}\\left(\\cot\\dfrac{\\pi}{5}\\right)\\).", answer: "\\(\\dfrac{3\\pi}{10}\\)" },
      ],
      pyqExampleId: "779e814f-54e5-4f12-9039-5c54c84cf478",
      traps: [
        {
          title: "Cancelling outside the range",
          body: "\\(\\cos^{-1}\\left(\\cos\\dfrac{7\\pi}{6}\\right)\\) is not \\(\\dfrac{7\\pi}{6}\\), which is bigger than \\(\\pi\\). It is \\(2\\pi - \\dfrac{7\\pi}{6} = \\dfrac{5\\pi}{6}\\).",
        },
        {
          title: "The wrong reflection",
          body: "For sin⁻¹ reflect in \\(\\dfrac{\\pi}{2}\\) (\\(\\pi - \\theta\\)); for cos⁻¹ reflect in \\(\\pi\\) (\\(2\\pi - \\theta\\)). Using \\(\\pi - \\theta\\) on \\(\\cos^{-1}\\left(\\cos\\dfrac{8\\pi}{5}\\right)\\) gives a negative angle.",
        },
        {
          title: "Stopping at the tangent's angle",
          body: "\\(\\tan^{-1}\\left(\\tan\\dfrac{3\\pi}{4}\\right) = -\\dfrac{\\pi}{4}\\), since \\(\\dfrac{3\\pi}{4} - \\pi\\) is the angle in range.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmit-triangle",
      name: "A ratio of an inverse function by a triangle",
      intuition:
        "cos⁻¹(3/5) is just an angle whose cosine is 3/5. Draw the right triangle with adjacent side 3 and hypotenuse 5, find the third side, and read off any other ratio.",
      definition:
        "- Put \\(\\theta\\) equal to the inverse expression, so \\(\\theta = \\cos^{-1}\\dfrac{3}{5}\\) means \\(\\cos\\theta = \\dfrac{3}{5}\\).\n" +
        "- Draw a right triangle with those two sides and find the third by Pythagoras.\n" +
        "- Read the ratio asked for. For the principal ranges used here the answer is positive when the input is positive.\n" +
        "- With a letter: \\(\\theta = \\cot^{-1}x\\) gives sides \\(x\\) and 1, hypotenuse \\(\\sqrt{1 + x^2}\\), so \\(\\sin\\theta = \\dfrac{1}{\\sqrt{1 + x^2}}\\).\n" +
        "- Squares use identities directly: \\(\\sec^2(\\tan^{-1}a) = 1 + a^2\\), \\(\\operatorname{cosec}^2(\\cot^{-1}a) = 1 + a^2\\).",
      formula: {
        label: "Pythagoras and identities",
        latex: "\\sec^2(\\tan^{-1}a) = 1 + a^2,\\quad \\operatorname{cosec}^2(\\cot^{-1}a) = 1 + a^2",
      },
      authoredExample: {
        prompt: "Write \\(\\tan(\\sin^{-1}x)\\) in terms of x.",
        steps: [
          "Let \\(\\theta = \\sin^{-1}x\\), so \\(\\sin\\theta = x\\): opposite side x, hypotenuse 1.",
          "Adjacent side \\(\\sqrt{1 - x^2}\\).",
          "\\(\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}\\).",
        ],
        answer: "\\(\\dfrac{x}{\\sqrt{1 - x^2}}\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\cos\\left(\\sin^{-1}\\dfrac{5}{13}\\right)\\).",
        steps: ["The third side is \\(\\sqrt{169 - 25} = 12\\)."],
        answer: "\\(\\dfrac{12}{13}\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\cot\\left(\\cos^{-1}\\dfrac{1}{2}\\right)\\).", answer: "\\(\\dfrac{1}{\\sqrt{3}}\\)" },
        { prompt: "Write \\(\\operatorname{cosec}(\\cot^{-1}x)\\) in terms of x.", answer: "\\(\\sqrt{1 + x^2}\\)" },
      ],
      pyqExampleId: "d100c146-4543-4eaf-a58e-87a9452c2360",
      traps: [
        {
          title: "Reading the wrong side",
          body: "\\(\\cos\\theta = \\dfrac{3}{5}\\) puts 3 next to the angle. The sine uses the opposite side, 4, so \\(\\sin\\theta = \\dfrac{4}{5}\\), not \\(\\dfrac{3}{4}\\).",
        },
        {
          title: "Forgetting the root",
          body: "In \\(\\sin(\\cot^{-1}x)\\) the hypotenuse is \\(\\sqrt{1 + x^2}\\), so the answer is \\(\\dfrac{1}{\\sqrt{1 + x^2}}\\). The option \\(\\sqrt{1 + x^2}\\) is its upside-down form.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmit-combine",
      name: "Adding principal values",
      intuition:
        "Find each principal value on its own, taking care with every negative input, and only then add. Most mistakes are one wrong sign in one term.",
      definition:
        "- Evaluate term by term using the principal ranges and the negative-input rules.\n" +
        "- \\(\\sin^{-1}\\) and \\(\\tan^{-1}\\) of a negative input are negative; \\(\\cos^{-1}\\), \\(\\sec^{-1}\\) and \\(\\cot^{-1}\\) of a negative input are between \\(\\dfrac{\\pi}{2}\\) and \\(\\pi\\).\n" +
        "- Add with a common denominator, usually 12 when quarters and thirds mix.",
      formula: {
        label: "Common values",
        latex: "\\tan^{-1}1 = \\frac{\\pi}{4},\\; \\sin^{-1}\\frac{1}{2} = \\frac{\\pi}{6},\\; \\cos^{-1}\\frac{1}{2} = \\frac{\\pi}{3},\\; \\tan^{-1}\\sqrt{3} = \\frac{\\pi}{3}",
      },
      authoredExample: {
        prompt: "Find \\(\\sin^{-1}\\dfrac{1}{2} + \\cos^{-1}\\left(-\\dfrac{\\sqrt{3}}{2}\\right)\\).",
        steps: [
          "\\(\\sin^{-1}\\dfrac{1}{2} = \\dfrac{\\pi}{6}\\).",
          "\\(\\cos^{-1}\\left(-\\dfrac{\\sqrt{3}}{2}\\right) = \\pi - \\dfrac{\\pi}{6} = \\dfrac{5\\pi}{6}\\).",
        ],
        answer: "\\(\\pi\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\tan^{-1}1 - \\tan^{-1}(-1)\\).",
        steps: ["\\(\\dfrac{\\pi}{4} - \\left(-\\dfrac{\\pi}{4}\\right)\\)."],
        answer: "\\(\\dfrac{\\pi}{2}\\)",
      },
      practiceSet: [
        { prompt: "Find \\(\\cos^{-1}\\dfrac{1}{2} + 2\\sin^{-1}\\dfrac{1}{2}\\).", answer: "\\(\\dfrac{2\\pi}{3}\\)" },
        { prompt: "Find \\(\\cot^{-1}(-1) - \\tan^{-1}1\\).", answer: "\\(\\dfrac{\\pi}{2}\\)" },
      ],
      pyqExampleId: "262278c2-f8b5-49d6-bc31-36b5969df9d7",
      traps: [
        {
          title: "Subtracting a negative",
          body: "\\(\\dfrac{\\pi}{3} - \\sin^{-1}\\left(-\\dfrac{1}{2}\\right) = \\dfrac{\\pi}{3} + \\dfrac{\\pi}{6} = \\dfrac{\\pi}{2}\\). Dropping the double minus gives \\(\\dfrac{\\pi}{6}\\).",
        },
        {
          title: "sec⁻¹ of a negative",
          body: "\\(\\sec^{-1}(-2) = \\pi - \\dfrac{\\pi}{3} = \\dfrac{2\\pi}{3}\\), so \\(\\tan^{-1}\\sqrt{3} - \\sec^{-1}(-2) = -\\dfrac{\\pi}{3}\\). Taking \\(-\\dfrac{\\pi}{3}\\) for sec⁻¹ gives the wrong option \\(\\dfrac{2\\pi}{3}\\).",
        },
      ],
    },
  ],
};
