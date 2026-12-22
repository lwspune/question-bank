import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_DT_INVERSE_NOTE: SubtopicNote = {
  subtopicName: "Adjoint and Inverse of a Matrix",
  title: "Adjoint and Inverse of a Matrix",
  oneLineDefinition:
    "The adjoint is the transpose of the matrix of cofactors; when the determinant is not zero, the inverse is the adjoint divided by the determinant.",
  whyItMatters:
    "8 questions: two from 2024, four from 2025 and two from 2026. The same written question came in 2024 (Q20) and 2026 (Q21): verify (AB)⁻¹ = B⁻¹A⁻¹ for A = [2, 3; 1, −4] and B = [1, −2; −1, 3]. 2025 asked the adjoint of a 2 by 2 matrix as a written answer, true or false lines on singular matrices and on det(A⁻¹), and |adj A| as a one-line answer; |adj A| for a 3 by 3 (2024) and det(A⁻¹) (2026) came as MCQs.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmdt-adjoint",
      name: "Minors, cofactors and the adjoint",
      intuition:
        "Every entry has a minor (the small determinant left when its row and column are struck out) and a cofactor (the minor with the chessboard sign). Collect the cofactors in a matrix and turn its rows into columns: that is the adjoint.",
      definition:
        "- **Minor** \\(M_{ij}\\): the determinant left after deleting row \\(i\\) and column \\(j\\).\n" +
        "- **Cofactor** \\(A_{ij} = (-1)^{i + j}M_{ij}\\).\n" +
        "- The value of a determinant is the sum of the entries of any row (or column) times their own cofactors, for example \\(|A| = a_{11}A_{11} + a_{12}A_{12} + a_{13}A_{13}\\).\n" +
        "- **Adjoint:** \\(\\operatorname{adj}A\\) is the **transpose** of the matrix of cofactors, so the cofactors of row 1 fill column 1.\n" +
        "- For a 2 by 2 matrix: swap the two diagonal entries and change the signs of the other two.",
      formula: {
        label: "Adjoint",
        latex: "\\operatorname{adj}A = \\begin{bmatrix} A_{11} & A_{21} & A_{31} \\\\ A_{12} & A_{22} & A_{32} \\\\ A_{13} & A_{23} & A_{33} \\end{bmatrix}, \\qquad \\operatorname{adj}\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix} = \\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix}",
      },
      authoredExample: {
        prompt: "Find \\(\\operatorname{adj}A\\) for \\(A = \\begin{bmatrix} 1 & 0 & -1 \\\\ 2 & 1 & 0 \\\\ 0 & 3 & 1 \\end{bmatrix}\\).",
        steps: [
          "Row 1 cofactors: \\(A_{11} = 1 - 0 = 1\\), \\(A_{12} = -(2 - 0) = -2\\), \\(A_{13} = 6 - 0 = 6\\).",
          "Row 2 cofactors: \\(A_{21} = -(0 + 3) = -3\\), \\(A_{22} = 1 - 0 = 1\\), \\(A_{23} = -(3 - 0) = -3\\).",
          "Row 3 cofactors: \\(A_{31} = 0 + 1 = 1\\), \\(A_{32} = -(0 + 2) = -2\\), \\(A_{33} = 1 - 0 = 1\\).",
          "Write each row of cofactors as a column.",
          "Check: \\(|A| = 1(1) + 0(-2) + (-1)(6) = -5\\), and \\(A(\\operatorname{adj}A) = -5I\\).",
        ],
        answer: "\\(\\operatorname{adj}A = \\begin{bmatrix} 1 & -3 & 1 \\\\ -2 & 1 & -2 \\\\ 6 & -3 & 1 \\end{bmatrix}\\)",
      },
      selfCheckExample: {
        prompt: "Write the adjoint of \\(\\begin{bmatrix} 5 & -2 \\\\ 3 & 1 \\end{bmatrix}\\).",
        steps: ["Swap 5 and 1; change the signs of \\(-2\\) and 3."],
        answer: "\\(\\begin{bmatrix} 1 & 2 \\\\ -3 & 5 \\end{bmatrix}\\)",
      },
      practiceSet: [
        { prompt: "Find the minor and the cofactor of the entry 4 in \\(\\begin{vmatrix} 1 & 4 \\\\ 6 & 3 \\end{vmatrix}\\).", answer: "Minor 6, cofactor \\(-6\\)" },
        { prompt: "Find the adjoint of \\(\\begin{bmatrix} 0 & 2 \\\\ -1 & 7 \\end{bmatrix}\\).", answer: "\\(\\begin{bmatrix} 7 & -2 \\\\ 1 & 0 \\end{bmatrix}\\)" },
      ],
      pyqExampleId: "53f3a38a-cadc-415a-bfcd-d264845e647a",
      traps: [
        {
          title: "Swapping the wrong pair",
          body: "In a 2 by 2 adjoint the diagonal entries change places and the other two only change sign. For \\(\\begin{bmatrix} 6 & 1 \\\\ 2 & 3 \\end{bmatrix}\\) the adjoint is \\(\\begin{bmatrix} 3 & -1 \\\\ -2 & 6 \\end{bmatrix}\\), not \\(\\begin{bmatrix} 3 & -2 \\\\ -1 & 6 \\end{bmatrix}\\).",
        },
        {
          title: "No transpose",
          body: "The matrix of cofactors is not yet the adjoint. In a 3 by 3, leaving the row 1 cofactors in row 1 gives a wrong adjoint and a wrong inverse.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmdt-adjdet",
      name: "Singular matrices and the determinant of adj A",
      intuition:
        "A times its adjoint is |A| times the identity. Take determinants of both sides and |A| comes out once for every row, which gives the size of |adj A| without finding the adjoint.",
      definition:
        "- \\(A(\\operatorname{adj}A) = (\\operatorname{adj}A)A = |A|\\,I\\).\n" +
        "- A square matrix is **singular** if \\(|A| = 0\\) and **non-singular** if \\(|A| \\neq 0\\).\n" +
        "- \\(|AB| = |A||B|\\) for square matrices of the same order.\n" +
        "- For a matrix of order \\(n\\): \\(|\\operatorname{adj}A| = |A|^{n - 1}\\). Order 2 gives \\(|A|\\); order 3 gives \\(|A|^2\\).",
      formula: {
        label: "Determinant of the adjoint",
        latex: "A(\\operatorname{adj}A) = |A|\\,I, \\qquad |\\operatorname{adj}A| = |A|^{n - 1}",
      },
      authoredExample: {
        prompt: "A is a square matrix of order 3 with \\(|A| = -3\\). Find \\(|\\operatorname{adj}A|\\) and \\(|A(\\operatorname{adj}A)|\\).",
        steps: [
          "\\(|\\operatorname{adj}A| = |A|^{3 - 1} = (-3)^2 = 9\\).",
          "\\(A(\\operatorname{adj}A) = -3I\\), a 3 by 3 matrix with \\(-3\\) down the diagonal.",
          "Its determinant is \\((-3)^3 = -27\\). Check: \\(|A||\\operatorname{adj}A| = (-3)(9) = -27\\).",
        ],
        answer: "\\(|\\operatorname{adj}A| = 9\\), \\(|A(\\operatorname{adj}A)| = -27\\)",
      },
      selfCheckExample: {
        prompt: "Is \\(\\begin{bmatrix} 3 & 6 \\\\ 2 & 4 \\end{bmatrix}\\) singular?",
        steps: ["Its determinant is \\(12 - 12\\)."],
        answer: "Yes, its determinant is 0",
      },
      practiceSet: [
        { prompt: "A is a square matrix of order 3 and \\(|\\operatorname{adj}A| = 25\\). Find \\(|A|\\).", answer: "\\(|A|^2 = 25\\), so \\(|A| = \\pm 5\\)" },
        { prompt: "For a 2 by 2 matrix A, \\(A(\\operatorname{adj}A) = \\begin{bmatrix} 7 & 0 \\\\ 0 & 7 \\end{bmatrix}\\). Find \\(|A|\\).", answer: "\\(|A| = 7\\)" },
      ],
      pyqExampleId: "a5d38570-087c-41a0-b632-bc2d43aedc09",
      traps: [
        {
          title: "Using the power n",
          body: "\\(|\\operatorname{adj}A| = |A|^{n - 1}\\), not \\(|A|^n\\). For a 3 by 3 matrix with \\(|A| = 5\\), \\(|\\operatorname{adj}A| = 25\\); the option 125 uses the wrong power.",
        },
        {
          title: "Singular means zero",
          body: "Singular is the matrix with determinant 0, the one with no inverse. A true or false line that calls a matrix with \\(|A| = 0\\) non-singular is false.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmdt-inverse",
      name: "The inverse, det of the inverse and (AB)⁻¹",
      intuition:
        "Since A times its adjoint is |A| times I, dividing the adjoint by |A| gives the matrix that multiplies A to I. This needs |A| to be non-zero, which is why only a non-singular matrix has an inverse.",
      definition:
        "- \\(A^{-1} = \\dfrac{1}{|A|}\\operatorname{adj}A\\), and it exists only when \\(|A| \\neq 0\\).\n" +
        "- \\(AA^{-1} = I\\) gives \\(|A||A^{-1}| = 1\\), so \\(\\det(A^{-1}) = \\dfrac{1}{\\det A}\\).\n" +
        "- For non-singular \\(A\\) and \\(B\\) of the same order, \\((AB)^{-1} = B^{-1}A^{-1}\\): the order is reversed.\n" +
        "- To verify it: find \\(AB\\) and its inverse; find \\(A^{-1}\\), \\(B^{-1}\\) and the product \\(B^{-1}A^{-1}\\); show the two are equal.",
      formula: {
        label: "Inverse of a matrix",
        latex: "A^{-1} = \\frac{1}{|A|}\\operatorname{adj}A, \\qquad (AB)^{-1} = B^{-1}A^{-1}, \\qquad |A^{-1}| = \\frac{1}{|A|}",
      },
      authoredExample: {
        prompt: "Find the inverse of \\(A = \\begin{bmatrix} 1 & 2 & 1 \\\\ 0 & 1 & 1 \\\\ 1 & 0 & 2 \\end{bmatrix}\\).",
        steps: [
          "\\(|A| = 1(2 - 0) - 2(0 - 1) + 1(0 - 1) = 2 + 2 - 1 = 3 \\neq 0\\), so \\(A^{-1}\\) exists.",
          "Cofactors: row 1: \\(2, 1, -1\\); row 2: \\(-4, 1, 2\\); row 3: \\(1, -1, 1\\).",
          "\\(\\operatorname{adj}A = \\begin{bmatrix} 2 & -4 & 1 \\\\ 1 & 1 & -1 \\\\ -1 & 2 & 1 \\end{bmatrix}\\).",
          "\\(A^{-1} = \\dfrac{1}{3}\\operatorname{adj}A\\).",
        ],
        answer: "\\(A^{-1} = \\dfrac{1}{3}\\begin{bmatrix} 2 & -4 & 1 \\\\ 1 & 1 & -1 \\\\ -1 & 2 & 1 \\end{bmatrix}\\)",
      },
      selfCheckExample: {
        prompt: "A is a square matrix of order 3 with \\(|A| = -5\\). Find \\(|A^{-1}|\\).",
        steps: ["\\(|A^{-1}| = \\dfrac{1}{|A|}\\)."],
        answer: "\\(-\\dfrac{1}{5}\\)",
      },
      practiceSet: [
        { prompt: "Find the inverse of \\(\\begin{bmatrix} 4 & 7 \\\\ 1 & 2 \\end{bmatrix}\\).", answer: "\\(|A| = 1\\), so \\(A^{-1} = \\begin{bmatrix} 2 & -7 \\\\ -1 & 4 \\end{bmatrix}\\)" },
        { prompt: "If \\(A^{-1} = \\begin{bmatrix} 2 & 1 \\\\ 1 & 1 \\end{bmatrix}\\) and \\(B^{-1} = \\begin{bmatrix} 1 & 0 \\\\ 2 & 1 \\end{bmatrix}\\), find \\((AB)^{-1}\\).", answer: "\\(B^{-1}A^{-1} = \\begin{bmatrix} 2 & 1 \\\\ 5 & 3 \\end{bmatrix}\\)" },
      ],
      pyqExampleId: "7204d004-21fa-4b1a-a3ff-90afbb2bb41c",
      traps: [
        {
          title: "The order in (AB)⁻¹",
          body: "\\((AB)^{-1} = B^{-1}A^{-1}\\), not \\(A^{-1}B^{-1}\\). Matrix products usually change when the order changes, so the wrong order does not verify.",
        },
        {
          title: "det of the inverse",
          body: "\\(\\det(A^{-1})\\) is \\(\\dfrac{1}{\\det A}\\), not \\(\\det A\\). A true or false line saying they are equal is false; give the reason \\(|A||A^{-1}| = |I| = 1\\).",
        },
        {
          title: "A negative determinant",
          body: "With \\(|A| = -4\\), every entry of the adjoint is divided by \\(-4\\), so every sign flips. Take the minus sign inside at the end, or keep \\(-\\dfrac{1}{4}\\) in front, but never drop it.",
        },
      ],
    },
  ],
};
