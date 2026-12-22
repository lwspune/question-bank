import type { SubtopicNote } from "@/app/notes/_types";

export const KA_MA_MT_SYMMETRIC_NOTE: SubtopicNote = {
  subtopicName: "Symmetric and Skew-Symmetric Matrices",
  title: "Symmetric and Skew-Symmetric Matrices",
  oneLineDefinition:
    "A square matrix A is symmetric when A′ = A and skew symmetric when A′ = −A, and every square matrix is the sum of the symmetric matrix ½(A + A′) and the skew symmetric matrix ½(A − A′).",
  whyItMatters:
    "4 questions, one on every paper and all the same 3-mark question (Q34 in 2024, Q32 in 2025 and both 2026 papers): express a 2 × 2 matrix as the sum of a symmetric and a skew symmetric matrix. The 2025 paper and the March 2026 paper even printed the same matrix. It is the most reliable 3 marks in the chapter.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kammt-sym-test",
      name: "Symmetric and skew symmetric: the two tests",
      intuition:
        "Fold a square matrix along its leading diagonal. In a symmetric matrix every element lands on an equal element. In a skew symmetric matrix every element lands on its negative, and an element on the diagonal, which lands on itself, can only be 0.",
      definition:
        "- A square matrix A is **symmetric** if \\(A' = A\\), that is \\(a_{ji} = a_{ij}\\) for every i and j.\n" +
        "- A square matrix A is **skew symmetric** if \\(A' = -A\\), that is \\(a_{ji} = -a_{ij}\\) for every i and j.\n" +
        "- Putting \\(j = i\\) in the skew symmetric condition gives \\(a_{ii} = -a_{ii}\\), so \\(2a_{ii} = 0\\): every diagonal element of a skew symmetric matrix is 0.\n" +
        "- To show that a given matrix is skew symmetric, write \\(A'\\) in full, take \\(-1\\) out of it, and conclude \\(A' = -A\\).",
      formula: {
        label: "The two tests",
        latex: "\\text{symmetric: } A' = A, \\qquad \\text{skew symmetric: } A' = -A",
      },
      authoredExample: {
        prompt: "Show that \\(A = \\begin{bmatrix} 0 & -5 & 2 \\\\ 5 & 0 & -7 \\\\ -2 & 7 & 0 \\end{bmatrix}\\) is skew symmetric.",
        steps: [
          "\\(A' = \\begin{bmatrix} 0 & 5 & -2 \\\\ -5 & 0 & 7 \\\\ 2 & -7 & 0 \\end{bmatrix}\\).",
          "Take \\(-1\\) out: \\(A' = -\\begin{bmatrix} 0 & -5 & 2 \\\\ 5 & 0 & -7 \\\\ -2 & 7 & 0 \\end{bmatrix} = -A\\).",
          "Since \\(A' = -A\\), A is skew symmetric.",
        ],
        answer: "\\(A' = -A\\), so A is skew symmetric",
      },
      selfCheckExample: {
        prompt: "Is \\(\\begin{bmatrix} 3 & -8 \\\\ -8 & 0 \\end{bmatrix}\\) symmetric, skew symmetric or neither?",
        steps: ["Both elements off the diagonal are \\(-8\\), so the transpose is the same matrix."],
        answer: "Symmetric",
      },
      practiceSet: [
        { prompt: "For what value of k is \\(\\begin{bmatrix} 1 & k \\\\ 6 & 4 \\end{bmatrix}\\) symmetric?", answer: "\\(k = 6\\)" },
        { prompt: "Which square matrix is both symmetric and skew symmetric?", answer: "The zero matrix O, since \\(A = A' = -A\\) gives \\(A = O\\)" },
      ],
      traps: [
        {
          title: "Swapping the two names",
          body: "\\(A' = A\\) is symmetric and \\(A' = -A\\) is skew symmetric. Reversing them in the first line of an answer makes every later line wrong.",
        },
        {
          title: "A diagonal element that is not 0",
          body: "A matrix with a nonzero element on its diagonal can never be skew symmetric, however well its other elements pair up.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kammt-halves",
      name: "Writing a square matrix as symmetric plus skew symmetric",
      intuition:
        "Adding A to its mirror image A′ makes each pair of mirror elements equal, so the sum is symmetric. Subtracting makes each pair opposite, so the difference is skew symmetric. The two together give 2A, so take half of each to get A back.",
      definition:
        "- **Theorem 1.** For any square matrix A, \\(A + A'\\) is symmetric and \\(A - A'\\) is skew symmetric.\n" +
        "- Why: \\((A + A')' = A' + (A')' = A' + A\\), and \\((A - A')' = A' - A = -(A - A')\\).\n" +
        "- **Theorem 2.** Every square matrix is the sum of a symmetric and a skew symmetric matrix: \\(A = P + Q\\) with \\(P = \\tfrac{1}{2}(A + A')\\) and \\(Q = \\tfrac{1}{2}(A - A')\\).\n" +
        "- The full 3-mark answer: write \\(A'\\); find P and say \\(P' = P\\); find Q and say \\(Q' = -Q\\); end with \\(A = P + Q\\) written out.\n" +
        "- Quick check: P has the same diagonal as A, and Q has 0 on its diagonal.",
      formula: {
        label: "Symmetric part plus skew symmetric part",
        latex: "A = \\tfrac{1}{2}(A + A') + \\tfrac{1}{2}(A - A')",
      },
      authoredExample: {
        prompt: "Express \\(A = \\begin{bmatrix} 2 & 7 \\\\ -3 & 4 \\end{bmatrix}\\) as the sum of a symmetric and a skew symmetric matrix.",
        steps: [
          "\\(A' = \\begin{bmatrix} 2 & -3 \\\\ 7 & 4 \\end{bmatrix}\\).",
          "\\(P = \\tfrac{1}{2}(A + A') = \\tfrac{1}{2}\\begin{bmatrix} 4 & 4 \\\\ 4 & 8 \\end{bmatrix} = \\begin{bmatrix} 2 & 2 \\\\ 2 & 4 \\end{bmatrix}\\). Its transpose is itself, so P is symmetric.",
          "\\(Q = \\tfrac{1}{2}(A - A') = \\tfrac{1}{2}\\begin{bmatrix} 0 & 10 \\\\ -10 & 0 \\end{bmatrix} = \\begin{bmatrix} 0 & 5 \\\\ -5 & 0 \\end{bmatrix}\\). Its transpose is \\(-Q\\), so Q is skew symmetric.",
          "\\(P + Q = \\begin{bmatrix} 2 & 7 \\\\ -3 & 4 \\end{bmatrix} = A\\).",
        ],
        answer: "\\(A = \\begin{bmatrix} 2 & 2 \\\\ 2 & 4 \\end{bmatrix} + \\begin{bmatrix} 0 & 5 \\\\ -5 & 0 \\end{bmatrix}\\)",
      },
      selfCheckExample: {
        prompt: "Find the symmetric part \\(\\tfrac{1}{2}(A + A')\\) of \\(A = \\begin{bmatrix} 5 & 0 \\\\ 8 & -2 \\end{bmatrix}\\).",
        steps: ["\\(A + A' = \\begin{bmatrix} 10 & 8 \\\\ 8 & -4 \\end{bmatrix}\\), and half of it is the answer."],
        answer: "\\(\\begin{bmatrix} 5 & 4 \\\\ 4 & -2 \\end{bmatrix}\\)",
      },
      practiceSet: [
        { prompt: "Find the skew symmetric part \\(\\tfrac{1}{2}(A - A')\\) of \\(A = \\begin{bmatrix} 6 & 1 \\\\ 9 & 3 \\end{bmatrix}\\).", answer: "\\(\\begin{bmatrix} 0 & -4 \\\\ 4 & 0 \\end{bmatrix}\\)" },
        { prompt: "A is already symmetric. What are its symmetric part and its skew symmetric part?", answer: "The symmetric part is A itself and the skew symmetric part is the zero matrix O" },
        { prompt: "True or false: \\(A - A'\\) is skew symmetric for every square matrix A.", answer: "True, by Theorem 1" },
      ],
      pyqExampleId: "a930dda2-324b-4149-948b-18a6c5f120e3",
      traps: [
        {
          title: "Forgetting the halves",
          body: "\\((A + A') + (A - A') = 2A\\), not A. Without the \\(\\tfrac{1}{2}\\) on each part the final line does not give back the matrix you started with.",
        },
        {
          title: "Not saying why each part qualifies",
          body: "The marks are for showing that P is symmetric and Q is skew symmetric. Write \\(P' = P\\) and \\(Q' = -Q\\) in words or symbols; a bare pair of matrices loses a step.",
        },
        {
          title: "Fractions in the parts",
          body: "When the two elements off the diagonal add to an odd number, P and Q carry halves, such as \\(\\tfrac{9}{2}\\) and \\(\\tfrac{1}{2}\\). Keep them as fractions; rounding breaks \\(P + Q = A\\).",
        },
      ],
    },
  ],
};
