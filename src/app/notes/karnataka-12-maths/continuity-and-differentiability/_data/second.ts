import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_CD_SECOND_NOTE: SubtopicNote = {
  subtopicName: "Second Order Derivatives",
  title: "Second Order Derivatives and Show-That Relations",
  oneLineDefinition:
    "The second derivative is the derivative of the first derivative; a show-that question is won by clearing fractions from the first derivative before differentiating again.",
  whyItMatters:
    "4 questions, one 5-mark show-that in every paper from 2024 to 2026. y = Ae^(mx) + Be^(nx) came twice (2024 and 2026 Exam 1); the other two were y = (tan⁻¹x)² (2025) and y = 3 cos(log x) + 4 sin(log x) (2026 Exam 2). Five marks reward every line: y₁, y₂, the substitution and the simplification.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kamcd-relation",
      name: "Substituting y, y₁ and y₂ into a relation",
      intuition:
        "A show-that question hands you the answer and asks you to arrive there honestly. Find the first and second derivatives, put them into the left side, and group like terms. If your algebra is right, everything cancels to the right side.",
      definition:
        "- \\(\\dfrac{d^2y}{dx^2} = \\dfrac{d}{dx}\\left(\\dfrac{dy}{dx}\\right)\\), also written \\(y''\\), \\(f''(x)\\) or \\(y_2\\); the first derivative is \\(y_1\\).\n" +
        "- Write \\(y_1\\) and \\(y_2\\) on their own lines first.\n" +
        "- Put them into the left side and expand every bracket.\n" +
        "- Group the terms by kind (all the \\(e^{mx}\\) terms together, all the \\(e^{nx}\\) terms together, or all the sines, all the cosines) and show each group's coefficient becoming zero.\n" +
        "- End with the exact relation printed in the question.",
      formula: {
        label: "Second order derivative",
        latex: "y_2 = \\frac{d^2y}{dx^2} = \\frac{d}{dx}\\left(\\frac{dy}{dx}\\right)",
      },
      authoredExample: {
        prompt: "If \\(y = e^x\\sin x\\), show that \\(y_2 - 2y_1 + 2y = 0\\).",
        steps: [
          "\\(y_1 = e^x\\sin x + e^x\\cos x = e^x(\\sin x + \\cos x)\\).",
          "\\(y_2 = e^x(\\sin x + \\cos x) + e^x(\\cos x - \\sin x) = 2e^x\\cos x\\).",
          "Left side: \\(2e^x\\cos x - 2e^x(\\sin x + \\cos x) + 2e^x\\sin x\\).",
          "The cosine terms: \\(2 - 2 = 0\\). The sine terms: \\(-2 + 2 = 0\\).",
        ],
        answer: "\\(y_2 - 2y_1 + 2y = 0\\), as required.",
      },
      selfCheckExample: {
        prompt: "Find \\(y_2\\) if \\(y = xe^x\\).",
        steps: ["\\(y_1 = e^x + xe^x\\), then differentiate again."],
        answer: "\\(y_2 = e^x(x + 2)\\)",
      },
      practiceSet: [
        {
          prompt: "If \\(y = A\\cos 2x + B\\sin 2x\\), show that \\(y_2 + 4y = 0\\).",
          answer: "\\(y_2 = -4A\\cos 2x - 4B\\sin 2x = -4y\\), so \\(y_2 + 4y = 0\\)",
        },
        {
          prompt: "If \\(y = 500e^{7x} + 600e^{-7x}\\), show that \\(y_2 = 49y\\).",
          answer: "\\(y_1 = 3500e^{7x} - 4200e^{-7x}\\) and \\(y_2 = 24500e^{7x} + 29400e^{-7x} = 49y\\)",
        },
      ],
      pyqExampleId: "852c0642-7c86-4f28-86c5-ec2b38ce6b3a",
      traps: [
        {
          title: "Writing 'hence shown' too early",
          body: "The marks are in the lines: \\(y_1\\), \\(y_2\\), the substitution and the cancelling. Jumping from \\(y_2\\) to the final relation earns little, even when the relation is right.",
        },
        {
          title: "Expanding a bracket only halfway",
          body: "A term like \\((p + q)(u + v)\\) has four products. Leave one out and the terms no longer cancel; write all four before grouping.",
        },
        {
          title: "Grouping unlike terms",
          body: "Collect each kind of term on its own, such as every \\(e^{3x}\\) term apart from every \\(e^{-x}\\) term. Mixing them hides whether each coefficient is really zero.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamcd-clearfrac",
      name: "Clearing the fraction before differentiating again",
      intuition:
        "When the first derivative has a fraction such as 1/x or 1/(1 + x²), differentiating it again means a quotient rule and a mess. Multiply the fraction across first, so the equation has no denominator, and then differentiate both sides. The product rule is far shorter.",
      definition:
        "- Find \\(y_1\\), then multiply through by its denominator: for example \\(xy_1 = \\ldots\\) or \\((1 + x^2)y_1 = \\ldots\\).\n" +
        "- Differentiate both sides again. The left side is a product, so \\(\\dfrac{d}{dx}(xy_1) = xy_2 + y_1\\) and \\(\\dfrac{d}{dx}\\left[(1 + x^2)y_1\\right] = (1 + x^2)y_2 + 2xy_1\\).\n" +
        "- If the right side returns to y (as \\(\\cos(\\log x)\\) and \\(\\sin(\\log x)\\) do), write it as y.\n" +
        "- If a square root is left, square both sides before differentiating again.\n" +
        "- Multiply through once more if the relation asked has a higher power of the denominator.",
      formula: {
        label: "Derivative of x times y₁",
        latex: "\\frac{d}{dx}(x\\,y_1) = x\\,y_2 + y_1",
      },
      authoredExample: {
        prompt: "If \\(y = (\\sin^{-1}x)^2\\), show that \\((1 - x^2)y_2 - xy_1 = 2\\).",
        steps: [
          "\\(y_1 = \\dfrac{2\\sin^{-1}x}{\\sqrt{1 - x^2}}\\), so \\(\\sqrt{1 - x^2}\\,y_1 = 2\\sin^{-1}x\\).",
          "Square both sides: \\((1 - x^2)y_1^2 = 4(\\sin^{-1}x)^2 = 4y\\).",
          "Differentiate: \\(-2xy_1^2 + (1 - x^2)\\cdot 2y_1y_2 = 4y_1\\).",
          "Divide by \\(2y_1\\): \\((1 - x^2)y_2 - xy_1 = 2\\).",
        ],
        answer: "\\((1 - x^2)y_2 - xy_1 = 2\\), as required.",
      },
      selfCheckExample: {
        prompt: "If \\(y = \\tan^{-1}x\\), show that \\((1 + x^2)y_2 + 2xy_1 = 0\\).",
        steps: ["\\((1 + x^2)y_1 = 1\\); differentiate both sides with the product rule."],
        answer: "\\(2xy_1 + (1 + x^2)y_2 = 0\\)",
      },
      practiceSet: [
        {
          prompt: "If \\(y = e^{\\tan^{-1}x}\\), show that \\((1 + x^2)y_2 + (2x - 1)y_1 = 0\\).",
          answer: "\\((1 + x^2)y_1 = y\\), so \\((1 + x^2)y_2 + 2xy_1 = y_1\\), which rearranges to the result",
        },
        {
          prompt: "If \\(y = x^2\\), find the value of \\(x^2y_2 - 2xy_1 + 2y\\).",
          answer: "\\(2x^2 - 4x^2 + 2x^2 = 0\\)",
        },
      ],
      pyqExampleId: "a15d3f1f-b309-4d90-aaa0-d7d72765b93a",
      traps: [
        {
          title: "Dropping y₁ from the product rule",
          body: "\\(\\dfrac{d}{dx}(xy_1)\\) is \\(xy_2 + y_1\\), not \\(xy_2\\). The lost \\(y_1\\) is exactly the middle term of the relation you are asked to show.",
        },
        {
          title: "Using the quotient rule on y₁",
          body: "Differentiating a fraction like \\(\\dfrac{2\\tan^{-1}x}{1 + x^2}\\) directly is long and invites a sign slip. Multiply across first; the product rule takes one line.",
        },
        {
          title: "Not spotting y again",
          body: "When the right side after two steps is minus the original function, divided by something, write it as y. That is the step that brings the relation into the printed form.",
        },
      ],
    },
  ],
};
