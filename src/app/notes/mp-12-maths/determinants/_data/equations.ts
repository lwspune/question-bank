import type { SubtopicNote } from "@/app/notes/_types";

export const MP_MA_DT_EQUATIONS_NOTE: SubtopicNote = {
  subtopicName: "Solving System of Linear Equations",
  title: "Solving System of Linear Equations",
  oneLineDefinition:
    "A system of linear equations is written as AX = B; when |A| is not zero it has the unique solution X = A⁻¹B, which is the matrix method.",
  whyItMatters:
    "3 questions: one from 2024 and two from 2026. In both years the OR of the long written question solved two equations in two unknowns by the matrix method (5x + 2y = 4, 7x + 3y = 5 in 2024; 2x + 5y = 1, 3x + 2y = 7 in 2026). A 2026 blank asked for the unique solution of AX = B: X = A⁻¹B.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpmdt-solve",
      name: "The matrix method",
      intuition:
        "Put the coefficients in A, the unknowns in X and the right-hand sides in B. Multiplying AX = B on the left by A⁻¹ leaves X on its own, so solving the equations becomes finding one inverse and doing one product.",
      definition:
        "- Write the system as \\(AX = B\\), with \\(A\\) the coefficient matrix, \\(X\\) the column of unknowns and \\(B\\) the column of constants.\n" +
        "- Find \\(|A|\\). If \\(|A| \\neq 0\\), write that the system has a unique solution.\n" +
        "- Find \\(\\operatorname{adj}A\\) and \\(A^{-1} = \\dfrac{1}{|A|}\\operatorname{adj}A\\).\n" +
        "- \\(X = A^{-1}B\\): multiply, then read off \\(x\\), \\(y\\) (and \\(z\\)) in order.\n" +
        "- Put the answer back into one equation as a check.",
      formula: {
        label: "Matrix method",
        latex: "AX = B, \\quad |A| \\neq 0 \\ \\Rightarrow\\ X = A^{-1}B",
      },
      authoredExample: {
        prompt: "Solve by the matrix method: \\(x + y + z = 2\\), \\(2x - y + z = -1\\), \\(x + 2y - z = 6\\).",
        steps: [
          "\\(A = \\begin{bmatrix} 1 & 1 & 1 \\\\ 2 & -1 & 1 \\\\ 1 & 2 & -1 \\end{bmatrix}\\), \\(X = \\begin{bmatrix} x \\\\ y \\\\ z \\end{bmatrix}\\), \\(B = \\begin{bmatrix} 2 \\\\ -1 \\\\ 6 \\end{bmatrix}\\).",
          "\\(|A| = 1(1 - 2) - 1(-2 - 1) + 1(4 + 1) = -1 + 3 + 5 = 7 \\neq 0\\), so the solution is unique.",
          "Cofactors: row 1: \\(-1, 3, 5\\); row 2: \\(3, -2, -1\\); row 3: \\(2, 1, -3\\).",
          "\\(\\operatorname{adj}A = \\begin{bmatrix} -1 & 3 & 2 \\\\ 3 & -2 & 1 \\\\ 5 & -1 & -3 \\end{bmatrix}\\), \\(A^{-1} = \\dfrac{1}{7}\\operatorname{adj}A\\).",
          "\\(X = \\dfrac{1}{7}\\begin{bmatrix} -2 - 3 + 12 \\\\ 6 + 2 + 6 \\\\ 10 + 1 - 18 \\end{bmatrix} = \\dfrac{1}{7}\\begin{bmatrix} 7 \\\\ 14 \\\\ -7 \\end{bmatrix}\\).",
        ],
        answer: "\\(x = 1\\), \\(y = 2\\), \\(z = -1\\)",
      },
      selfCheckExample: {
        prompt: "Write the system \\(3x + y = 5\\), \\(x - 2y = 4\\) in the form \\(AX = B\\).",
        steps: ["Coefficients in \\(A\\), unknowns in \\(X\\), constants in \\(B\\)."],
        answer: "\\(\\begin{bmatrix} 3 & 1 \\\\ 1 & -2 \\end{bmatrix}\\begin{bmatrix} x \\\\ y \\end{bmatrix} = \\begin{bmatrix} 5 \\\\ 4 \\end{bmatrix}\\)",
      },
      practiceSet: [
        { prompt: "For \\(AX = B\\) with \\(A^{-1} = \\begin{bmatrix} 2 & -1 \\\\ -1 & 1 \\end{bmatrix}\\) and \\(B = \\begin{bmatrix} 3 \\\\ 4 \\end{bmatrix}\\), find \\(x\\) and \\(y\\).", answer: "\\(X = \\begin{bmatrix} 6 - 4 \\\\ -3 + 4 \\end{bmatrix}\\), so \\(x = 2\\), \\(y = 1\\)" },
        { prompt: "For \\(AX = B\\) with \\(A^{-1} = \\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & \\frac{1}{2} & 0 \\\\ 0 & 0 & \\frac{1}{3} \\end{bmatrix}\\) and \\(B = \\begin{bmatrix} 2 \\\\ 4 \\\\ 9 \\end{bmatrix}\\), find \\(x\\), \\(y\\) and \\(z\\).", answer: "\\(x = 2\\), \\(y = 2\\), \\(z = 3\\)" },
      ],
      pyqExampleId: "3512e53a-d4e5-46a7-a4f3-84cb828130f1",
      traps: [
        {
          title: "X = BA⁻¹",
          body: "\\(A^{-1}\\) multiplies on the left: \\(X = A^{-1}B\\). \\(B\\) is a single column, so \\(BA^{-1}\\) cannot even be multiplied.",
        },
        {
          title: "Skipping the check on |A|",
          body: "State \\(|A| \\neq 0\\) and that the solution is unique before finding \\(A^{-1}\\). An answer that jumps straight to the inverse leaves out the reason the method works.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpmdt-consistency",
      name: "Unique solution, consistent and inconsistent systems",
      intuition:
        "The determinant of A decides what kind of answer the system has. If it is not zero there is exactly one solution. If it is zero, the product (adj A)B tells you whether there is no solution at all.",
      definition:
        "- **Consistent:** the system has a solution (one or more). **Inconsistent:** it has none.\n" +
        "- If \\(|A| \\neq 0\\): the system is consistent with the **unique** solution \\(X = A^{-1}B\\).\n" +
        "- If \\(|A| = 0\\): find \\((\\operatorname{adj}A)B\\).\n" +
        "- If \\((\\operatorname{adj}A)B \\neq O\\), the system is inconsistent (no solution).\n" +
        "- If \\((\\operatorname{adj}A)B = O\\), the system may have infinitely many solutions or none.",
      formula: {
        label: "Deciding the kind of solution",
        latex: "|A| \\neq 0 \\Rightarrow X = A^{-1}B; \\qquad |A| = 0,\\ (\\operatorname{adj}A)B \\neq O \\Rightarrow \\text{inconsistent}",
      },
      authoredExample: {
        prompt: "Examine the consistency of \\(x + 2y = 2\\), \\(2x + 4y = 3\\).",
        steps: [
          "\\(A = \\begin{bmatrix} 1 & 2 \\\\ 2 & 4 \\end{bmatrix}\\), \\(B = \\begin{bmatrix} 2 \\\\ 3 \\end{bmatrix}\\), \\(|A| = 4 - 4 = 0\\).",
          "\\(\\operatorname{adj}A = \\begin{bmatrix} 4 & -2 \\\\ -2 & 1 \\end{bmatrix}\\).",
          "\\((\\operatorname{adj}A)B = \\begin{bmatrix} 8 - 6 \\\\ -4 + 3 \\end{bmatrix} = \\begin{bmatrix} 2 \\\\ -1 \\end{bmatrix} \\neq O\\).",
        ],
        answer: "The system is inconsistent (no solution)",
      },
      selfCheckExample: {
        prompt: "Is the system \\(x + y = 3\\), \\(2x - y = 0\\) consistent?",
        steps: ["\\(|A| = -1 - 2 = -3 \\neq 0\\)."],
        answer: "Yes, it has a unique solution",
      },
      practiceSet: [
        { prompt: "For \\(3x - y = 4\\), \\(6x - 2y = 8\\), find \\(|A|\\) and \\((\\operatorname{adj}A)B\\).", answer: "\\(|A| = 0\\) and \\((\\operatorname{adj}A)B = O\\); the second equation is twice the first, so there are infinitely many solutions" },
      ],
      pyqExampleId: "166f25d9-6b68-4b3f-a6ca-e7537756cf8c",
      traps: [
        {
          title: "Stopping at |A| = 0",
          body: "A zero determinant does not by itself say \"no solution\". Find \\((\\operatorname{adj}A)B\\): only when it is not the zero matrix is the system inconsistent.",
        },
        {
          title: "Unique needs |A| not zero",
          body: "\\(X = A^{-1}B\\) is the unique solution only when \\(|A| \\neq 0\\). With \\(|A| = 0\\) there is no \\(A^{-1}\\) to write.",
        },
      ],
    },
  ],
};
