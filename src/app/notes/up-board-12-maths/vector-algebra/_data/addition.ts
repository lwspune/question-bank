import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_VA_ADDITION_NOTE: SubtopicNote = {
  subtopicName: "Addition of Vectors",
  title: "Addition of Vectors",
  oneLineDefinition:
    "By the triangle law, the vector from A to B is the position vector of B minus the position vector of A.",
  whyItMatters:
    "3 questions: 1 in 2025 and 2 in 2026. The unit vector along AB for A(1, 1, 1) and B(2, 5, 0) (2025); a right-angled triangle from three position vectors (2026); and collinearity of A(2, 3, −4), B(1, −2, 3), C(3, 8, −11) (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmva-join",
      name: "The vector joining two points",
      intuition:
        "Going from A to B is the same as going from the origin to B after undoing the trip from the origin to A. So AB is b minus a, never the other way round.",
      definition:
        "- **Triangle law:** \\(\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}\\).\n" +
        "- If A and B have position vectors \\(\\vec{a}\\) and \\(\\vec{b}\\), then \\(\\overrightarrow{AB} = \\vec{b} - \\vec{a}\\).\n" +
        "- For points \\(A(x_1, y_1, z_1)\\), \\(B(x_2, y_2, z_2)\\): \\(\\overrightarrow{AB} = (x_2 - x_1)\\hat{i} + (y_2 - y_1)\\hat{j} + (z_2 - z_1)\\hat{k}\\).\n" +
        "- The unit vector along AB is \\(\\dfrac{\\overrightarrow{AB}}{|\\overrightarrow{AB}|}\\).\n" +
        "- Three side vectors of a triangle add to zero: \\(\\overrightarrow{AB} + \\overrightarrow{BC} + \\overrightarrow{CA} = \\vec{0}\\).",
      formula: {
        label: "Joining two points",
        latex: "\\overrightarrow{AB} = \\vec{b} - \\vec{a}",
      },
      authoredExample: {
        prompt: "A and B have position vectors \\(\\hat{i} + 2\\hat{j} + 3\\hat{k}\\) and \\(4\\hat{i} + 6\\hat{j} + 3\\hat{k}\\). Find the unit vector along AB.",
        steps: [
          "\\(\\overrightarrow{AB} = 3\\hat{i} + 4\\hat{j}\\).",
          "\\(|\\overrightarrow{AB}| = \\sqrt{9 + 16} = 5\\).",
        ],
        answer: "\\(\\dfrac{3}{5}\\hat{i} + \\dfrac{4}{5}\\hat{j}\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\overrightarrow{PQ}\\) and its length for P(1, 0, 2) and Q(3, −1, 4).",
        steps: ["Subtract P from Q."],
        answer: "\\(2\\hat{i} - \\hat{j} + 2\\hat{k}\\), length 3",
      },
      practiceSet: [
        { prompt: "A and B have position vectors \\(\\hat{i} - \\hat{j}\\) and \\(3\\hat{i} + \\hat{j} + 2\\hat{k}\\). Find \\(\\overrightarrow{BA}\\).", answer: "\\(-2\\hat{i} - 2\\hat{j} - 2\\hat{k}\\)" },
        { prompt: "Simplify \\(\\overrightarrow{AB} + \\overrightarrow{BC} - \\overrightarrow{AC}\\).", answer: "\\(\\vec{0}\\)" },
      ],
      pyqExampleId: "8b7e6230-2b79-4c19-9e52-4f00c92dd273",
      traps: [
        {
          title: "Subtracting the wrong way",
          body: "\\(\\overrightarrow{AB}\\) is end minus start: \\(\\vec{b} - \\vec{a}\\). The reverse gives \\(\\overrightarrow{BA}\\).",
        },
        {
          title: "Stopping at AB",
          body: "If the question asks for a unit vector, divide by the magnitude.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmva-collinear",
      name: "Collinear points",
      intuition:
        "Three points lie on one line when the step from A to B and the step from A to C point along the same line, so one is a multiple of the other.",
      definition:
        "- A, B, C are collinear when \\(\\overrightarrow{AC} = \\lambda\\,\\overrightarrow{AB}\\) for some scalar \\(\\lambda\\).\n" +
        "- Equivalently, the components of \\(\\overrightarrow{AB}\\) and \\(\\overrightarrow{AC}\\) are in proportion.\n" +
        "- Another test: one of the three lengths equals the sum of the other two, for example \\(|\\overrightarrow{AB}| + |\\overrightarrow{BC}| = |\\overrightarrow{AC}|\\).",
      formula: {
        label: "Collinearity",
        latex: "\\overrightarrow{AC} = \\lambda\\,\\overrightarrow{AB}",
      },
      authoredExample: {
        prompt: "Show that A(1, 2, 3), B(2, 4, 5) and C(4, 8, 9) are collinear.",
        steps: [
          "\\(\\overrightarrow{AB} = \\hat{i} + 2\\hat{j} + 2\\hat{k}\\) and \\(\\overrightarrow{AC} = 3\\hat{i} + 6\\hat{j} + 6\\hat{k}\\).",
          "\\(\\overrightarrow{AC} = 3\\,\\overrightarrow{AB}\\), and the two share the point A.",
        ],
        answer: "Collinear, with AC = 3 AB",
      },
      selfCheckExample: {
        prompt: "Are A(0, 0, 0), B(1, 1, 1) and C(2, 2, 3) collinear?",
        steps: ["\\(\\overrightarrow{AB} = (1, 1, 1)\\), \\(\\overrightarrow{AC} = (2, 2, 3)\\): the ratios 2, 2, 3 differ."],
        answer: "No",
      },
      practiceSet: [
        { prompt: "Find k if A(1, 1, 1), B(2, 3, 0) and C(4, k, −2) are collinear.", answer: "k = 7" },
        { prompt: "If A, B, C are collinear with \\(\\overrightarrow{AB} = 2\\hat{i} - \\hat{j}\\) and \\(\\overrightarrow{AC} = -6\\hat{i} + 3\\hat{j}\\), find λ in AC = λ AB.", answer: "λ = −3" },
      ],
      pyqExampleId: "ebc1a9e2-bdae-45f5-83c9-cd3f2bf1fcca",
      traps: [
        {
          title: "Parallel is not enough for points",
          body: "Parallel vectors AB and CD may lie on different lines. For points, use two vectors from the same point, such as AB and AC.",
        },
        {
          title: "A negative λ is fine",
          body: "\\(\\overrightarrow{AC} = -\\overrightarrow{AB}\\) still puts A, B, C on one line, with A between B and C.",
        },
      ],
    },
  ],
};
