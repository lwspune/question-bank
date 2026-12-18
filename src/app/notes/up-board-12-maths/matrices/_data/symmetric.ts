import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_MT_SYMMETRIC_NOTE: SubtopicNote = {
  subtopicName: "Symmetric and Skew-Symmetric Matrices",
  title: "Symmetric and Skew-Symmetric Matrices",
  oneLineDefinition:
    "A square matrix is symmetric when A′ = A and skew-symmetric when A′ = −A; every square matrix is the sum of one of each, ½(A + A′) plus ½(A − A′).",
  whyItMatters:
    "3 questions, all long: the definitions with a proof that AB − BA is skew-symmetric for symmetric A and B in 2023, and a 3 × 3 matrix written as the sum of a symmetric and a skew-symmetric matrix in 2025 and again in 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmmt-symmetric",
      name: "Symmetric and skew-symmetric parts",
      intuition:
        "A symmetric matrix is a mirror image of itself across the main diagonal; a skew-symmetric one is its own mirror image with signs flipped, which forces zeros on the diagonal. Averaging A with its transpose keeps only the mirror-symmetric part, and half their difference keeps the rest, so the two add back to A.",
      definition:
        "- **Symmetric:** \\(A' = A\\), so \\(a_{ij} = a_{ji}\\).\n" +
        "- **Skew-symmetric:** \\(A' = -A\\), so \\(a_{ij} = -a_{ji}\\) and every diagonal entry is 0.\n" +
        "- \\(P = \\tfrac{1}{2}(A + A')\\) is symmetric and \\(Q = \\tfrac{1}{2}(A - A')\\) is skew-symmetric, with \\(A = P + Q\\).\n" +
        "- To prove a matrix is skew-symmetric, take its transpose and show it equals minus itself, using \\((AB)' = B'A'\\).\n" +
        "- For symmetric A, B: \\((AB - BA)' = B'A' - A'B' = BA - AB = -(AB - BA)\\).\n" +
        "- Check the answer: P must be symmetric, Q must have zeros on the diagonal, and P + Q must give back A.",
      formula: {
        label: "Splitting a square matrix",
        latex: "A = \\underbrace{\\tfrac{1}{2}(A + A')}_{\\text{symmetric}} + \\underbrace{\\tfrac{1}{2}(A - A')}_{\\text{skew-symmetric}}",
      },
      authoredExample: {
        prompt: "Write \\(A = \\begin{bmatrix} 1 & 4 \\\\ 2 & 3 \\end{bmatrix}\\) as the sum of a symmetric and a skew-symmetric matrix.",
        steps: [
          "\\(A' = \\begin{bmatrix} 1 & 2 \\\\ 4 & 3 \\end{bmatrix}\\).",
          "\\(P = \\tfrac{1}{2}(A + A') = \\begin{bmatrix} 1 & 3 \\\\ 3 & 3 \\end{bmatrix}\\), \\(Q = \\tfrac{1}{2}(A - A') = \\begin{bmatrix} 0 & 1 \\\\ -1 & 0 \\end{bmatrix}\\).",
          "Check: \\(P + Q = A\\).",
        ],
        answer: "A = [[1, 3], [3, 3]] + [[0, 1], [−1, 0]]",
      },
      selfCheckExample: {
        prompt: "If A is any square matrix, is \\(A + A'\\) symmetric?",
        steps: ["\\((A + A')' = A' + A\\)."],
        answer: "Yes",
      },
      practiceSet: [
        { prompt: "What are the diagonal entries of a skew-symmetric matrix?", answer: "All zero" },
        { prompt: "If A is symmetric, is A² symmetric?", answer: "Yes: (A²)′ = A′A′ = A²" },
      ],
      pyqExampleId: "eeef3187-9743-42be-b53c-f0e5af544d3e",
      traps: [
        {
          title: "Forgetting the half",
          body: "A + A′ is symmetric, but it adds up to 2A with A − A′. Both parts need the factor ½.",
        },
      ],
    },
  ],
};
