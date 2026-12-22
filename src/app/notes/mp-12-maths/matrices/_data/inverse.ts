import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_MT_INVERSE_NOTE: SubtopicNote = {
  subtopicName: "Elementary Operations and Inverse of a Matrix",
  title: "Invertible Matrices and the Inverse",
  oneLineDefinition:
    "B is the inverse of a square matrix A when AB = BA = I; only a square matrix can have one, and when it exists it is unique.",
  whyItMatters:
    "1 question, a 2025 true or false part: the inverse of a square matrix, if it exists, is unique (true). The present NCERT chapter teaches the inverse through its definition and two theorems, and the MP paper has asked only these facts here; finding an inverse by elementary row operations is no longer in the book.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmmt-inverse",
      name: "Invertible matrices and why the inverse is unique",
      intuition:
        "The inverse undoes A the way 1/5 undoes 5: multiplying by it, in either order, gives the identity. A number has only one reciprocal, and in the same way a matrix cannot have two different inverses.",
      definition:
        "- If A is a square matrix of order m and there is a square matrix B of the same order with \\(AB = BA = I\\), then B is the **inverse** of A, written \\(A^{-1}\\), and A is **invertible**.\n" +
        "- A rectangular matrix has no inverse: AB and BA can both be defined and equal only for square matrices of the same order.\n" +
        "- If B is the inverse of A, then A is the inverse of B.\n" +
        "- **Theorem 3 (uniqueness).** Let B and C both be inverses of A, so \\(AB = BA = I\\) and \\(AC = CA = I\\). Then \\(B = BI = B(AC) = (BA)C = IC = C\\).\n" +
        "- **Theorem 4.** If A and B are invertible of the same order, \\((AB)^{-1} = B^{-1}A^{-1}\\), the order reversed.",
      formula: {
        label: "Definition of the inverse",
        latex: "AB = BA = I \\;\\Rightarrow\\; B = A^{-1}",
      },
      authoredExample: {
        prompt: "Show that \\(B = \\begin{bmatrix} 2 & -5 \\\\ -1 & 3 \\end{bmatrix}\\) is the inverse of \\(A = \\begin{bmatrix} 3 & 5 \\\\ 1 & 2 \\end{bmatrix}\\).",
        steps: [
          "\\(AB = \\begin{bmatrix} 6 - 5 & -15 + 15 \\\\ 2 - 2 & -5 + 6 \\end{bmatrix} = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix} = I\\).",
          "\\(BA = \\begin{bmatrix} 6 - 5 & 10 - 10 \\\\ -3 + 3 & -5 + 6 \\end{bmatrix} = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix} = I\\).",
          "Both products are I, so by the definition B is the inverse of A.",
        ],
        answer: "\\(AB = BA = I\\), so \\(B = A^{-1}\\) (and A is the inverse of B)",
      },
      selfCheckExample: {
        prompt: "Can a \\(2 \\times 3\\) matrix have an inverse?",
        steps: ["An inverse needs AB and BA to be equal, which is possible only for square matrices of the same order."],
        answer: "No: only a square matrix can have an inverse",
      },
      practiceSet: [
        { prompt: "If B is the inverse of A, what is the inverse of B?", answer: "A" },
        { prompt: "A and B are invertible matrices of the same order. Write \\((AB)^{-1}\\) in terms of \\(A^{-1}\\) and \\(B^{-1}\\).", answer: "\\(B^{-1}A^{-1}\\)" },
      ],
      pyqExampleId: "bbae51cf-0b12-40d2-a278-4d6aba4a978c",
      traps: [
        {
          title: "Checking only one product",
          body: "The definition asks for BOTH \\(AB = I\\) and \\(BA = I\\). In a written answer, show the two products.",
        },
        {
          title: "Not reversing the order",
          body: "\\((AB)^{-1} = B^{-1}A^{-1}\\), not \\(A^{-1}B^{-1}\\), the same reversal as for the transpose of a product.",
        },
      ],
    },
  ],
};
