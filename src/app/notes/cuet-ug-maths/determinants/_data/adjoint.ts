import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_MA_DT_ADJOINT_NOTE: SubtopicNote = {
  subtopicName: "Adjoint, Inverse and Systems of Equations",
  title: "Adjoint, Inverse and Systems of Equations",
  oneLineDefinition:
    "The adjoint and its determinant results, when a matrix has an inverse and how to find it, and what the determinant says about a system AX = B.",
  whyItMatters:
    "This page has 8 questions, at least one every year. Four are on the adjoint: which of its results are true, |adj A| for a given matrix, a match of four determinants built from one matrix, and |2A| from |adj A|. Four are on the inverse: a matrix with no inverse, |(AB)⁻¹|, which inverse rule is false, and when a system of three equations has solutions.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetmdt-adjoint",
      name: "The adjoint and its determinant results",
      intuition:
        "The adjoint is the transpose of the matrix of cofactors. Multiplying a matrix by its adjoint gives |A| along the diagonal and 0 everywhere else, because each diagonal entry is a row times its own cofactors and each off-diagonal entry a row times another row's cofactors. Every determinant result about the adjoint follows from that one fact.",
      definition:
        "- \\(\\text{adj}\\,A\\) = transpose of the cofactor matrix. For a 2 × 2 matrix: swap the diagonal entries and change the sign of the other two.\n" +
        "- \\(A(\\text{adj}\\,A) = (\\text{adj}\\,A)A = |A|\\,I\\): a matrix, not a number.\n" +
        "- Taking determinants of both sides for an n × n matrix: \\(|A(\\text{adj}\\,A)| = |A|^n\\) and \\(|\\text{adj}\\,A| = |A|^{n-1}\\).\n" +
        "- Applying the rule twice: \\(|\\text{adj}(\\text{adj}\\,A)| = |A|^{(n-1)^2}\\).\n" +
        "- \\(|A^{-1}| = \\dfrac{1}{|A|}\\). From \\(|\\text{adj}\\,A|\\) you can get |A| back, but an even power leaves a ± sign.",
      formula: {
        label: "Adjoint results",
        latex:
          "A(\\text{adj}\\,A) = |A|\\,I, \\qquad |\\text{adj}\\,A| = |A|^{n-1}, \\qquad |\\text{adj}(\\text{adj}\\,A)| = |A|^{(n-1)^2}, \\qquad |A^{-1}| = \\frac{1}{|A|}",
        symbols: [{ symbol: "\\(n\\)", meaning: "order of the square matrix" }],
      },
      authoredExample: {
        prompt: "For \\(A = \\begin{bmatrix} 3 & 1 \\\\ 2 & 4 \\end{bmatrix}\\), find adj A and check that \\(A(\\text{adj}\\,A) = |A|\\,I\\).",
        steps: [
          "Swap the diagonal, negate the rest: \\(\\text{adj}\\,A = \\begin{bmatrix} 4 & -1 \\\\ -2 & 3 \\end{bmatrix}\\).",
          "\\(|A| = 12 - 2 = 10\\).",
          "\\(A(\\text{adj}\\,A) = \\begin{bmatrix} 12 - 2 & -3 + 3 \\\\ 8 - 8 & -2 + 12 \\end{bmatrix} = \\begin{bmatrix} 10 & 0 \\\\ 0 & 10 \\end{bmatrix} = 10I\\).",
        ],
        answer: "\\(\\text{adj}\\,A = \\begin{bmatrix} 4 & -1 \\\\ -2 & 3 \\end{bmatrix}\\), and the product is 10I",
      },
      selfCheckExample: {
        prompt: "A is a 4 × 4 matrix with |A| = 2. Find |adj A|.",
        steps: [
          "\\(|\\text{adj}\\,A| = |A|^{n-1}\\) with n = 4.",
        ],
        answer: "\\(2^3 = 8\\)",
      },
      practiceSet: [
        { prompt: "A is 3 × 3 with |A| = −2. Find |adj A|.", answer: "4" },
        { prompt: "Write adj of \\(\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}\\).", answer: "\\(\\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix}\\)" },
        { prompt: "If |A| = 5, find \\(|A^{-1}|\\).", answer: "\\(\\dfrac{1}{5}\\)" },
      ],
      pyqExampleId: "00d4979e-0923-460f-9bda-45ca5644f6b1",
      traps: [
        {
          title: "A adj A is a matrix",
          body: "A(adj A) equals |A| I, not the number |A|. Its determinant is |A| to the power n, because |A| sits in all n diagonal places.",
        },
        {
          title: "An even power hides the sign",
          body: "For a 3 × 3 matrix, |adj A| = |A|², so |adj A| = 25 gives |A| = 5 or −5. Keep both until the question rules one out.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetmdt-inverse",
      name: "The inverse, and solving AX = B",
      intuition:
        "Dividing adj A by |A| undoes A, which is only possible when |A| is not 0. So a square matrix has an inverse exactly when it is non-singular. A system of linear equations written as AX = B is then solved in one step, X = A⁻¹B. When |A| = 0 there is no inverse, and the system has either no solution or infinitely many.",
      definition:
        "- A is **invertible** exactly when \\(|A| \\ne 0\\), and then \\(A^{-1} = \\dfrac{1}{|A|}\\,\\text{adj}\\,A\\).\n" +
        "- \\((AB)^{-1} = B^{-1}A^{-1}\\), \\((A^{-1})' = (A')^{-1}\\), \\(|(AB)^{-1}| = \\dfrac{1}{|A||B|}\\).\n" +
        "- The inverse does **not** spread over a sum: in general \\((A + B)^{-1} \\ne A^{-1} + B^{-1}\\).\n" +
        "- For AX = B with \\(|A| \\ne 0\\): one solution, \\(X = A^{-1}B\\).\n" +
        "- With |A| = 0, work out (adj A)B. If it is not the zero matrix, there is no solution (inconsistent). If it is the zero matrix, NCERT's rule is that the system may have infinitely many solutions or none, so check the equations themselves.",
      formula: {
        label: "Inverse and linear systems",
        latex: "A^{-1} = \\frac{1}{|A|}\\,\\text{adj}\\,A, \\qquad (AB)^{-1} = B^{-1}A^{-1}, \\qquad AX = B \\Rightarrow X = A^{-1}B",
      },
      authoredExample: {
        prompt: "Find the inverse of \\(\\begin{bmatrix} 2 & 5 \\\\ 1 & 3 \\end{bmatrix}\\).",
        steps: [
          "|A| = 6 − 5 = 1, so A is invertible.",
          "\\(\\text{adj}\\,A = \\begin{bmatrix} 3 & -5 \\\\ -1 & 2 \\end{bmatrix}\\), and dividing by 1 leaves it unchanged.",
        ],
        answer: "\\(\\begin{bmatrix} 3 & -5 \\\\ -1 & 2 \\end{bmatrix}\\)",
      },
      selfCheckExample: {
        prompt: "For which k does \\(\\begin{bmatrix} k & 2 & 1 \\\\ 0 & 1 & 3 \\\\ 1 & 0 & 2 \\end{bmatrix}\\) have no inverse?",
        steps: [
          "Along row 1: \\(k(2 - 0) - 2(0 - 3) + 1(0 - 1) = 2k + 5\\).",
          "No inverse means the determinant is 0.",
        ],
        answer: "\\(k = -\\dfrac{5}{2}\\)",
      },
      practiceSet: [
        { prompt: "|A| = 4 and |B| = −2 for 3 × 3 matrices. Find \\(|(AB)^{-1}|\\).", answer: "\\(-\\dfrac{1}{8}\\)" },
        { prompt: "Solve x + y = 3, x − y = 1 by the matrix method.", answer: "x = 2, y = 1" },
        { prompt: "Write \\((ABC)^{-1}\\) in terms of the separate inverses.", answer: "\\(C^{-1}B^{-1}A^{-1}\\)" },
      ],
      pyqExampleId: "219cf53e-546e-4de5-807d-14bd0dd97eb5",
      traps: [
        {
          title: "No inverse of a sum",
          body: "(A + B)⁻¹ is not A⁻¹ + B⁻¹. Try A = B = I: (2I)⁻¹ is I/2, while I + I is 2I.",
        },
        {
          title: "The product inverse reverses",
          body: "(AB)⁻¹ = B⁻¹A⁻¹, like the transpose of a product. Keeping the original order is wrong whenever A and B do not commute.",
        },
        {
          title: "Zero (adj A)B promises nothing",
          body: "When |A| = 0 and (adj A)B is the zero matrix, the system may still have no solution. Only (adj A)B not zero settles the answer: inconsistent.",
        },
      ],
    },
  ],
};
