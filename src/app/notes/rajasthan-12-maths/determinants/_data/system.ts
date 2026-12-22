import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_DT_SYSTEM_NOTE: SubtopicNote = {
  subtopicName: "Solving System of Linear Equations",
  title: "Solving System of Linear Equations",
  oneLineDefinition:
    "Linear equations are written as one matrix equation AX = B; when |A| is not 0 the system has exactly one solution, X = A⁻¹B, found by the matrix method.",
  whyItMatters:
    "1 question, a long answer on the old-syllabus 2020 paper: three equations printed as a matrix product plus a column, with unknowns on both sides, to be brought to the form AX = B and solved by the matrix method (the answer is x = 1, y = 2, z = 3). The same working, an adjoint and one product, is what any matrix-method question asks.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmdt-matrixway",
      name: "The matrix method for two or three unknowns",
      intuition:
        "Collect every unknown on the left and every number on the right. The coefficients make A, the unknowns make X and the numbers make B. Multiplying AX = B on the left by the inverse of A leaves X alone.",
      definition:
        "- First move every term with \\(x\\), \\(y\\) or \\(z\\) to the left and every constant to the right.\n" +
        "- Write \\(AX = B\\): \\(A\\) the coefficient matrix, \\(X\\) the column of unknowns, \\(B\\) the column of constants.\n" +
        "- Find \\(|A|\\). If \\(|A| \\neq 0\\), state that \\(A^{-1}\\) exists and the solution is unique.\n" +
        "- Find the nine cofactors, write \\(\\operatorname{adj}A\\) (the transpose) and \\(A^{-1} = \\dfrac{1}{|A|}\\operatorname{adj}A\\).\n" +
        "- \\(X = A^{-1}B\\). Read off \\(x\\), \\(y\\), \\(z\\) in order, and put them back into one equation as a check.",
      formula: {
        label: "Matrix method",
        latex: "AX = B, \\quad |A| \\neq 0 \\ \\Rightarrow\\ X = A^{-1}B = \\frac{1}{|A|}(\\operatorname{adj}A)B",
      },
      authoredExample: {
        prompt: "Solve by the matrix method: \\(x + 2y - z = -1\\), \\(3x - y + 2z = 9\\), \\(2x + y + z = 4\\).",
        steps: [
          "\\(A = \\begin{bmatrix} 1 & 2 & -1 \\\\ 3 & -1 & 2 \\\\ 2 & 1 & 1 \\end{bmatrix}\\), \\(X = \\begin{bmatrix} x \\\\ y \\\\ z \\end{bmatrix}\\), \\(B = \\begin{bmatrix} -1 \\\\ 9 \\\\ 4 \\end{bmatrix}\\).",
          "\\(|A| = 1(-1 - 2) - 2(3 - 4) - 1(3 + 2) = -3 + 2 - 5 = -6 \\neq 0\\), so the solution is unique.",
          "Cofactors: row 1: \\(-3, 1, 5\\); row 2: \\(-3, 3, 3\\); row 3: \\(3, -5, -7\\).",
          "\\(\\operatorname{adj}A = \\begin{bmatrix} -3 & -3 & 3 \\\\ 1 & 3 & -5 \\\\ 5 & 3 & -7 \\end{bmatrix}\\).",
          "\\(X = -\\dfrac{1}{6}\\begin{bmatrix} 3 - 27 + 12 \\\\ -1 + 27 - 20 \\\\ -5 + 27 - 28 \\end{bmatrix} = -\\dfrac{1}{6}\\begin{bmatrix} -12 \\\\ 6 \\\\ -6 \\end{bmatrix}\\).",
          "Check in the third equation: \\(2(2) + (-1) + 1 = 4\\).",
        ],
        answer: "\\(x = 2\\), \\(y = -1\\), \\(z = 1\\)",
      },
      selfCheckExample: {
        prompt: "Write \\(4x = 3 + y\\) and \\(2y = 5 - x\\) in the form \\(AX = B\\).",
        steps: ["Bring the unknowns to the left: \\(4x - y = 3\\) and \\(x + 2y = 5\\)."],
        answer: "\\(\\begin{bmatrix} 4 & -1 \\\\ 1 & 2 \\end{bmatrix}\\begin{bmatrix} x \\\\ y \\end{bmatrix} = \\begin{bmatrix} 3 \\\\ 5 \\end{bmatrix}\\)",
      },
      practiceSet: [
        { prompt: "Solve \\(2x - y = 7\\), \\(3x + 2y = 0\\) by the matrix method.", answer: "\\(|A| = 7\\), \\(X = \\dfrac{1}{7}\\begin{bmatrix} 2 & 1 \\\\ -3 & 2 \\end{bmatrix}\\begin{bmatrix} 7 \\\\ 0 \\end{bmatrix}\\), so \\(x = 2\\), \\(y = -3\\)" },
        { prompt: "For \\(AX = B\\) with \\(A^{-1} = \\dfrac{1}{3}\\begin{bmatrix} 1 & 1 \\\\ -1 & 2 \\end{bmatrix}\\) and \\(B = \\begin{bmatrix} 6 \\\\ 3 \\end{bmatrix}\\), find \\(x\\) and \\(y\\).", answer: "\\(X = \\dfrac{1}{3}\\begin{bmatrix} 9 \\\\ 0 \\end{bmatrix}\\), so \\(x = 3\\), \\(y = 0\\)" },
      ],
      pyqExampleId: "90e7246d-1292-4b90-b41f-06b338071e83",
      traps: [
        {
          title: "Reading A off before rearranging",
          body: "When unknowns stand on both sides, the printed matrix is not the coefficient matrix. Move every \\(x\\), \\(y\\), \\(z\\) to the left first, then write \\(A\\); otherwise every later step is wrong.",
        },
        {
          title: "X = BA⁻¹",
          body: "The inverse multiplies from the left: \\(X = A^{-1}B\\). \\(B\\) is a single column, so \\(BA^{-1}\\) cannot be formed at all.",
        },
        {
          title: "No line on |A|",
          body: "Write \\(|A| \\neq 0\\) and that the solution is unique before finding the inverse. It is the reason the method works, and it carries a step mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmdt-consistent",
      name: "Consistent and inconsistent systems",
      intuition:
        "Not every system has a solution. The value of |A| says which case you are in, and when it is 0 the product (adj A)B tells you more.",
      definition:
        "- A system is **consistent** if it has a solution (one or more) and **inconsistent** if it has none.\n" +
        "- \\(|A| \\neq 0\\): consistent, with the unique solution \\(X = A^{-1}B\\).\n" +
        "- \\(|A| = 0\\) and \\((\\operatorname{adj}A)B \\neq O\\): inconsistent, no solution.\n" +
        "- \\(|A| = 0\\) and \\((\\operatorname{adj}A)B = O\\): the system may have infinitely many solutions or none.",
      formula: {
        label: "Which case a system is in",
        latex: "|A| \\neq 0 \\Rightarrow \\text{unique solution}; \\qquad |A| = 0,\\ (\\operatorname{adj}A)B \\neq O \\Rightarrow \\text{inconsistent}",
      },
      authoredExample: {
        prompt: "Examine the consistency of \\(2x + 3y = 5\\), \\(4x + 6y = 9\\).",
        steps: [
          "\\(A = \\begin{bmatrix} 2 & 3 \\\\ 4 & 6 \\end{bmatrix}\\), \\(B = \\begin{bmatrix} 5 \\\\ 9 \\end{bmatrix}\\), \\(|A| = 12 - 12 = 0\\).",
          "\\(\\operatorname{adj}A = \\begin{bmatrix} 6 & -3 \\\\ -4 & 2 \\end{bmatrix}\\).",
          "\\((\\operatorname{adj}A)B = \\begin{bmatrix} 30 - 27 \\\\ -20 + 18 \\end{bmatrix} = \\begin{bmatrix} 3 \\\\ -2 \\end{bmatrix} \\neq O\\).",
        ],
        answer: "Inconsistent: the system has no solution",
      },
      selfCheckExample: {
        prompt: "Is the system \\(x - y = 1\\), \\(2x + y = 5\\) consistent?",
        steps: ["\\(|A| = 1 + 2 = 3 \\neq 0\\)."],
        answer: "Yes, with a unique solution (\\(x = 2\\), \\(y = 1\\))",
      },
      practiceSet: [
        { prompt: "For \\(3x - 6y = 9\\), \\(x - 2y = 3\\), find \\(|A|\\) and \\((\\operatorname{adj}A)B\\).", answer: "\\(|A| = 0\\) and \\((\\operatorname{adj}A)B = O\\); the first equation is 3 times the second, so there are infinitely many solutions" },
      ],
      traps: [
        {
          title: "|A| = 0 read as no solution",
          body: "A zero determinant alone does not settle it. Work out \\((\\operatorname{adj}A)B\\); only when it is not the zero matrix is the system inconsistent.",
        },
      ],
    },
  ],
};
