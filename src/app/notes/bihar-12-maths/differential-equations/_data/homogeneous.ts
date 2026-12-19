import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_DE_HOMOGENEOUS_NOTE: SubtopicNote = {
  subtopicName: "Homogeneous Differential Equations",
  title: "Homogeneous Differential Equations",
  oneLineDefinition:
    "When dy/dx depends only on y/x, put y = vx; the equation turns into one in v and x that separates.",
  whyItMatters:
    "2 questions, both 5-mark answers, and they differ by one sign: (x² + y²)dy/dx = 2xy in 2023 gives x² − y² = Cy, and (x² − y²)dy/dx = 2xy in 2026 gives x² + y² = Ky. Each needs y = vx, a partial fraction and a careful substitution back.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmde-homog",
      name: "Solving by y = vx",
      intuition:
        "Every term on top and bottom has the same total degree, so dividing by a power of x leaves only y/x. Calling y/x by one letter, v, makes it a separable equation.",
      definition:
        "- \\(\\dfrac{dy}{dx} = F(x, y)\\) is **homogeneous** when \\(F(\\lambda x, \\lambda y) = F(x, y)\\): every term has the same degree.\n" +
        "- Put \\(y = vx\\), so \\(\\dfrac{dy}{dx} = v + x\\dfrac{dv}{dx}\\).\n" +
        "- Simplify to \\(x\\dfrac{dv}{dx} = G(v)\\), separate as \\(\\dfrac{dv}{G(v)} = \\dfrac{dx}{x}\\) and integrate.\n" +
        "- Put \\(v = \\dfrac{y}{x}\\) back at the end.",
      formula: {
        label: "Substitution",
        latex: "y = vx, \\qquad \\frac{dy}{dx} = v + x\\frac{dv}{dx}",
      },
      authoredExample: {
        prompt: "Solve \\(\\dfrac{dy}{dx} = \\dfrac{x + y}{x}\\).",
        steps: [
          "With \\(y = vx\\): \\(v + x\\dfrac{dv}{dx} = 1 + v\\), so \\(x\\dfrac{dv}{dx} = 1\\).",
          "\\(dv = \\dfrac{dx}{x}\\), so \\(v = \\log|x| + c\\).",
          "\\(\\dfrac{y}{x} = \\log|x| + c\\).",
        ],
        answer: "\\(y = x\\log|x| + cx\\)",
      },
      selfCheckExample: {
        prompt: "Is \\(\\dfrac{dy}{dx} = \\dfrac{x + y^2}{x}\\) homogeneous?",
        steps: ["The top has a degree 1 term and a degree 2 term."],
        answer: "No",
      },
      practiceSet: [
        { prompt: "Solve \\(\\dfrac{dy}{dx} = \\dfrac{y - x}{x}\\).", answer: "\\(y = cx - x\\log|x|\\)" },
        { prompt: "Solve \\(\\dfrac{dy}{dx} = \\dfrac{y}{x} + \\dfrac{y^2}{x^2}\\).", answer: "\\(-\\dfrac{x}{y} = \\log|x| + c\\)" },
      ],
      pyqExampleId: "127fb373-5727-413f-8e67-93b7b76ae213",
      traps: [
        {
          title: "Writing dy/dx = v",
          body: "y = vx is a product, so its derivative is \\(v + x\\dfrac{dv}{dx}\\). Using just v leaves no equation to separate.",
        },
        {
          title: "One sign, a different answer",
          body: "2023 and 2026 differ only in \\(x^2 + y^2\\) against \\(x^2 - y^2\\), and the answers swap the same way: \\(x^2 - y^2 = Cy\\) against \\(x^2 + y^2 = Ky\\). Check your answer by differentiating it.",
        },
        {
          title: "Stopping at v",
          body: "\\(\\dfrac{v}{1 + v^2} = cx\\) is not the answer. Put \\(v = \\dfrac{y}{x}\\) and clear the fractions.",
        },
      ],
    },
  ],
};
