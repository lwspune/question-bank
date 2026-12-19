import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_DT_INVERSE_NOTE: SubtopicNote = {
  subtopicName: "Adjoint and Inverse of a Matrix",
  title: "Adjoint and Inverse of a Matrix",
  oneLineDefinition:
    "The adjoint is the transpose of the matrix of cofactors, and dividing it by the determinant gives the inverse.",
  whyItMatters:
    "7 questions: 1 in 2023 and 2 in each later year, five MCQs, one 2-mark answer and one 5-mark answer. Four MCQs ask for the adjoint of a 2 by 2 matrix, and adj of [3, −5; −1, 2] was set in 2024 and again in 2026. The 2026 written answer finds a 2 by 2 inverse, and the 2025 5-mark answer finds (AB)⁻¹ for two 3 by 3 matrices.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmdt-adjoint",
      name: "The adjoint",
      intuition:
        "For a 2 by 2 matrix the adjoint is a quick rearrangement: swap the two diagonal entries and change the sign of the other two. For a 3 by 3 matrix, find every cofactor and transpose.",
      definition:
        "- \\(\\operatorname{adj}\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix} = \\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix}\\).\n" +
        "- The cofactor of \\(a_{ij}\\) is \\(A_{ij} = (-1)^{i + j}M_{ij}\\), where \\(M_{ij}\\) is the minor (strike out row i and column j).\n" +
        "- \\(\\operatorname{adj}A\\) is the **transpose** of the matrix of cofactors: the cofactors of row 1 go down column 1.\n" +
        "- Check: \\(A(\\operatorname{adj}A) = (\\operatorname{adj}A)A = |A|\\,I\\).",
      formula: {
        label: "Adjoint of a 2 by 2 matrix",
        latex: "\\operatorname{adj}\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix} = \\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix}",
      },
      authoredExample: {
        prompt: "Find \\(\\operatorname{adj}A\\) for \\(A = \\begin{bmatrix} 1 & -1 & 2 \\\\ 0 & 2 & -3 \\\\ 3 & -2 & 4 \\end{bmatrix}\\).",
        steps: [
          "Cofactors of row 1: \\(2, -9, -6\\). Row 2: \\(0, -2, -1\\). Row 3: \\(-1, 3, 2\\).",
          "Write each row of cofactors as a column.",
          "Check: \\(|A| = -1\\), and \\(A(\\operatorname{adj}A) = -I\\).",
        ],
        answer: "\\(\\begin{bmatrix} 2 & 0 & -1 \\\\ -9 & -2 & 3 \\\\ -6 & -1 & 2 \\end{bmatrix}\\)",
      },
      selfCheckExample: {
        prompt: "Write the adjoint of \\(\\begin{bmatrix} p & q \\\\ r & s \\end{bmatrix}\\).",
        steps: ["Swap the diagonal, negate the rest."],
        answer: "\\(\\begin{bmatrix} s & -q \\\\ -r & p \\end{bmatrix}\\)",
      },
      practiceSet: [
        { prompt: "Find the adjoint of \\(\\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix}\\).", answer: "\\(\\begin{bmatrix} 0 & -1 \\\\ -1 & 0 \\end{bmatrix}\\)" },
        { prompt: "A is 2 by 2 with \\(|A| = 7\\). Find \\(A(\\operatorname{adj}A)\\).", answer: "\\(7I = \\begin{bmatrix} 7 & 0 \\\\ 0 & 7 \\end{bmatrix}\\)" },
      ],
      pyqExampleId: "4e8e2b74-a9f9-4434-bd16-bb28f9625e42",
      traps: [
        {
          title: "Swapping the wrong pair",
          body: "The diagonal entries swap places; the off-diagonal entries stay put and change sign. For \\(\\begin{bmatrix} 2 & 3 \\\\ 5 & 4 \\end{bmatrix}\\) the adjoint is \\(\\begin{bmatrix} 4 & -3 \\\\ -5 & 2 \\end{bmatrix}\\), not \\(\\begin{bmatrix} 4 & -5 \\\\ -3 & 2 \\end{bmatrix}\\).",
        },
        {
          title: "Forgetting to transpose",
          body: "In a 3 by 3 adjoint the cofactors of row 1 form column 1. Leaving them as a row gives the cofactor matrix, not the adjoint.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmdt-inverse",
      name: "The inverse and (AB)⁻¹",
      intuition:
        "Since A times its adjoint is |A| times the identity, dividing the adjoint by |A| gives a matrix that multiplies A to the identity. That needs |A| to be non-zero.",
      definition:
        "- \\(A^{-1} = \\dfrac{1}{|A|}\\operatorname{adj}A\\), which exists only when \\(|A| \\neq 0\\) (A is non-singular).\n" +
        "- For a 2 by 2 matrix: \\(\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}^{-1} = \\dfrac{1}{ad - bc}\\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix}\\).\n" +
        "- \\((AB)^{-1} = B^{-1}A^{-1}\\), the order reversed. Or multiply AB first and invert the product.\n" +
        "- Check any inverse by multiplying: \\(AA^{-1} = I\\).",
      formula: {
        label: "Inverse",
        latex: "A^{-1} = \\frac{1}{|A|}\\operatorname{adj}A, \\qquad (AB)^{-1} = B^{-1}A^{-1}",
      },
      authoredExample: {
        prompt: "Find the inverse of \\(\\begin{bmatrix} 2 & 5 \\\\ 1 & 3 \\end{bmatrix}\\).",
        steps: [
          "\\(|A| = 6 - 5 = 1\\), so the inverse exists.",
          "\\(\\operatorname{adj}A = \\begin{bmatrix} 3 & -5 \\\\ -1 & 2 \\end{bmatrix}\\); divide by 1.",
        ],
        answer: "\\(\\begin{bmatrix} 3 & -5 \\\\ -1 & 2 \\end{bmatrix}\\)",
      },
      selfCheckExample: {
        prompt: "Does \\(\\begin{bmatrix} 2 & 4 \\\\ 1 & 2 \\end{bmatrix}\\) have an inverse?",
        steps: ["Its determinant is \\(4 - 4\\)."],
        answer: "No, the determinant is 0",
      },
      practiceSet: [
        { prompt: "Find the inverse of \\(\\begin{bmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{bmatrix}\\).", answer: "\\(\\begin{bmatrix} \\cos\\theta & \\sin\\theta \\\\ -\\sin\\theta & \\cos\\theta \\end{bmatrix}\\)" },
        { prompt: "If \\(A^{-1} = \\begin{bmatrix} 1 & 2 \\\\ 0 & 1 \\end{bmatrix}\\) and \\(B^{-1} = \\begin{bmatrix} 1 & 0 \\\\ 3 & 1 \\end{bmatrix}\\), find \\((AB)^{-1}\\).", answer: "\\(\\begin{bmatrix} 1 & 2 \\\\ 3 & 7 \\end{bmatrix}\\)" },
      ],
      pyqExampleId: "0f3740ea-a838-4a8c-87ef-9b217ae8e673",
      traps: [
        {
          title: "Turning each entry upside down",
          body: "For \\(\\begin{bmatrix} 2 & -3 \\\\ 4 & 6 \\end{bmatrix}\\), \\(|A| = 24\\) and the inverse is \\(\\dfrac{1}{24}\\begin{bmatrix} 6 & 3 \\\\ -4 & 2 \\end{bmatrix}\\), with entries \\(\\dfrac{1}{4}, \\dfrac{1}{8}, -\\dfrac{1}{6}, \\dfrac{1}{12}\\). The options with 4, 8, 6, 12 flip each entry; an inverse matrix is never found entry by entry.",
        },
        {
          title: "The order in (AB)⁻¹",
          body: "\\((AB)^{-1} = B^{-1}A^{-1}\\), not \\(A^{-1}B^{-1}\\). Matrix products do not commute, so the wrong order gives a different matrix.",
        },
      ],
    },
  ],
};
