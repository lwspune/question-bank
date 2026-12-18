import type { SubtopicNote } from "@/app/notes/_types";

export const UP_MA_DT_SOLVING_NOTE: SubtopicNote = {
  subtopicName: "Solving System of Linear Equations",
  title: "Solving Linear Equations by the Matrix Method",
  oneLineDefinition:
    "Three equations in x, y, z are written AX = B; when |A| ≠ 0 the unique solution is X = A⁻¹B, with A⁻¹ found by the adjoint.",
  whyItMatters:
    "25 questions, every one a full matrix-method solution: 5 in 2023, 7 in 2024, 7 in 2025 and 6 in 2026. One system, 3x − 2y + 3z = 8, 2x + y − z = 1, 4x − 3y + 2z = 4, was set 7 times, in all four years. The system starting 2x − 3y + 5z = 11 and the one starting 2x + 3y + 3z = 5 came 4 times each. In 2026 one system had 2/x, 3/y and 10/z in place of x, y, z.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upmdt-solve",
      name: "The matrix method X = A⁻¹B",
      intuition:
        "Write the coefficients as a matrix A, the unknowns as a column X and the right-hand sides as a column B. Then the three equations are one matrix equation AX = B, and multiplying by A⁻¹ solves all three at once. The whole job is finding A⁻¹ correctly.",
      definition:
        "- Write \\(A = \\) coefficients (in the order x, y, z; put 0 for a missing variable), \\(X = \\begin{bmatrix} x \\\\ y \\\\ z \\end{bmatrix}\\), \\(B = \\) constants. Move every constant to the right first.\n" +
        "- If \\(|A| \\ne 0\\): the system is **consistent** with a **unique** solution \\(X = A^{-1}B\\).\n" +
        "- If \\(|A| = 0\\): find \\((\\text{adj}\\,A)B\\). If it is not O, there is no solution; if it is O, there are none or infinitely many.\n" +
        "- Steps: |A|; cofactors; adj A; \\(A^{-1}\\); then \\(A^{-1}B\\). Check the answer in all three equations.",
      formula: {
        label: "Matrix method",
        latex: "AX = B,\\ |A| \\ne 0 \\;\\Rightarrow\\; X = A^{-1}B = \\frac{1}{|A|}\\,(\\text{adj}\\,A)\\,B",
      },
      authoredExample: {
        prompt: "Solve \\(x + y + z = 3\\), \\(x - y + z = 1\\), \\(2x + y - z = 2\\) by the matrix method.",
        steps: [
          "\\(A = \\begin{bmatrix} 1 & 1 & 1 \\\\ 1 & -1 & 1 \\\\ 2 & 1 & -1 \\end{bmatrix}\\), \\(B = \\begin{bmatrix} 3 \\\\ 1 \\\\ 2 \\end{bmatrix}\\); \\(|A| = 1(1 - 1) - 1(-1 - 2) + 1(1 + 2) = 6\\).",
          "\\(\\text{adj}\\,A = \\begin{bmatrix} 0 & 2 & 2 \\\\ 3 & -3 & 0 \\\\ 3 & 1 & -2 \\end{bmatrix}\\).",
          "\\(X = \\dfrac{1}{6}\\begin{bmatrix} 0 + 2 + 4 \\\\ 9 - 3 + 0 \\\\ 9 + 1 - 4 \\end{bmatrix} = \\begin{bmatrix} 1 \\\\ 1 \\\\ 1 \\end{bmatrix}\\).",
        ],
        answer: "x = 1, y = 1, z = 1",
      },
      selfCheckExample: {
        prompt: "Solve \\(2x + y = 5\\), \\(x - y = 1\\) by the matrix method.",
        steps: [
          "\\(|A| = -2 - 1 = -3\\), \\(\\text{adj}\\,A = \\begin{bmatrix} -1 & -1 \\\\ -1 & 2 \\end{bmatrix}\\).",
          "\\(X = -\\dfrac{1}{3}\\begin{bmatrix} -6 \\\\ -3 \\end{bmatrix}\\).",
        ],
        answer: "x = 2, y = 1",
      },
      practiceSet: [
        { prompt: "Write x + 2z = 4, y − z = 1, x + y = 3 as AX = B.", answer: "A = [[1, 0, 2], [0, 1, −1], [1, 1, 0]], B = [4, 1, 3]" },
        { prompt: "|A| = 0 and (adj A)B ≠ O. How many solutions?", answer: "None: the system is inconsistent" },
      ],
      pyqExampleId: "62ba7d45-20e0-489d-946d-7216c1a7677d",
      traps: [
        {
          title: "Leaving a constant on the left",
          body: "An equation like x − y + z − 4 = 0 or x + z = 2y must be rearranged first: x − y + z = 4, x − 2y + z = 0.",
        },
        {
          title: "Multiplying B by A⁻¹ from the right",
          body: "X = A⁻¹B, a 3 × 3 times a 3 × 1. BA⁻¹ is not even defined.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upmdt-reciprocal",
      name: "Equations in 1/x, 1/y, 1/z",
      intuition:
        "Equations with 2/x, 3/y, 10/z are not linear in x, y, z, but they are linear in 1/x, 1/y, 1/z. Rename those as u, v, w, solve the ordinary system, and turn the answers back over at the end.",
      definition:
        "- Put \\(u = \\dfrac{1}{x}\\), \\(v = \\dfrac{1}{y}\\), \\(w = \\dfrac{1}{z}\\); the system becomes linear in u, v, w.\n" +
        "- Solve \\(AU = B\\) by the matrix method.\n" +
        "- Finally \\(x = \\dfrac{1}{u}\\), \\(y = \\dfrac{1}{v}\\), \\(z = \\dfrac{1}{w}\\).",
      formula: {
        label: "Substitution",
        latex: "u = \\frac{1}{x},\\ v = \\frac{1}{y},\\ w = \\frac{1}{z} \\;\\Rightarrow\\; AU = B,\\quad x = \\frac{1}{u}, \\dots",
      },
      authoredExample: {
        prompt: "Solve \\(\\dfrac{1}{x} + \\dfrac{1}{y} = 5\\), \\(\\dfrac{1}{x} - \\dfrac{1}{y} = 1\\).",
        steps: [
          "\\(u + v = 5\\), \\(u - v = 1\\): \\(u = 3\\), \\(v = 2\\).",
          "\\(x = \\dfrac{1}{3}\\), \\(y = \\dfrac{1}{2}\\).",
        ],
        answer: "x = 1/3, y = 1/2",
      },
      selfCheckExample: {
        prompt: "If the matrix method gives \\(u = \\dfrac{1}{4}\\), what is x?",
        steps: ["\\(x = \\dfrac{1}{u}\\)."],
        answer: "x = 4",
      },
      practiceSet: [
        { prompt: "What is the coefficient matrix for 2/x + 3/y = 1, 4/x − 1/y = 2?", answer: "[[2, 3], [4, −1]]" },
      ],
      pyqExampleId: "6502b531-a6d0-4447-92a6-d711feeae339",
      traps: [
        {
          title: "Reporting u, v, w as the answer",
          body: "The question asks for x, y, z. Turn each of u, v, w over before writing the final line.",
        },
      ],
    },
  ],
};
