import type { SubtopicNote } from "@/app/notes/_types";

export const KEM_LC_DIFFERENTIABLE_NOTE: SubtopicNote = {
  subtopicName: "Points where a Function is Differentiable",
  title: "Points where a Function is Differentiable",
  oneLineDefinition:
    "Finding corners of modulus functions and constants that make two pieces join smoothly.",
  whyItMatters:
    "4 questions, 3 of them EASY, all from 2025. Look for corners, and check continuity before slopes.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kemlc-corner",
      name: "Corners and smooth joins",
      intuition:
        "A modulus reflects the part of the graph below the \\(x\\)-axis. Where the graph crosses the axis, the reflection makes a sharp corner, and a corner has no single slope.",
      definition:
        "- \\(|g(x)|\\) has a corner at every simple root of \\(g\\), where \\(g\\) changes sign.\n" +
        "- At a double root the graph only touches the axis and there is no corner.\n" +
        "- A piecewise function is differentiable at the join when it is continuous there and the two slopes are equal.\n" +
        "- A function that is not continuous at a point is not differentiable there.",
      visualizationSlug: "diff-modulus-corner",
      formula: {
        label: "Smooth join at a",
        latex: "f'(a^-)=f'(a^+)",
      },
      authoredExample: {
        prompt: "\\(f(x)=|x^2-2x-8|\\) is not differentiable at \\(x=a\\) and \\(x=b\\). Find \\(a^2+b^2\\).",
        steps: [
          "\\(x^2-2x-8=(x-4)(x+2)\\).",
          "The simple roots are \\(4\\) and \\(-2\\).",
        ],
        answer: "20",
      },
      selfCheckExample: {
        prompt: "\\(f(x)=x^2+ax+b\\) for \\(x<1\\) and \\(f(x)=4x\\) for \\(x\\ge1\\) is differentiable at 1. Find \\(a\\) and \\(b\\).",
        steps: [
          "Slopes: \\(2+a=4\\), so \\(a=2\\).",
          "Values: \\(1+a+b=4\\), so \\(b=1\\).",
        ],
        answer: "\\(a=2\\), \\(b=1\\)",
      },
      practiceSet: [
        { prompt: "Where is \\(|x-7|\\) not differentiable?", answer: "\\(x=7\\)" },
        { prompt: "Where is \\(|x^2-6x+9|\\) not differentiable?", answer: "Nowhere", method: "It is \\((x-3)^2\\)" },
        { prompt: "Where is \\(|x^2-5x+6|\\) not differentiable?", answer: "\\(x=2\\) and \\(x=3\\)" },
        { prompt: "Is \\(x|x|\\) differentiable at 0?", answer: "Yes" },
      ],
      pyqExampleId: "15d8f0c4-747a-41c9-919d-d676c8ecd91b",
      traps: [
        {
          title: "Check for a double root",
          body: "\\(|(x-3)^2|\\) is just \\((x-3)^2\\) and is smooth. Only a change of sign makes a corner.",
        },
        {
          title: "A modulus does not always make a corner",
          body: "In \\(\\sin|x|-|x|\\) the slopes at 0 are \\(1-1=0\\) on the right and \\(0\\) on the left, so the corners cancel.",
        },
        {
          title: "Continuity comes first",
          body: "Equal slopes alone are not enough. If the two pieces have different values at the join, there is a jump and no derivative.",
        },
      ],
    },
  ],
};
