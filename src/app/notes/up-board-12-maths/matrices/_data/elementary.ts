import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_MT_ELEMENTARY_NOTE: SubtopicNote = {
  subtopicName: "Elementary Operations and Inverse of a Matrix",
  title: "Inverse by Elementary Operations",
  oneLineDefinition:
    "Writing A = IA and applying the same row operations to A and to I until A becomes I turns the right-hand I into A⁻¹.",
  whyItMatters:
    "1 question, in 2023: the inverse of a 3 × 3 matrix by elementary transformations, for 6 marks. Later papers find the inverse with the adjoint instead (see Determinants), but row operations still give a quick check on that answer.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmmt-elementary",
      name: "Row operations on A = IA",
      intuition:
        "Each row operation is a multiplication on the left by a simple matrix. Do enough of them to turn A into I and their product is exactly A⁻¹. Writing I beside A and doing the same steps to it records that product for you.",
      definition:
        "- **Elementary row operations:** swap two rows \\(R_i \\leftrightarrow R_j\\); multiply a row by a non-zero number \\(R_i \\to kR_i\\); add a multiple of another row \\(R_i \\to R_i + kR_j\\).\n" +
        "- Write \\(A = IA\\). Apply each row operation to A on the left and to I on the right (never to the A at the end).\n" +
        "- Work column by column: make the pivot 1, then make the rest of its column 0.\n" +
        "- When the left side is I, the equation reads \\(I = BA\\), so \\(B = A^{-1}\\).\n" +
        "- If a row of zeros appears on the left, A has no inverse.",
      formula: {
        label: "Method",
        latex: "A = IA \;\\xrightarrow{\\text{row operations}}\; I = BA \;\\Rightarrow\; A^{-1} = B",
      },
      authoredExample: {
        prompt: "Find the inverse of \\(A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 7 \\end{bmatrix}\\) by row operations.",
        steps: [
          "\\(R_2 \\to R_2 - 3R_1\\): \\(\\begin{bmatrix} 1 & 2 \\\\ 0 & 1 \\end{bmatrix} = \\begin{bmatrix} 1 & 0 \\\\ -3 & 1 \\end{bmatrix}A\\).",
          "\\(R_1 \\to R_1 - 2R_2\\): \\(\\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix} = \\begin{bmatrix} 7 & -2 \\\\ -3 & 1 \\end{bmatrix}A\\).",
        ],
        answer: "A⁻¹ = [[7, −2], [−3, 1]]",
      },
      selfCheckExample: {
        prompt: "Check the answer above by multiplying.",
        steps: ["\\(\\begin{bmatrix} 7 & -2 \\\\ -3 & 1 \\end{bmatrix}\\begin{bmatrix} 1 & 2 \\\\ 3 & 7 \\end{bmatrix} = \\begin{bmatrix} 1 & 0 \\\\ 0 & 1 \\end{bmatrix}\\)."],
        answer: "The product is I",
      },
      practiceSet: [
        { prompt: "Which operations may be used: rows only, or rows and columns mixed?", answer: "Rows only (or columns only, with A = AI); never mix them" },
      ],
      pyqExampleId: "40511388-6cd3-4ef9-ba8b-554775975646",
      traps: [
        {
          title: "Changing the A on the right",
          body: "In A = IA the row operations change the left A and the I. The A on the right is never touched.",
        },
      ],
    },
  ],
};
