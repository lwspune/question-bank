import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_DT_ADJOINT_NOTE: SubtopicNote = {
  subtopicName: "Adjoint and Inverse of a Matrix",
  title: "Adjoint and Inverse of a Matrix",
  oneLineDefinition:
    "The adjoint of a square matrix is the transpose of its matrix of cofactors; a matrix whose determinant is not 0 is non-singular, and its inverse is the adjoint divided by the determinant.",
  whyItMatters:
    "2 questions: define singular and non-singular matrices (2020) and choose |adj A| for a non-singular matrix of order 3 (a 2025 MCQ). The cofactors, the adjoint and the inverse on this page are also the working inside every matrix-method answer on the next page.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmdt-inverse",
      name: "Singular matrices, the adjoint and the inverse",
      intuition:
        "The determinant decides whether a square matrix can be undone. If it is 0 the matrix is singular and has no inverse. If it is not 0, build the adjoint from cofactors and divide it by the determinant.",
      definition:
        "- A square matrix \\(A\\) is **singular** if \\(|A| = 0\\) and **non-singular** if \\(|A| \\neq 0\\).\n" +
        "- **Minor** \\(M_{ij}\\): the determinant left after striking out row \\(i\\) and column \\(j\\). **Cofactor** \\(A_{ij} = (-1)^{i + j}M_{ij}\\).\n" +
        "- \\(\\operatorname{adj}A\\) is the **transpose** of the matrix of cofactors: the cofactors of row 1 are written down column 1.\n" +
        "- For a 2 by 2 matrix, the entries on the leading diagonal change places and the other two entries change sign.\n" +
        "- \\(A(\\operatorname{adj}A) = (\\operatorname{adj}A)A = |A|\\,I\\).\n" +
        "- \\(A\\) has an inverse if and only if it is non-singular, and then \\(A^{-1} = \\dfrac{1}{|A|}\\operatorname{adj}A\\).",
      formula: {
        label: "Inverse of a non-singular matrix",
        latex: "A^{-1} = \\frac{1}{|A|}\\operatorname{adj}A \\quad (|A| \\neq 0), \\qquad \\operatorname{adj}\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix} = \\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix}",
      },
      authoredExample: {
        prompt: "Show that \\(A = \\begin{bmatrix} 3 & -1 \\\\ 4 & 2 \\end{bmatrix}\\) is non-singular and find \\(A^{-1}\\).",
        steps: [
          "\\(|A| = 6 - (-4) = 10 \\neq 0\\), so \\(A\\) is non-singular and \\(A^{-1}\\) exists.",
          "Swap 3 and 2; change the signs of \\(-1\\) and 4: \\(\\operatorname{adj}A = \\begin{bmatrix} 2 & 1 \\\\ -4 & 3 \\end{bmatrix}\\).",
          "\\(A^{-1} = \\dfrac{1}{10}\\begin{bmatrix} 2 & 1 \\\\ -4 & 3 \\end{bmatrix}\\).",
          "Check: \\(A(\\operatorname{adj}A) = \\begin{bmatrix} 10 & 0 \\\\ 0 & 10 \\end{bmatrix} = 10I\\).",
        ],
        answer: "\\(A^{-1} = \\dfrac{1}{10}\\begin{bmatrix} 2 & 1 \\\\ -4 & 3 \\end{bmatrix}\\)",
      },
      selfCheckExample: {
        prompt: "Is \\(\\begin{bmatrix} 6 & 9 \\\\ 4 & 6 \\end{bmatrix}\\) singular or non-singular?",
        steps: ["\\(36 - 36 = 0\\)."],
        answer: "Singular, so it has no inverse",
      },
      practiceSet: [
        { prompt: "For which \\(k\\) is \\(\\begin{bmatrix} k & 2 \\\\ 8 & 4 \\end{bmatrix}\\) singular?", answer: "\\(4k - 16 = 0\\), so \\(k = 4\\)" },
        { prompt: "Find the cofactor \\(A_{23}\\) in \\(\\begin{vmatrix} 1 & 2 & 3 \\\\ 4 & 5 & 6 \\\\ 7 & 8 & 0 \\end{vmatrix}\\).", answer: "\\(A_{23} = -(8 - 14) = 6\\)" },
      ],
      pyqExampleId: "ea578fb2-e69a-4715-9286-4eac7291e4f2",
      traps: [
        {
          title: "Singular is not the zero matrix",
          body: "A singular matrix has determinant 0; its entries need not be 0. \\(\\begin{bmatrix} 1 & 3 \\\\ 2 & 6 \\end{bmatrix}\\) is singular with no zero entry. Define it by \\(|A| = 0\\).",
        },
        {
          title: "Cofactors left in rows",
          body: "The matrix of cofactors is not yet the adjoint. Write each row of cofactors as a column; skipping the transpose gives a wrong inverse in every 3 by 3 answer.",
        },
        {
          title: "Multiplying by |A|",
          body: "\\(A^{-1} = \\dfrac{1}{|A|}\\operatorname{adj}A\\): the adjoint is divided by the determinant, never multiplied by it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmdt-adjsize",
      name: "Determinants of adj A, A⁻¹, AB and kA",
      intuition:
        "Take the determinant of both sides of A(adj A) = |A| I. The right side is |A| times the identity, so its determinant has |A| once for every row; divide by |A| and the size of the adjoint's determinant is left.",
      definition:
        "- \\(|AB| = |A||B|\\) for square matrices of the same order.\n" +
        "- For order \\(n\\): \\(|\\operatorname{adj}A| = |A|^{n - 1}\\). Order 2 gives \\(|A|\\); order 3 gives \\(|A|^2\\).\n" +
        "- \\(|A^{-1}| = \\dfrac{1}{|A|}\\), since \\(|A||A^{-1}| = |I| = 1\\).\n" +
        "- \\(|kA| = k^n|A|\\): each of the \\(n\\) rows gives one factor \\(k\\).",
      formula: {
        label: "Determinant rules for order n",
        latex: "|\\operatorname{adj}A| = |A|^{n - 1}, \\quad |A^{-1}| = \\frac{1}{|A|}, \\quad |AB| = |A||B|, \\quad |kA| = k^n|A|",
      },
      authoredExample: {
        prompt: "A is a square matrix of order 2 with \\(|A| = -5\\). Find \\(|\\operatorname{adj}A|\\), \\(|A^{-1}|\\) and \\(|3A|\\).",
        steps: [
          "\\(n = 2\\): \\(|\\operatorname{adj}A| = |A|^{1} = -5\\).",
          "\\(|A^{-1}| = \\dfrac{1}{-5} = -\\dfrac{1}{5}\\).",
          "\\(|3A| = 3^2|A| = 9 \\times (-5) = -45\\).",
        ],
        answer: "\\(-5\\), \\(-\\dfrac{1}{5}\\) and \\(-45\\)",
      },
      selfCheckExample: {
        prompt: "A and B are square matrices of order 3 with \\(|A| = 2\\) and \\(|B| = -3\\). Find \\(|AB|\\).",
        steps: ["\\(|AB| = |A||B|\\)."],
        answer: "\\(-6\\)",
      },
      practiceSet: [
        { prompt: "A is a square matrix of order 3 with \\(|A| = 5\\). Find \\(|A^{-1}|\\).", answer: "\\(\\dfrac{1}{5}\\)" },
        { prompt: "A is a square matrix of order 2 with \\(|A| = 6\\). Find \\(|\\operatorname{adj}A|\\) and \\(|2A|\\).", answer: "\\(|\\operatorname{adj}A| = 6\\) and \\(|2A| = 4 \\times 6 = 24\\)" },
      ],
      pyqExampleId: "6f08c6ed-4ff1-441c-8155-40640424f5d6",
      traps: [
        {
          title: "Power n instead of n − 1",
          body: "\\(|\\operatorname{adj}A| = |A|^{n - 1}\\). For order 3 that is \\(|A|^2\\); the option \\(|A|^3\\) is there for the student who uses the order itself as the power.",
        },
        {
          title: "k outside once",
          body: "For order 3, \\(|2A| = 8|A|\\), not \\(2|A|\\). The power of \\(k\\) is the order of the matrix.",
        },
      ],
    },
  ],
};
