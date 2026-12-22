import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_DT_INVERSE_NOTE: SubtopicNote = {
  subtopicName: "Adjoint and Inverse of a Matrix",
  title: "Adjoint and Inverse of a Matrix",
  oneLineDefinition:
    "Build the cofactor of every entry, place them in a matrix and transpose it to get adj A; if |A| is non-zero, A⁻¹ equals adj A over |A|.",
  whyItMatters:
    "7 questions: three one-mark MCQs and one 4-mark Part E question from every paper. The MCQs asked det(A⁻¹) in 2024, |adj A| for a 3 by 3 matrix in 2025 and |adj A| for a 2 by 2 matrix in 2026 Exam 1. The compulsory Part E question (Q52 in 2024, Q47 since) asked students to show that a 2 by 2 matrix satisfies a matrix equation of the second degree and then use it to find A⁻¹: the same matrix in 2024, 2025 and 2026 Exam 2, and a new one in 2026 Exam 1.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kamdt-cofactor",
      name: "Minors, cofactors, the adjoint and the inverse",
      intuition:
        "Hide the row and the column through an entry, and the small determinant still showing is that entry's minor. Attach the chessboard sign and it becomes the cofactor. Do this nine times, set the cofactors out as a matrix, then flip it about its leading diagonal to get the adjoint. Divide by the determinant and you have the inverse.",
      definition:
        "- **Minor** \\(M_{ij}\\): cover row \\(i\\) and column \\(j\\); the determinant of what remains.\n" +
        "- **Cofactor** \\(A_{ij} = (-1)^{i + j}M_{ij}\\).\n" +
        "- **Adjoint:** take the cofactor matrix and transpose it. What you found for row 1 is written down column 1.\n" +
        "- Order 2 shortcut: the two diagonal entries trade places, and the two off-diagonal entries keep their places but turn negative.\n" +
        "- \\(A^{-1} = \\dfrac{1}{|A|}\\operatorname{adj}A\\), defined only for \\(|A| \\neq 0\\).",
      formula: {
        label: "Adjoint and inverse",
        latex: "\\operatorname{adj}A = \\left[A_{ij}\\right]^{T}, \\qquad A^{-1} = \\frac{1}{|A|}\\operatorname{adj}A",
      },
      authoredExample: {
        prompt: "Find the inverse of \\(A = \\begin{bmatrix} 2 & 0 & 1 \\\\ 1 & 1 & 0 \\\\ 0 & 3 & 1 \\end{bmatrix}\\).",
        steps: [
          "\\(|A| = 2(1 - 0) - 0 + 1(3 - 0) = 5 \\neq 0\\), so the inverse exists.",
          "From row 1: \\(A_{11} = 1\\), \\(A_{12} = -(1 - 0) = -1\\), \\(A_{13} = 3\\).",
          "From row 2: \\(A_{21} = -(0 - 3) = 3\\), \\(A_{22} = 2 - 0 = 2\\), \\(A_{23} = -(6 - 0) = -6\\).",
          "From row 3: \\(A_{31} = 0 - 1 = -1\\), \\(A_{32} = -(0 - 1) = 1\\), \\(A_{33} = 2 - 0 = 2\\).",
          "Transpose: \\(\\operatorname{adj}A = \\begin{bmatrix} 1 & 3 & -1 \\\\ -1 & 2 & 1 \\\\ 3 & -6 & 2 \\end{bmatrix}\\).",
        ],
        answer: "\\(A^{-1} = \\dfrac{1}{5}\\begin{bmatrix} 1 & 3 & -1 \\\\ -1 & 2 & 1 \\\\ 3 & -6 & 2 \\end{bmatrix}\\)",
      },
      selfCheckExample: {
        prompt: "Find the inverse of \\(\\begin{bmatrix} 5 & 2 \\\\ 7 & 3 \\end{bmatrix}\\).",
        steps: ["Here \\(|A| = 15 - 14 = 1\\); 5 and 3 trade places, 2 and 7 become negative."],
        answer: "\\(\\begin{bmatrix} 3 & -2 \\\\ -7 & 5 \\end{bmatrix}\\)",
      },
      practiceSet: [
        { prompt: "Find the cofactor \\(A_{12}\\) of \\(\\begin{bmatrix} 1 & 4 & 2 \\\\ 3 & 0 & -1 \\\\ 5 & 2 & 6 \\end{bmatrix}\\).", answer: "\\(-(18 + 5) = -23\\)" },
        { prompt: "Write the adjoint of \\(\\begin{bmatrix} -2 & 5 \\\\ 1 & 4 \\end{bmatrix}\\).", answer: "\\(\\begin{bmatrix} 4 & -5 \\\\ -1 & -2 \\end{bmatrix}\\)" },
      ],
      traps: [
        {
          title: "No transpose",
          body: "Stopping at the cofactor matrix is the classic 3 by 3 error. Unless you transpose, the adjoint is wrong, and so is every line of the inverse built on it.",
        },
        {
          title: "Swapping the wrong pair",
          body: "Only the diagonal pair trades places. \\(\\begin{bmatrix} 6 & 1 \\\\ 4 & 3 \\end{bmatrix}\\) has adjoint \\(\\begin{bmatrix} 3 & -1 \\\\ -4 & 6 \\end{bmatrix}\\); moving 1 and 4 as well gives \\(\\begin{bmatrix} 3 & -4 \\\\ -1 & 6 \\end{bmatrix}\\), which is wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamdt-adjdet",
      name: "The determinants of adj A and of A⁻¹",
      intuition:
        "The product of A and adj A is the scalar matrix with |A| along its diagonal. Its determinant is |A| raised to the order, and one of those copies belongs to A itself, so the rest belong to adj A. The inverse is even simpler: A and A⁻¹ multiply to I, and |I| = 1.",
      definition:
        "- \\(A(\\operatorname{adj}A) = (\\operatorname{adj}A)A = |A|\\,I\\).\n" +
        "- \\(|A| = 0\\): A is **singular**. \\(|A| \\neq 0\\): A is **non-singular**. Only a non-singular matrix has an inverse.\n" +
        "- Order \\(n\\): \\(|\\operatorname{adj}A| = |A|^{n - 1}\\), which is \\(|A|\\) itself for order 2 and \\(|A|^2\\) for order 3.\n" +
        "- From \\(AA^{-1} = I\\): \\(|A||A^{-1}| = 1\\), so \\(|A^{-1}| = \\dfrac{1}{|A|}\\).",
      formula: {
        label: "Determinant of the adjoint and of the inverse",
        latex: "|\\operatorname{adj}A| = |A|^{n - 1}, \\qquad |A^{-1}| = \\frac{1}{|A|}",
      },
      authoredExample: {
        prompt: "A is a non-singular matrix of order 3 with \\(|A| = 4\\). Find \\(|\\operatorname{adj}A|\\), \\(|A^{-1}|\\) and \\(|A(\\operatorname{adj}A)|\\).",
        steps: [
          "\\(|\\operatorname{adj}A| = |A|^{3 - 1} = 4^2 = 16\\).",
          "\\(|A^{-1}| = \\dfrac{1}{|A|} = \\dfrac{1}{4}\\).",
          "\\(A(\\operatorname{adj}A) = 4I\\) of order 3, so its determinant is \\(4^3 = 64\\). Check: \\(|A||\\operatorname{adj}A| = 4 \\times 16 = 64\\).",
        ],
        answer: "\\(16\\), \\(\\dfrac{1}{4}\\) and \\(64\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(|\\operatorname{adj}A|\\) for \\(A = \\begin{bmatrix} 3 & 1 \\\\ 2 & 4 \\end{bmatrix}\\).",
        steps: ["Order 2, so \\(|\\operatorname{adj}A| = |A| = 12 - 2\\)."],
        answer: "10",
      },
      practiceSet: [
        { prompt: "A is a square matrix of order 3 with \\(|\\operatorname{adj}A| = 49\\). Find \\(|A|\\).", answer: "\\(|A|^2 = 49\\), so \\(|A| = \\pm 7\\)" },
        { prompt: "A is an invertible matrix with \\(|A| = -\\frac{1}{3}\\). Find \\(|A^{-1}|\\).", answer: "\\(-3\\)" },
      ],
      pyqExampleId: "7e7ee5e6-1f58-47c6-8fdd-3d6a020bf898",
      traps: [
        {
          title: "Using the power n",
          body: "The power is one less than the order. An order 3 matrix gives \\(|A|^2\\); the option \\(|A|^3\\) catches the student who uses the order itself.",
        },
        {
          title: "det of the inverse is not det A",
          body: "With \\(|A| = 6\\), \\(|A^{-1}| = \\dfrac{1}{6}\\). The option 6 repeats \\(|A|\\), and an option like \\(\\dfrac{1}{36}\\) squares it; neither follows from \\(|A||A^{-1}| = 1\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamdt-polyinv",
      name: "Finding A⁻¹ from a matrix equation",
      intuition:
        "If \\(A\\) satisfies an equation like \\(A^2 + pA + qI = O\\) with \\(q\\) not zero, multiply every term by \\(A^{-1}\\). Each power of \\(A\\) drops by one, \\(I\\) becomes \\(A^{-1}\\), and the equation can be solved for \\(A^{-1}\\) with no cofactors at all.",
      definition:
        "- **Show part:** find \\(A^2\\) by multiplying row by column, then \\(pA\\) and \\(qI\\), and add entry by entry to reach the zero matrix \\(O\\).\n" +
        "- State \\(|A| \\neq 0\\), so \\(A^{-1}\\) exists.\n" +
        "- Multiply \\(A^2 + pA + qI = O\\) by \\(A^{-1}\\): \\(A^2A^{-1} = A\\), \\(AA^{-1} = I\\) and \\(IA^{-1} = A^{-1}\\), so \\(A + pI + qA^{-1} = O\\).\n" +
        "- Solve: \\(A^{-1} = -\\dfrac{1}{q}(A + pI)\\), then write the matrix out.\n" +
        "- Check: \\(AA^{-1}\\) should come out as \\(I\\).",
      formula: {
        label: "Inverse from the equation",
        latex: "A^2 + pA + qI = O,\\ q \\neq 0 \\ \\Rightarrow\\ A^{-1} = -\\frac{1}{q}\\left(A + pI\\right)",
      },
      authoredExample: {
        prompt: "Show that \\(A = \\begin{bmatrix} 5 & 1 \\\\ 4 & 2 \\end{bmatrix}\\) satisfies \\(A^2 - 7A + 6I = O\\). Hence find \\(A^{-1}\\).",
        steps: [
          "\\(A^2 = \\begin{bmatrix} 25 + 4 & 5 + 2 \\\\ 20 + 8 & 4 + 4 \\end{bmatrix} = \\begin{bmatrix} 29 & 7 \\\\ 28 & 8 \\end{bmatrix}\\).",
          "\\(A^2 - 7A + 6I = \\begin{bmatrix} 29 - 35 + 6 & 7 - 7 + 0 \\\\ 28 - 28 + 0 & 8 - 14 + 6 \\end{bmatrix} = \\begin{bmatrix} 0 & 0 \\\\ 0 & 0 \\end{bmatrix} = O\\).",
          "\\(|A| = 10 - 4 = 6 \\neq 0\\), so \\(A^{-1}\\) exists. Multiply by \\(A^{-1}\\): \\(A - 7I + 6A^{-1} = O\\).",
          "\\(A^{-1} = \\dfrac{1}{6}(7I - A) = \\dfrac{1}{6}\\begin{bmatrix} 7 - 5 & 0 - 1 \\\\ 0 - 4 & 7 - 2 \\end{bmatrix}\\).",
        ],
        answer: "\\(A^{-1} = \\dfrac{1}{6}\\begin{bmatrix} 2 & -1 \\\\ -4 & 5 \\end{bmatrix}\\)",
      },
      selfCheckExample: {
        prompt: "An invertible matrix A satisfies \\(A^2 - 9A + 14I = O\\). Write \\(A^{-1}\\) in terms of \\(A\\) and \\(I\\).",
        steps: ["Multiply by \\(A^{-1}\\): \\(A - 9I + 14A^{-1} = O\\)."],
        answer: "\\(A^{-1} = \\dfrac{1}{14}(9I - A)\\)",
      },
      practiceSet: [
        { prompt: "Show that \\(A = \\begin{bmatrix} 3 & 0 \\\\ 1 & 2 \\end{bmatrix}\\) satisfies \\(A^2 - 5A + 6I = O\\) and use it to find \\(A^{-1}\\).", answer: "\\(A^2 = \\begin{bmatrix} 9 & 0 \\\\ 5 & 4 \\end{bmatrix}\\); \\(A^{-1} = \\dfrac{1}{6}(5I - A) = \\dfrac{1}{6}\\begin{bmatrix} 2 & 0 \\\\ -1 & 3 \\end{bmatrix}\\)" },
        { prompt: "An invertible matrix A satisfies \\(A^2 + A - 2I = O\\). Write \\(A^{-1}\\) in terms of \\(A\\) and \\(I\\).", answer: "\\(A + I - 2A^{-1} = O\\), so \\(A^{-1} = \\dfrac{1}{2}(A + I)\\)" },
      ],
      pyqExampleId: "94de7189-0254-4235-ae74-bc4eedd8bd3c",
      traps: [
        {
          title: "I times A⁻¹ is A⁻¹, not I",
          body: "When the equation is multiplied by \\(A^{-1}\\), the term \\(6I\\) becomes \\(6A^{-1}\\). Writing \\(6I\\) again leaves nothing to solve for.",
        },
        {
          title: "kI minus A flips the off-diagonal signs",
          body: "In \\(7I - A\\) the identity has zeros off the diagonal, so those entries of the answer are the negatives of A's: for \\(A = \\begin{bmatrix} 5 & 1 \\\\ 4 & 2 \\end{bmatrix}\\) they are \\(-1\\) and \\(-4\\). Subtracting 7 from them as well is a common slip.",
        },
        {
          title: "Squaring entry by entry",
          body: "\\(A^2\\) is \\(A\\) times \\(A\\), row by column. Squaring each entry gives a wrong matrix, and then the show part does not come out to \\(O\\), which costs the marks of both parts.",
        },
      ],
    },
  ],
};
