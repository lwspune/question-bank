import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_DT_EQUATIONS_NOTE: SubtopicNote = {
  subtopicName: "Solving System of Linear Equations",
  title: "Solving System of Linear Equations",
  oneLineDefinition:
    "Linear equations in matrix form read AX = B; a non-zero |A| guarantees exactly one answer, found as X = A⁻¹B (the matrix method).",
  whyItMatters:
    "4 questions, one in every paper: the 5-mark Part D question that solves three equations in three unknowns by the matrix method (2024, 2025 and both 2026 exams). Each system had a non-zero determinant and a whole-number answer, so the marks go to a clean layout: AX = B, |A|, the cofactors, adj A, A⁻¹ and the final product.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kamdt-matrix",
      name: "The matrix method for three equations",
      intuition:
        "Three equations become one matrix equation: the numbers in front of x, y, z fill A, the unknowns stand in a column X, and the numbers after the equals sign stand in a column B. Pre-multiply both sides by the inverse of A and X is left by itself. The whole job is then one inverse and one multiplication.",
      definition:
        "- Set up \\(AX = B\\) with \\(A\\) holding the coefficients, \\(X\\) the unknowns as a column and \\(B\\) the constants as a column.\n" +
        "- Work out \\(|A|\\). A non-zero value means \\(A^{-1}\\) exists and exactly one solution exists; say so in the answer.\n" +
        "- All nine cofactors, then their transpose \\(\\operatorname{adj}A\\), then \\(A^{-1} = \\dfrac{1}{|A|}\\operatorname{adj}A\\).\n" +
        "- \\(X = A^{-1}B\\): each row of \\(\\operatorname{adj}A\\) times the column \\(B\\), over \\(|A|\\); the three results are \\(x\\), \\(y\\), \\(z\\) in that order.\n" +
        "- Substitute in one of the given equations to test the answer.",
      formula: {
        label: "Matrix method",
        latex: "X = A^{-1}B = \\frac{1}{|A|}(\\operatorname{adj}A)\\,B \\qquad (|A| \\neq 0)",
      },
      authoredExample: {
        prompt: "Solve by the matrix method: \\(2x + y + z = 7\\), \\(x - y + 2z = 11\\), \\(3x + 2y - z = 0\\).",
        steps: [
          "\\(A = \\begin{bmatrix} 2 & 1 & 1 \\\\ 1 & -1 & 2 \\\\ 3 & 2 & -1 \\end{bmatrix}\\), \\(X = \\begin{bmatrix} x \\\\ y \\\\ z \\end{bmatrix}\\), \\(B = \\begin{bmatrix} 7 \\\\ 11 \\\\ 0 \\end{bmatrix}\\).",
          "\\(|A| = 2(1 - 4) - 1(-1 - 6) + 1(2 + 3) = -6 + 7 + 5 = 6 \\neq 0\\): one solution only.",
          "Cofactors by rows: \\(-3, 7, 5\\); \\(3, -5, -1\\); \\(3, -3, -3\\).",
          "\\(\\operatorname{adj}A = \\begin{bmatrix} -3 & 3 & 3 \\\\ 7 & -5 & -3 \\\\ 5 & -1 & -3 \\end{bmatrix}\\), \\(A^{-1} = \\dfrac{1}{6}\\operatorname{adj}A\\).",
          "\\(X = \\dfrac{1}{6}\\begin{bmatrix} -21 + 33 + 0 \\\\ 49 - 55 + 0 \\\\ 35 - 11 + 0 \\end{bmatrix} = \\dfrac{1}{6}\\begin{bmatrix} 12 \\\\ -6 \\\\ 24 \\end{bmatrix}\\).",
          "Test in the first equation: \\(4 - 1 + 4 = 7\\).",
        ],
        answer: "\\(x = 2\\), \\(y = -1\\), \\(z = 4\\)",
      },
      selfCheckExample: {
        prompt: "Solve by the matrix method: \\(2x + y = 7\\), \\(3x - y = 8\\).",
        steps: [
          "\\(|A| = -2 - 3 = -5\\), \\(\\operatorname{adj}A = \\begin{bmatrix} -1 & -1 \\\\ -3 & 2 \\end{bmatrix}\\).",
          "\\(X = -\\dfrac{1}{5}\\begin{bmatrix} -7 - 8 \\\\ -21 + 16 \\end{bmatrix}\\).",
        ],
        answer: "\\(x = 3\\), \\(y = 1\\)",
      },
      practiceSet: [
        { prompt: "For \\(AX = B\\) with \\(A^{-1} = \\dfrac{1}{2}\\begin{bmatrix} 1 & 1 & 0 \\\\ 0 & 1 & 1 \\\\ 1 & 0 & 1 \\end{bmatrix}\\) and \\(B = \\begin{bmatrix} 4 \\\\ 6 \\\\ 8 \\end{bmatrix}\\), find \\(x\\), \\(y\\) and \\(z\\).", answer: "\\(X = \\frac{1}{2}\\begin{bmatrix} 10 \\\\ 14 \\\\ 12 \\end{bmatrix}\\), so \\(x = 5\\), \\(y = 7\\), \\(z = 6\\)" },
      ],
      pyqExampleId: "ee72fd74-da37-4987-9fa5-bc3616412312",
      traps: [
        {
          title: "Writing X = BA⁻¹",
          body: "The inverse goes in front: \\(X = A^{-1}B\\). With \\(B\\) a column of three numbers, the product the other way round is not even defined.",
        },
        {
          title: "Forgetting the transpose in a 3 by 3",
          body: "Row 1's cofactors belong in column 1 of \\(\\operatorname{adj}A\\). Use the cofactor matrix untransposed and the values fail the test, taking the method marks with them.",
        },
        {
          title: "Losing a negative determinant",
          body: "If \\(|A| = -6\\), the inverse is \\(-\\dfrac{1}{6}\\operatorname{adj}A\\). Drop that minus and all three values come out with the wrong sign, so keep \\(-\\dfrac{1}{6}\\) in front until the end.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kamdt-consistent",
      name: "Consistent and inconsistent systems",
      intuition:
        "Before solving, |A| tells you what to expect. Non-zero: one answer and only one. Zero: no inverse, so look at the column (adj A)B, which can rule out every answer.",
      definition:
        "- A system that has at least one solution is called **consistent**; a system with no solution at all is **inconsistent**.\n" +
        "- \\(|A| \\neq 0\\): consistent, and \\(X = A^{-1}B\\) is its only solution.\n" +
        "- \\(|A| = 0\\): work out \\((\\operatorname{adj}A)B\\). A non-zero column here means the equations contradict each other, so no solution.\n" +
        "- \\(|A| = 0\\) together with \\((\\operatorname{adj}A)B = O\\): this test cannot decide; there may be endless solutions, or none.",
      formula: {
        label: "Deciding the kind of solution",
        latex: "|A| = 0 \\ \\text{and}\\ (\\operatorname{adj}A)B \\neq O \\ \\Rightarrow\\ \\text{no solution}",
      },
      authoredExample: {
        prompt: "Examine the consistency of \\(x + 3y = 4\\), \\(2x + 6y = 9\\).",
        steps: [
          "\\(A = \\begin{bmatrix} 1 & 3 \\\\ 2 & 6 \\end{bmatrix}\\), \\(B = \\begin{bmatrix} 4 \\\\ 9 \\end{bmatrix}\\), \\(|A| = 6 - 6 = 0\\).",
          "\\(\\operatorname{adj}A = \\begin{bmatrix} 6 & -3 \\\\ -2 & 1 \\end{bmatrix}\\).",
          "\\((\\operatorname{adj}A)B = \\begin{bmatrix} 24 - 27 \\\\ -8 + 9 \\end{bmatrix} = \\begin{bmatrix} -3 \\\\ 1 \\end{bmatrix}\\), not the zero column.",
        ],
        answer: "Inconsistent: the two equations have no common solution",
      },
      selfCheckExample: {
        prompt: "Is the system \\(x - y = 1\\), \\(x + y = 5\\) consistent?",
        steps: ["\\(|A| = 1 + 1 = 2\\), which is not 0."],
        answer: "Yes, and it has exactly one solution",
      },
      practiceSet: [
        { prompt: "For \\(4x - y = 2\\), \\(8x - 2y = 4\\), find \\(|A|\\) and \\((\\operatorname{adj}A)B\\).", answer: "Both are zero: \\(|A| = 0\\) and \\((\\operatorname{adj}A)B = O\\). The second line is just the first doubled, so every point of one line solves both" },
      ],
      traps: [
        {
          title: "Stopping at |A| = 0",
          body: "A zero determinant alone does not settle it. The verdict \"no solution\" needs \\((\\operatorname{adj}A)B\\) to come out non-zero as well.",
        },
        {
          title: "No inverse when |A| = 0",
          body: "\\(X = A^{-1}B\\) needs \\(|A| \\neq 0\\). Writing \\(\\dfrac{1}{0}\\operatorname{adj}A\\) is meaningless, so state the value of \\(|A|\\) before you decide the method.",
        },
      ],
    },
  ],
};
