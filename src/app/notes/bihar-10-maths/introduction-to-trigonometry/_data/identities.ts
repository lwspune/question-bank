import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_IT_IDENTITIES_NOTE: SubtopicNote = {
  subtopicName: "Trigonometric Identities",
  title: "Trigonometric Identities",
  oneLineDefinition:
    "sin²A + cos²A = 1, 1 + tan²A = sec²A and 1 + cot²A = cosec²A are true at any angle at which both sides make sense, and with them a long expression shrinks to one ratio or to a number.",
  whyItMatters:
    "23 questions, the biggest page of the chapter. Eighteen are Section A MCQs: four in 2024, seven in 2025 and seven in 2026, such as 7 sec² A − 7 tan² A, which option is not equal to 1, and tan θ + cot θ = 5 for tan² θ + cot² θ. Five are Section B proofs or rewrites: sec⁴ θ − tan⁴ θ = 1 + 2 tan² θ (2024), a root of (1 + cos θ)/(1 − cos θ) (2025) and sin θ and cos θ in terms of tan θ (2026), plus a longer proof near the end of Section B in 2024 and in 2025.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmit-simplify",
      name: "The three identities and rewriting with them",
      intuition:
        "Start from Pythagoras in a right triangle: opposite² + adjacent² = hypotenuse². Divide every term by hypotenuse² and you get sin² + cos² = 1. Divide by adjacent² instead and you get tan² + 1 = sec². Divide by opposite² and you get 1 + cot² = cosec². One fact, three forms.",
      definition:
        "- \\(\\sin^2 A + \\cos^2 A = 1\\), which also reads \\(\\cos^2 A = 1 - \\sin^2 A\\) and \\(\\sin^2 A = 1 - \\cos^2 A\\).\n" +
        "- \\(1 + \\tan^2 A = \\sec^2 A\\), which also reads \\(\\sec^2 A - \\tan^2 A = 1\\).\n" +
        "- \\(1 + \\cot^2 A = \\operatorname{cosec}^2 A\\), which also reads \\(\\operatorname{cosec}^2 A - \\cot^2 A = 1\\).\n" +
        "- A fourth power is a square of a square: \\(1 - \\cos^4 A = (1 - \\cos^2 A)(1 + \\cos^2 A)\\).\n" +
        "- **To write one ratio through another:** pick the identity that holds both, rearrange, and take the positive root for an acute angle.\n" +
        "- \\(\\cos^2 A - \\sin^2 A\\) is **not** an identity equal to 1; only the sum is.",
      formula: {
        label: "The three identities",
        latex: "\\sin^2 A + \\cos^2 A = 1, \\quad 1 + \\tan^2 A = \\sec^2 A, \\quad 1 + \\cot^2 A = \\operatorname{cosec}^2 A",
      },
      authoredExample: {
        prompt: "Simplify: (a) \\(\\dfrac{6}{1 + \\tan^2\\theta}\\); (b) \\((\\sec\\theta - 1)(\\sec\\theta + 1)\\); (c) \\(\\sin^4\\theta - \\cos^4\\theta + \\cos^2\\theta\\).",
        steps: [
          "(a) \\(1 + \\tan^2\\theta = \\sec^2\\theta\\), so \\(\\dfrac{6}{\\sec^2\\theta} = 6\\cos^2\\theta\\).",
          "(b) \\((\\sec\\theta - 1)(\\sec\\theta + 1) = \\sec^2\\theta - 1 = \\tan^2\\theta\\).",
          "(c) \\(\\sin^4\\theta - \\cos^4\\theta = (\\sin^2\\theta + \\cos^2\\theta)(\\sin^2\\theta - \\cos^2\\theta) = \\sin^2\\theta - \\cos^2\\theta\\).",
          "Adding \\(\\cos^2\\theta\\) leaves \\(\\sin^2\\theta\\).",
        ],
        answer: "(a) \\(6\\cos^2\\theta\\); (b) \\(\\tan^2\\theta\\); (c) \\(\\sin^2\\theta\\)",
      },
      selfCheckExample: {
        prompt: "Write \\(\\cot A\\) in terms of \\(\\operatorname{cosec} A\\), for an acute angle A.",
        steps: [
          "\\(1 + \\cot^2 A = \\operatorname{cosec}^2 A\\), so \\(\\cot^2 A = \\operatorname{cosec}^2 A - 1\\).",
          "Take the positive root: \\(\\cot A = \\sqrt{\\operatorname{cosec}^2 A - 1}\\).",
        ],
        answer: "\\(\\cot A = \\sqrt{\\operatorname{cosec}^2 A - 1}\\)",
      },
      practiceSet: [
        { prompt: "Simplify \\(\\dfrac{1 - \\sin^2 A}{\\cot^2 A}\\).", answer: "\\(\\dfrac{\\cos^2 A}{\\cos^2 A / \\sin^2 A} = \\sin^2 A\\)" },
        { prompt: "Simplify \\(\\tan^2 A \\cos^2 A + \\cos^2 A\\).", answer: "\\(\\sin^2 A + \\cos^2 A = 1\\)" },
        { prompt: "Simplify \\((\\operatorname{cosec} A - \\cot A)(\\operatorname{cosec} A + \\cot A)\\).", answer: "\\(\\operatorname{cosec}^2 A - \\cot^2 A = 1\\)" },
      ],
      pyqExampleId: "f1ed2581-eb46-4bcc-907e-7148610d56eb",
      traps: [
        {
          title: "Treating a fourth power as a plain square",
          body: "1 − cos⁴ θ factorises as (1 − cos² θ)(1 + cos² θ), which is sin² θ (1 + cos² θ). Writing it as sin⁴ θ drops the second bracket.",
        },
        {
          title: "Losing the sign in sin⁴ − cos⁴",
          body: "sin⁴ θ − cos⁴ θ equals sin² θ − cos² θ, which is 2 sin² θ − 1. The option cos² θ − sin² θ looks close but has the opposite sign.",
        },
        {
          title: "Root of each term",
          body: "From sec² θ = 1 + tan² θ, sec θ is √(1 + tan² θ), not 1 + tan θ. Take the root of the whole sum.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmit-given-relation",
      name: "Using a given relation to find a value",
      intuition:
        "Here the question hands you one equation and asks for a different expression. You rarely need the angle itself. Square the given equation, or put the given ratio in place of another, and an identity does the rest.",
      definition:
        "- **Sum of a ratio and its reciprocal given:** square both sides. The middle term is \\(2 \\times \\text{ratio} \\times \\text{reciprocal} = 2\\); subtract it.\n" +
        "- **x and y in terms of θ:** write each square, then add or subtract so that an identity appears and θ drops out.\n" +
        "- **Two equations in \\(a\\) and \\(b\\):** square both and add; the cross terms cancel when one has a plus and the other a minus.\n" +
        "- **A relation like \\(\\cos\\theta = 1 - \\cos^2\\theta\\):** see that the right side is \\(\\sin^2\\theta\\), then replace one ratio by the other in the expression asked.",
      formula: {
        label: "Squaring a ratio plus its reciprocal",
        latex: "(t + \\tfrac{1}{t})^2 = t^2 + 2 + \\tfrac{1}{t^2}, \\qquad t^2 + \\tfrac{1}{t^2} = (t + \\tfrac{1}{t})^2 - 2",
      },
      authoredExample: {
        prompt: "If \\(\\sin\\theta + \\operatorname{cosec}\\theta = 3\\), find \\(\\sin^2\\theta + \\operatorname{cosec}^2\\theta\\).",
        steps: [
          "Square both sides: \\(\\sin^2\\theta + 2\\sin\\theta\\operatorname{cosec}\\theta + \\operatorname{cosec}^2\\theta = 9\\).",
          "\\(\\sin\\theta\\operatorname{cosec}\\theta = 1\\), so the middle term is 2.",
          "\\(\\sin^2\\theta + \\operatorname{cosec}^2\\theta = 9 - 2 = 7\\).",
        ],
        answer: "7",
      },
      selfCheckExample: {
        prompt: "If \\(x = 6\\operatorname{cosec}\\theta\\) and \\(y = 6\\cot\\theta\\), find \\(x^2 - y^2\\).",
        steps: [
          "\\(x^2 = 36\\operatorname{cosec}^2\\theta\\) and \\(y^2 = 36\\cot^2\\theta\\).",
          "\\(x^2 - y^2 = 36(\\operatorname{cosec}^2\\theta - \\cot^2\\theta) = 36 \\times 1\\).",
        ],
        answer: "36",
      },
      practiceSet: [
        { prompt: "If \\(\\sin A = \\cos A\\) for an acute angle A, find \\(\\sin^4 A + \\cos^4 A\\).", answer: "Both are \\(\\dfrac{1}{\\sqrt{2}}\\), so the value is \\(\\dfrac{1}{4} + \\dfrac{1}{4} = \\dfrac{1}{2}\\)" },
        { prompt: "If \\(r\\sin\\theta = 8\\) and \\(r\\cos\\theta = 15\\), with \\(r > 0\\), find \\(r\\).", answer: "Square and add: \\(r^2(\\sin^2\\theta + \\cos^2\\theta) = 64 + 225 = 289\\), so \\(r = 17\\)" },
        { prompt: "If \\(\\sin\\theta = \\cos^2\\theta\\), find \\(\\sin\\theta + \\sin^2\\theta\\).", answer: "\\(\\cos^2\\theta = 1 - \\sin^2\\theta\\), so \\(\\sin\\theta = 1 - \\sin^2\\theta\\) and \\(\\sin\\theta + \\sin^2\\theta = 1\\)" },
      ],
      pyqExampleId: "6c8e62b7-1bc5-4b14-a7c2-490dc5663c6c",
      traps: [
        {
          title: "Squaring without the middle term",
          body: "(sin θ + cosec θ)² is not sin² θ + cosec² θ. The middle term 2 sin θ cosec θ = 2 is part of the square; leave it out and the answer is 2 too big.",
        },
        {
          title: "Trying to find the angle first",
          body: "A relation such as sin θ + sin² θ = 1 is not met by 30°, 45° or 60°. Do not hunt for θ; replace one ratio using the identity and the value falls out.",
        },
        {
          title: "Mixing sec² − tan² with tan² − sec²",
          body: "If x = sec θ and y = tan θ, then x² − y² = 1, but y² − x² = −1. Check which term comes first.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btmit-prove",
      name: "Proving an identity",
      intuition:
        "A proof is a walk from one side to the other in small, safe steps. Start on the side with more in it, and at each step make one change you can name: an identity, a common bottom, or a multiplication by a clever form of 1.",
      definition:
        "- Begin with the side that has more terms, usually the LHS, and change only that side until it becomes the RHS.\n" +
        "- **Fractions with \\(\\sec \\pm \\tan\\) or \\(\\operatorname{cosec} \\pm \\cot\\):** multiply top and bottom by the other sign. \\((\\sec\\theta - \\tan\\theta)(\\sec\\theta + \\tan\\theta) = 1\\).\n" +
        "- **A root over a fraction:** multiply inside by a factor that makes the bottom \\(1 - \\cos^2\\theta\\) or \\(1 - \\sin^2\\theta\\), then use the identity and take the root.\n" +
        "- **Higher powers:** factorise as a difference of squares, \\(a^4 - b^4 = (a^2 + b^2)(a^2 - b^2)\\).\n" +
        "- If nothing else works, write every ratio in sin and cos and take a common bottom.\n" +
        "- Write one step a line and end with **LHS = RHS, hence proved**. A longer proof in Section B is marked step by step.",
      formula: {
        label: "The product that makes 1",
        latex: "(\\sec\\theta - \\tan\\theta)(\\sec\\theta + \\tan\\theta) = \\sec^2\\theta - \\tan^2\\theta = 1",
      },
      authoredExample: {
        prompt: "Prove that \\(\\sqrt{\\dfrac{\\sec A + 1}{\\sec A - 1}} = \\operatorname{cosec} A + \\cot A\\), for an acute angle A.",
        steps: [
          "Multiply top and bottom inside the root by \\(\\cos A\\): \\(\\dfrac{\\sec A + 1}{\\sec A - 1} = \\dfrac{1 + \\cos A}{1 - \\cos A}\\).",
          "Multiply top and bottom by \\(1 + \\cos A\\): \\(\\dfrac{(1 + \\cos A)^2}{1 - \\cos^2 A} = \\dfrac{(1 + \\cos A)^2}{\\sin^2 A}\\).",
          "Take the root (both sides positive for acute A): LHS \\(= \\dfrac{1 + \\cos A}{\\sin A}\\).",
          "\\(= \\dfrac{1}{\\sin A} + \\dfrac{\\cos A}{\\sin A} = \\operatorname{cosec} A + \\cot A =\\) RHS.",
        ],
        answer: "LHS = RHS, hence proved",
      },
      selfCheckExample: {
        prompt: "Prove that \\(\\dfrac{\\tan A}{\\sec A - 1} = \\dfrac{\\sec A + 1}{\\tan A}\\).",
        steps: [
          "Multiply top and bottom of the LHS by \\(\\sec A + 1\\): \\(\\dfrac{\\tan A\\,(\\sec A + 1)}{\\sec^2 A - 1}\\).",
          "\\(\\sec^2 A - 1 = \\tan^2 A\\), so LHS \\(= \\dfrac{\\tan A\\,(\\sec A + 1)}{\\tan^2 A}\\).",
          "Cancel one \\(\\tan A\\): \\(\\dfrac{\\sec A + 1}{\\tan A} =\\) RHS.",
        ],
        answer: "LHS = RHS, hence proved",
      },
      practiceSet: [
        { prompt: "Prove that \\(\\cos^2 A - \\sin^2 A = 1 - 2\\sin^2 A\\).", answer: "LHS \\(= (1 - \\sin^2 A) - \\sin^2 A = 1 - 2\\sin^2 A\\) = RHS" },
        { prompt: "Prove that \\(\\sec^2\\theta + \\operatorname{cosec}^2\\theta = \\sec^2\\theta\\operatorname{cosec}^2\\theta\\).", answer: "LHS \\(= \\dfrac{1}{\\cos^2\\theta} + \\dfrac{1}{\\sin^2\\theta} = \\dfrac{\\sin^2\\theta + \\cos^2\\theta}{\\sin^2\\theta\\cos^2\\theta} = \\dfrac{1}{\\sin^2\\theta\\cos^2\\theta}\\) = RHS" },
      ],
      pyqExampleId: "4d34cd7f-1f8c-4034-9a9f-f44bef495872",
      traps: [
        {
          title: "Cancelling across a plus sign",
          body: "In (1 + cos A)/sin A you cannot cancel anything; cancel only a factor that multiplies the whole top and the whole bottom.",
        },
        {
          title: "Working both sides as an equation",
          body: "Moving a term across the = sign, or cross-multiplying, assumes what you are asked to prove. Work on a single side, or reduce the two sides separately to the same expression.",
        },
        {
          title: "Taking √(x²) as ±x without a word",
          body: "For an acute angle, sin, cos and the other ratios are positive, so √(sin² A) = sin A. Say the angle is acute when you take the root.",
        },
      ],
    },
  ],
};
