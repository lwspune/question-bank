import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_MT_EQUALITY_NOTE: SubtopicNote = {
  subtopicName: "Equality of Matrices",
  title: "Equality of Matrices",
  oneLineDefinition:
    "Two matrices are equal when they have the same order and every pair of matching entries is equal, so one matrix equation gives several ordinary equations.",
  whyItMatters:
    "2 MCQs, one in 2023 and one in 2024, each with two row matrices: [2a − 7, 1] = [a, b − 1] gives (a, b) = (7, 2), and [x, y] = [2x − 1, 9] gives x = 1, y = 9.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmmt-equal",
      name: "Equal matrices",
      intuition:
        "Equal matrices are the same matrix written twice. Match the entries place by place, and each pair becomes one equation to solve.",
      definition:
        "- \\(A = B\\) means A and B have the same order and \\(a_{ij} = b_{ij}\\) for every i and j.\n" +
        "- A 2 by 2 equation gives 4 ordinary equations; a row of two entries gives 2.\n" +
        "- Solve the simplest equation first and substitute into the rest.\n" +
        "- Matrices of different orders are never equal, whatever their entries.",
      formula: {
        label: "Equality",
        latex: "A = B \\iff a_{ij} = b_{ij} \\text{ for all } i, j",
      },
      authoredExample: {
        prompt: "Find x, y, z if \\(\\begin{bmatrix} x + y & 2 \\\\ 5 & z \\end{bmatrix} = \\begin{bmatrix} 6 & x - y \\\\ 5 & 8 \\end{bmatrix}\\).",
        steps: [
          "Match entries: \\(x + y = 6\\), \\(2 = x - y\\), \\(z = 8\\).",
          "Adding the first two: \\(2x = 8\\), so \\(x = 4\\) and \\(y = 2\\).",
        ],
        answer: "\\(x = 4\\), \\(y = 2\\), \\(z = 8\\)",
      },
      selfCheckExample: {
        prompt: "Find p if \\([p + 3 \\;\\; 0] = [10 \\;\\; 0]\\).",
        steps: ["\\(p + 3 = 10\\)."],
        answer: "\\(p = 7\\)",
      },
      practiceSet: [
        { prompt: "Find a and b if \\(\\begin{bmatrix} a & 4 \\\\ 3 & b \\end{bmatrix} = \\begin{bmatrix} 2 & 4 \\\\ 3 & -1 \\end{bmatrix}\\).", answer: "\\(a = 2\\), \\(b = -1\\)" },
        { prompt: "Find x if \\([3x - 2 \\;\\; 5] = [x + 6 \\;\\; 5]\\).", answer: "\\(x = 4\\)" },
      ],
      pyqExampleId: "34a42497-0e31-4ded-a35d-5bd4b78a939d",
      traps: [
        {
          title: "Reading the pair in the wrong order",
          body: "From \\([2a - 7 \\;\\; 1] = [a \\;\\; b - 1]\\), \\(a = 7\\) and \\(b = 2\\), so \\((a, b) = (7, 2)\\). The option \\((2, 7)\\) swaps them.",
        },
        {
          title: "Solving only one entry",
          body: "Every matching pair is an equation. For \\([x \\;\\; y] = [2x - 1 \\;\\; 9]\\) the second pair gives \\(y = 9\\) directly; do not leave it out.",
        },
      ],
    },
  ],
};
