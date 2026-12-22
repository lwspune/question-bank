import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_MT_TRANSPOSE_NOTE: SubtopicNote = {
  subtopicName: "Transpose of a Matrix",
  title: "Transpose of a Matrix",
  oneLineDefinition:
    "The transpose A′ (also written Aᵀ) is A with its rows written as columns, so an m × n matrix becomes n × m, and products with the transpose such as AA′ and A′A are worked row into column as usual.",
  whyItMatters:
    "2 questions, both 2-mark short answers in Section B. The 2020 Q12 gave A − 2I for a 3 × 3 matrix and asked for AAᵀ. The 2023 Q5 gave a 2 × 2 matrix of sines and cosines of α and asked to verify A′A = I.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmmt-flip",
      name: "The transpose and the product AA′",
      intuition:
        "Lay row 1 of A down the page as column 1 of A′, row 2 as column 2, and so on. The numbers move but keep their values and signs. In AA′ the columns of A′ are the rows of A, so every element of AA′ is one row of A multiplied into another row of A.",
      definition:
        "- If \\(A = [a_{ij}]\\) is \\(m \\times n\\), then \\(A' = [a_{ji}]\\) is \\(n \\times m\\). NCERT writes \\(A'\\) or \\(A^T\\); both mean the same.\n" +
        "- \\((A')' = A\\), \\((kA)' = kA'\\), \\((A + B)' = A' + B'\\) and \\((AB)' = B'A'\\).\n" +
        "- \\(AA'\\) is always square, of order \\(m \\times m\\). Its element in row i, column j is row i of A times row j of A, so the elements in places \\((i, j)\\) and \\((j, i)\\) are equal.\n" +
        "- If a question gives \\(A - kI\\) or \\(A + kI\\), find A first: only the diagonal elements change, by k.",
      formula: {
        label: "Transpose and its product rule",
        latex: "A = [a_{ij}]_{m \\times n} \\Rightarrow A' = [a_{ji}]_{n \\times m}, \\qquad (AB)' = B'A'",
      },
      authoredExample: {
        prompt: "If \\(A + I = \\begin{bmatrix} 2 & -1 \\\\ 3 & 0 \\end{bmatrix}\\), find A and \\(AA'\\).",
        steps: [
          "Subtract 1 from each diagonal element only: \\(A = \\begin{bmatrix} 1 & -1 \\\\ 3 & -1 \\end{bmatrix}\\).",
          "\\(A' = \\begin{bmatrix} 1 & 3 \\\\ -1 & -1 \\end{bmatrix}\\).",
          "Row 1 with row 1: \\(1 + 1 = 2\\). Row 1 with row 2: \\(3 + 1 = 4\\). Row 2 with row 2: \\(9 + 1 = 10\\).",
        ],
        answer: "\\(A = \\begin{bmatrix} 1 & -1 \\\\ 3 & -1 \\end{bmatrix}\\) and \\(AA' = \\begin{bmatrix} 2 & 4 \\\\ 4 & 10 \\end{bmatrix}\\)",
      },
      selfCheckExample: {
        prompt: "Write the transpose of \\(\\begin{bmatrix} 4 & 0 & -5 \\\\ 2 & 7 & 1 \\end{bmatrix}\\) and its order.",
        steps: ["Row \\((4, 0, -5)\\) becomes column 1 and row \\((2, 7, 1)\\) becomes column 2."],
        answer: "\\(\\begin{bmatrix} 4 & 2 \\\\ 0 & 7 \\\\ -5 & 1 \\end{bmatrix}\\), of order \\(3 \\times 2\\)",
      },
      practiceSet: [
        { prompt: "A is a \\(3 \\times 1\\) matrix. Write the orders of \\(AA'\\) and \\(A'A\\).", answer: "\\(AA'\\) is \\(3 \\times 3\\) and \\(A'A\\) is \\(1 \\times 1\\)" },
        { prompt: "If \\(A' = \\begin{bmatrix} 0 & 6 \\\\ -1 & 2 \\end{bmatrix}\\), write A.", answer: "\\(A = \\begin{bmatrix} 0 & -1 \\\\ 6 & 2 \\end{bmatrix}\\)" },
      ],
      pyqExampleId: "d17bca9b-ba8a-4176-95a9-6b1262c5a7f3",
      traps: [
        {
          title: "Adding kI to every element",
          body: "\\(kI\\) has k on the diagonal and 0 elsewhere. Going from \\(A - 5I\\) to A adds 5 to the diagonal elements only; the other elements stay as printed.",
        },
        {
          title: "The product rule reverses",
          body: "\\((AB)' = B'A'\\), not \\(A'B'\\). For non-square matrices \\(A'B'\\) may not even be defined.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmmt-verify",
      name: "Verifying A′A = I",
      intuition:
        "To verify, you are not allowed to assume the answer. Write A′, multiply A′ by A row into column, simplify each element, and only then compare with I. With sines and cosines the diagonal usually collapses through \\(\\sin^2\\theta + \\cos^2\\theta = 1\\) and the off-diagonal products cancel.",
      definition:
        "- Step 1: write \\(A'\\) by turning rows into columns.\n" +
        "- Step 2: multiply \\(A'\\) by A, in that order. \\(A'A\\) and \\(AA'\\) are different products and need not be equal.\n" +
        "- Step 3: simplify each element; use \\(\\sin^2\\theta + \\cos^2\\theta = 1\\) on the diagonal.\n" +
        "- Step 4: end with the conclusion \\(A'A = I\\), the line that earns the last mark.",
      formula: {
        label: "The identity used on the diagonal",
        latex: "\\sin^2\\theta + \\cos^2\\theta = 1",
      },
      authoredExample: {
        prompt: "If \\(A = \\dfrac{1}{5}\\begin{bmatrix} 3 & 4 \\\\ -4 & 3 \\end{bmatrix}\\), verify that \\(A'A = I\\).",
        steps: [
          "\\(A' = \\dfrac{1}{5}\\begin{bmatrix} 3 & -4 \\\\ 4 & 3 \\end{bmatrix}\\).",
          "\\(A'A = \\dfrac{1}{25}\\begin{bmatrix} 9 + 16 & 12 - 12 \\\\ 12 - 12 & 16 + 9 \\end{bmatrix} = \\dfrac{1}{25}\\begin{bmatrix} 25 & 0 \\\\ 0 & 25 \\end{bmatrix}\\).",
          "\\(= \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix} = I\\). Hence \\(A'A = I\\).",
        ],
        answer: "\\(A'A = I\\), verified",
      },
      selfCheckExample: {
        prompt: "For \\(A = \\begin{bmatrix} 0 & 1 \\\\ -1 & 0 \\end{bmatrix}\\), find \\(A'A\\).",
        steps: [
          "\\(A' = \\begin{bmatrix} 0 & -1 \\\\ 1 & 0 \\end{bmatrix}\\).",
          "Row 1 of \\(A'\\) with the columns of A: \\(0 + 1 = 1\\) and \\(0 + 0 = 0\\); row 2: \\(0 + 0 = 0\\) and \\(1 + 0 = 1\\).",
        ],
        answer: "\\(A'A = I\\)",
      },
      practiceSet: [
        { prompt: "For \\(A = \\begin{bmatrix} 1 & 0 \\\\ 0 & -1 \\end{bmatrix}\\), find \\(A'A\\).", answer: "\\(\\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix} = I\\)" },
        { prompt: "For \\(A = \\begin{bmatrix} 2 & 0 \\\\ 0 & 3 \\end{bmatrix}\\), find \\(A'A\\). Is it I?", answer: "\\(\\begin{bmatrix} 4 & 0 \\\\ 0 & 9 \\end{bmatrix}\\), which is not I" },
      ],
      pyqExampleId: "e6c79ebd-e800-4e7d-ab64-b8f01d83504a",
      traps: [
        {
          title: "Squaring A instead",
          body: "\\(A'A\\) uses the transpose as the first factor. Writing \\(A \\cdot A\\) gives a different matrix, and the off-diagonal terms will not cancel.",
        },
        {
          title: "A verification with no last line",
          body: "After the matrix of 1s and 0s, write \\(= I\\) and \\(\\text{Hence } A'A = I\\). A verification that stops at the product leaves its last mark on the page.",
        },
        {
          title: "Cancelling by sign",
          body: "An off-diagonal element such as \\(\\sin\\theta\\cos\\theta - \\cos\\theta\\sin\\theta\\) is 0 because the two products are equal. Write the 0; leaving the expression does not finish the step.",
        },
      ],
    },
  ],
};
