import type { SubtopicNote } from "@/app/notes/_types";

export const UT_MA_IT_IDENTITIES_NOTE: SubtopicNote = {
  subtopicName: "Trigonometric Identities",
  title: "Trigonometric Identities",
  oneLineDefinition:
    "sin²A + cos²A = 1, 1 + tan²A = sec²A and 1 + cot²A = cosec²A hold for every angle where the ratios are defined, and they simplify and prove trigonometric expressions.",
  whyItMatters:
    "32 questions, nearly half the chapter. The MCQs simplify an expression such as (sec A + tan A)(1 − sin A) to a single ratio. Sixteen are written proofs, from 1 + tan²A = sec²A itself to the six-mark (sin θ − cos θ + 1)/(sin θ + cos θ − 1) set every year.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utmit-identities",
      name: "The three identities and simplifying with them",
      intuition:
        "All three come from Pythagoras in one right triangle: divide opp² + adj² = hyp² by hyp², by adj² or by opp². Most simplifications are just changing every ratio into sin and cos and letting one of these collapse the result.",
      definition:
        "- \\(\\sin^2 A + \\cos^2 A = 1\\).\n" +
        "- \\(1 + \\tan^2 A = \\sec^2 A\\), so \\(\\sec^2 A - \\tan^2 A = 1\\).\n" +
        "- \\(1 + \\cot^2 A = \\operatorname{cosec}^2 A\\), so \\(\\operatorname{cosec}^2 A - \\cot^2 A = 1\\).\n" +
        "- **Proof of \\(1 + \\tan^2 A = \\sec^2 A\\):** in \\(\\triangle ABC\\) right-angled at B, divide \\(AB^2 + BC^2 = AC^2\\) by \\(AB^2\\).\n" +
        "- **To simplify:** write every ratio in sin and cos, combine, and look for \\(1 - \\sin^2 A = \\cos^2 A\\) or \\(1 - \\cos^2 A = \\sin^2 A\\).\n" +
        "- Products like \\((\\sec A + \\tan A)(1 - \\sin A)\\) become \\(\\dfrac{(1 + \\sin A)(1 - \\sin A)}{\\cos A}\\).",
      formula: {
        label: "The three identities",
        latex: "\\sin^2 A + \\cos^2 A = 1, \\quad 1 + \\tan^2 A = \\sec^2 A, \\quad 1 + \\cot^2 A = \\operatorname{cosec}^2 A",
      },
      authoredExample: {
        prompt: "Simplify \\((1 + \\tan^2 A)(1 - \\sin A)(1 + \\sin A)\\).",
        steps: [
          "\\(1 + \\tan^2 A = \\sec^2 A = \\dfrac{1}{\\cos^2 A}\\).",
          "\\((1 - \\sin A)(1 + \\sin A) = 1 - \\sin^2 A = \\cos^2 A\\).",
          "Product \\(= \\dfrac{1}{\\cos^2 A} \\times \\cos^2 A\\).",
        ],
        answer: "1",
      },
      selfCheckExample: {
        prompt: "If \\(\\sec\\theta = \\dfrac{5}{4}\\), find \\(\\tan\\theta\\) using an identity.",
        steps: [
          "\\(\\tan^2\\theta = \\sec^2\\theta - 1 = \\dfrac{25}{16} - 1 = \\dfrac{9}{16}\\).",
          "For an acute angle, \\(\\tan\\theta > 0\\).",
        ],
        answer: "\\(\\dfrac{3}{4}\\)",
      },
      practiceSet: [
        { prompt: "Simplify \\(\\cos^2 A (1 + \\tan^2 A)\\).", answer: "1" },
        { prompt: "Simplify \\((1 - \\cos^2 A)\\operatorname{cosec}^2 A\\).", answer: "1" },
        { prompt: "Simplify \\(\\dfrac{\\sin A}{\\operatorname{cosec} A} + \\dfrac{\\cos A}{\\sec A}\\).", answer: "\\(\\sin^2 A + \\cos^2 A = 1\\)" },
      ],
      pyqExampleId: "ce9bc0bb-3629-4835-a0ae-11875c5803d9",
      traps: [
        {
          title: "sec² − tan² taken as a ratio",
          body: "sec²A − tan²A is always 1, a number. Options like sec A or tan²A are wrong however the question is dressed up.",
        },
        {
          title: "Expanding instead of using a difference of squares",
          body: "(1 − sin A)(1 + sin A) is 1 − sin²A = cos²A in one line. Spot the pair before multiplying out.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utmit-proofs",
      name: "Proving an identity",
      intuition:
        "Start from the messier side and keep changing it until it looks like the other side. The usual moves are: convert to sin and cos, multiply by a conjugate to make a square, or swap the number 1 for sec² − tan².",
      definition:
        "- Work on **one side** (usually the more complicated one) and reach the other; or simplify both sides to the same expression.\n" +
        "- **Root of a fraction:** multiply top and bottom by the conjugate, \\(\\sqrt{\\dfrac{1 + \\sin\\theta}{1 - \\sin\\theta}} = \\sqrt{\\dfrac{(1 + \\sin\\theta)^2}{1 - \\sin^2\\theta}} = \\dfrac{1 + \\sin\\theta}{\\cos\\theta}\\).\n" +
        "- **The six-mark type** \\(\\dfrac{\\sin\\theta - \\cos\\theta + 1}{\\sin\\theta + \\cos\\theta - 1}\\): divide top and bottom by \\(\\cos\\theta\\), replace the 1 in the numerator by \\(\\sec^2\\theta - \\tan^2\\theta\\), factor out \\(\\sec\\theta + \\tan\\theta\\) and cancel.\n" +
        "- \\(\\sec\\theta + \\tan\\theta = \\dfrac{1}{\\sec\\theta - \\tan\\theta}\\), because their product is \\(\\sec^2\\theta - \\tan^2\\theta = 1\\).\n" +
        "- \\(\\tan A + \\cot A = \\sec A \\operatorname{cosec} A\\).\n" +
        "- End with **LHS = RHS, hence proved**.",
      formula: {
        label: "sec θ + tan θ and sec θ − tan θ are reciprocals",
        latex: "(\\sec\\theta + \\tan\\theta)(\\sec\\theta - \\tan\\theta) = 1",
      },
      authoredExample: {
        prompt: "Prove that \\(\\sqrt{\\dfrac{1 - \\sin\\theta}{1 + \\sin\\theta}} = \\sec\\theta - \\tan\\theta\\).",
        steps: [
          "Multiply top and bottom inside the root by \\(1 - \\sin\\theta\\): \\(\\sqrt{\\dfrac{(1 - \\sin\\theta)^2}{1 - \\sin^2\\theta}} = \\sqrt{\\dfrac{(1 - \\sin\\theta)^2}{\\cos^2\\theta}}\\).",
          "\\(= \\dfrac{1 - \\sin\\theta}{\\cos\\theta}\\) (for acute θ, \\(\\cos\\theta > 0\\)).",
          "\\(= \\dfrac{1}{\\cos\\theta} - \\dfrac{\\sin\\theta}{\\cos\\theta} = \\sec\\theta - \\tan\\theta\\).",
        ],
        answer: "LHS = RHS, hence proved",
      },
      selfCheckExample: {
        prompt: "Prove that \\(\\dfrac{\\cos A}{1 + \\sin A} + \\dfrac{1 + \\sin A}{\\cos A} = 2\\sec A\\).",
        steps: [
          "Common denominator: \\(\\dfrac{\\cos^2 A + (1 + \\sin A)^2}{(1 + \\sin A)\\cos A}\\).",
          "Numerator \\(= \\cos^2 A + 1 + 2\\sin A + \\sin^2 A = 2 + 2\\sin A = 2(1 + \\sin A)\\).",
          "Cancel \\(1 + \\sin A\\): \\(\\dfrac{2}{\\cos A}\\).",
        ],
        answer: "\\(2\\sec A\\), hence proved",
      },
      practiceSet: [
        { prompt: "Prove that \\((\\operatorname{cosec}\\theta - \\cot\\theta)^2 = \\dfrac{1 - \\cos\\theta}{1 + \\cos\\theta}\\).", answer: "LHS \\(= \\dfrac{(1 - \\cos\\theta)^2}{\\sin^2\\theta} = \\dfrac{(1 - \\cos\\theta)^2}{(1 - \\cos\\theta)(1 + \\cos\\theta)}\\), which cancels to RHS" },
        { prompt: "Prove that \\(\\dfrac{1}{1 + \\sin A} + \\dfrac{1}{1 - \\sin A} = 2\\sec^2 A\\).", answer: "Combine: \\(\\dfrac{2}{1 - \\sin^2 A} = \\dfrac{2}{\\cos^2 A}\\)" },
      ],
      pyqExampleId: "5be74ed5-57b9-4eab-a7f2-6f85047c4c74",
      traps: [
        {
          title: "Working on both sides at once",
          body: "Do not move terms across the equals sign as if solving an equation. Change one side step by step, or simplify each side separately to the same thing.",
        },
        {
          title: "Dropping the root wrongly",
          body: "√(x²/y²) is x/y only when both are positive. Say that θ is acute, so cos θ is positive, when you take the root.",
        },
      ],
    },
  ],
};
