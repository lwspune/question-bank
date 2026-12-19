import type { SubtopicNote } from "@/app/notes/_types";

export const BH_MA_MT_TRANSPOSE_NOTE: SubtopicNote = {
  subtopicName: "Transpose of a Matrix",
  title: "Transpose of a Matrix",
  oneLineDefinition:
    "The transpose A′ turns the rows of A into columns, and adding a matrix to its transpose always gives a symmetric matrix.",
  whyItMatters:
    "5 MCQs: 1 in 2024, 1 in 2025 and 3 in 2026. Three ask for a transpose, two of them of a row matrix, which becomes a column with the entries in the same order. Two use A + A′: one asks for it directly, the other solves A + A′ = I for a rotation matrix, giving α = π/3.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhmmt-transpose",
      name: "The transpose and its rules",
      intuition:
        "Read row 1 of A and write it down as column 1 of A′, then row 2 as column 2, and so on. The order flips from m × n to n × m.",
      definition:
        "- If \\(A = [a_{ij}]\\) is \\(m \\times n\\), then \\(A' = [a_{ji}]\\) is \\(n \\times m\\).\n" +
        "- A row matrix becomes a column matrix with the entries in the **same order**, top to bottom.\n" +
        "- \\((A')' = A\\), \\((A + B)' = A' + B'\\), \\((kA)' = kA'\\).\n" +
        "- \\((AB)' = B'A'\\), the order reversed.",
      formula: {
        label: "Rules of the transpose",
        latex: "(A')' = A, \\quad (A + B)' = A' + B', \\quad (AB)' = B'A'",
      },
      authoredExample: {
        prompt: "Find the transpose of \\(\\begin{bmatrix} 1 & -2 \\\\ 0 & 5 \\\\ 3 & 4 \\end{bmatrix}\\).",
        steps: [
          "Column 1 of A, \\((1, 0, 3)\\), becomes row 1 of A′.",
          "Column 2, \\((-2, 5, 4)\\), becomes row 2. The order changes from \\(3 \\times 2\\) to \\(2 \\times 3\\).",
        ],
        answer: "\\(\\begin{bmatrix} 1 & 0 & 3 \\\\ -2 & 5 & 4 \\end{bmatrix}\\)",
      },
      selfCheckExample: {
        prompt: "Find the transpose of \\(\\begin{bmatrix} 7 \\\\ 8 \\end{bmatrix}\\).",
        steps: ["A column becomes a row."],
        answer: "\\(\\begin{bmatrix} 7 & 8 \\end{bmatrix}\\)",
      },
      practiceSet: [
        { prompt: "For \\(A = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}\\), \\(B = \\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix}\\), find \\((AB)'\\).", answer: "\\(\\begin{bmatrix} 2 & 4 \\\\ 1 & 3 \\end{bmatrix}\\)" },
        { prompt: "Write \\(((A')')'\\) more simply.", answer: "\\(A'\\)" },
      ],
      pyqExampleId: "103cbd23-cac4-43e8-88e7-320616189303",
      traps: [
        {
          title: "Reversing the entries",
          body: "The transpose of \\([4 \\;\\; 2 \\;\\; 3]\\) is the column 4, 2, 3 from top to bottom. The option 3, 2, 4 has reversed the order.",
        },
        {
          title: "Changing signs",
          body: "Transposing moves entries; it never changes them. In the transpose of \\(\\begin{bmatrix} 2 & \\sqrt{2} & 0 \\\\ 3 & -2 & \\frac{2}{5} \\end{bmatrix}\\) the 3 stays 3 and the \\(-2\\) stays \\(-2\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhmmt-symmetric",
      name: "A + A′, symmetric and skew symmetric",
      intuition:
        "Adding A to its own mirror image makes each pair of opposite entries equal, so A + A′ is symmetric. Subtracting makes them opposite, so A − A′ is skew symmetric.",
      definition:
        "- A is **symmetric** if \\(A' = A\\), and **skew symmetric** if \\(A' = -A\\) (its diagonal is then all 0).\n" +
        "- \\(A + A'\\) is always symmetric; \\(A - A'\\) is always skew symmetric.\n" +
        "- Every square matrix is \\(A = \\dfrac{1}{2}(A + A') + \\dfrac{1}{2}(A - A')\\), a symmetric part plus a skew part.\n" +
        "- For A + A′, the diagonal doubles and each off-diagonal pair becomes \\(a_{ij} + a_{ji}\\) in both places.",
      formula: {
        label: "Symmetric plus skew",
        latex: "A = \\tfrac{1}{2}(A + A') + \\tfrac{1}{2}(A - A')",
      },
      authoredExample: {
        prompt: "For \\(A = \\begin{bmatrix} 1 & 5 \\\\ -1 & 2 \\end{bmatrix}\\), find \\(A + A'\\) and \\(A - A'\\).",
        steps: [
          "\\(A' = \\begin{bmatrix} 1 & -1 \\\\ 5 & 2 \\end{bmatrix}\\).",
          "Add: diagonal 2, 4; off-diagonal \\(5 + (-1) = 4\\) in both places. Subtract: diagonal 0; off-diagonal 6 and \\(-6\\).",
        ],
        answer: "\\(A + A' = \\begin{bmatrix} 2 & 4 \\\\ 4 & 4 \\end{bmatrix}\\) (symmetric), \\(A - A' = \\begin{bmatrix} 0 & 6 \\\\ -6 & 0 \\end{bmatrix}\\) (skew)",
      },
      selfCheckExample: {
        prompt: "Is \\(\\begin{bmatrix} 0 & 7 \\\\ -7 & 0 \\end{bmatrix}\\) symmetric or skew symmetric?",
        steps: ["Its transpose is its negative."],
        answer: "Skew symmetric",
      },
      practiceSet: [
        { prompt: "Find x if \\(\\begin{bmatrix} 1 & x \\\\ 4 & 2 \\end{bmatrix}\\) is symmetric.", answer: "4" },
        { prompt: "Write \\(\\begin{bmatrix} 2 & 7 \\\\ 1 & 3 \\end{bmatrix}\\) as a symmetric plus a skew symmetric matrix.", answer: "\\(\\begin{bmatrix} 2 & 4 \\\\ 4 & 3 \\end{bmatrix} + \\begin{bmatrix} 0 & 3 \\\\ -3 & 0 \\end{bmatrix}\\)" },
      ],
      pyqExampleId: "a951eb8a-f375-4a21-91fc-b6c59c4af3ff",
      traps: [
        {
          title: "Adding the matrix to itself",
          body: "\\(A + A'\\) is not \\(2A\\). For \\(\\begin{bmatrix} 3 & -4 \\\\ 1 & -1 \\end{bmatrix}\\) the off-diagonal entries become \\(-4 + 1 = -3\\) in both places: \\(\\begin{bmatrix} 6 & -3 \\\\ -3 & -2 \\end{bmatrix}\\).",
        },
        {
          title: "The sines cancel",
          body: "For the rotation matrix, \\(\\sin\\alpha\\) and \\(-\\sin\\alpha\\) cancel in \\(A + A'\\), leaving \\(2\\cos\\alpha\\) on the diagonal. \\(2\\cos\\alpha = 1\\) gives \\(\\alpha = \\dfrac{\\pi}{3}\\).",
        },
      ],
    },
  ],
};
