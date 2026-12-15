import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_MA_MT_TRANSPOSE_NOTE: SubtopicNote = {
  subtopicName: "Transpose, Symmetric and Skew-Symmetric Matrices",
  title: "Transpose, Symmetric and Skew-Symmetric Matrices",
  oneLineDefinition:
    "The transpose swaps rows and columns; a symmetric matrix equals its transpose, a skew-symmetric one equals its negative.",
  whyItMatters:
    "This page has 7 questions, at least one every year, 3 of them in 2025. Two are on the transpose: of a column times a row, and a rotation matrix added to its own transpose. Five are on symmetric and skew-symmetric matrices: a matrix equal to its transpose, AB − BA for symmetric A and B, powers of a skew-symmetric matrix, a match of definitions, and a matrix built from a rule.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetmmt-transpose",
      name: "The transpose and its rules",
      intuition:
        "Transposing turns each row into a column: entry (i, j) moves to (j, i), and an m × n matrix becomes n × m. Most rules are what you expect, except the product, where the order flips: to undo 'first B, then A' you transpose A first.",
      definition:
        "- \\(A' = A^T = [a_{ji}]\\); an m × n matrix has an n × m transpose.\n" +
        "- \\((A')' = A\\), \\((A + B)' = A' + B'\\), \\((kA)' = kA'\\).\n" +
        "- \\((AB)' = B'A'\\): the order reverses. For three, \\((ABC)' = C'B'A'\\).\n" +
        "- A column (n × 1) times a row (1 × n) is an n × n matrix; its transpose can be found either directly or as \\(Q'P'\\).\n" +
        "- In an equation such as A + A' = M, the diagonal entries double and each off-diagonal pair adds.",
      formula: {
        label: "Transpose rules",
        latex: "(A')' = A, \\qquad (A + B)' = A' + B', \\qquad (kA)' = kA', \\qquad (AB)' = B'A'",
      },
      authoredExample: {
        prompt:
          "If \\(A = \\begin{bmatrix} 2 & x \\\\ 4 & 1 \\end{bmatrix}\\) and \\(A + A' = \\begin{bmatrix} 4 & 7 \\\\ 7 & 2 \\end{bmatrix}\\), find x.",
        steps: [
          "\\(A' = \\begin{bmatrix} 2 & 4 \\\\ x & 1 \\end{bmatrix}\\), so \\(A + A' = \\begin{bmatrix} 4 & x + 4 \\\\ x + 4 & 2 \\end{bmatrix}\\).",
          "x + 4 = 7.",
        ],
        answer: "x = 3",
      },
      selfCheckExample: {
        prompt: "For \\(P = \\begin{bmatrix} 1 \\\\ 2 \\end{bmatrix}\\) and \\(Q = \\begin{bmatrix} 3 & -1 \\end{bmatrix}\\), find \\((PQ)'\\).",
        steps: [
          "\\(PQ = \\begin{bmatrix} 3 & -1 \\\\ 6 & -2 \\end{bmatrix}\\).",
          "Its rows become columns.",
        ],
        answer: "\\(\\begin{bmatrix} 3 & 6 \\\\ -1 & -2 \\end{bmatrix}\\)",
      },
      practiceSet: [
        { prompt: "What is the order of A' if A is 2 × 5?", answer: "5 × 2" },
        { prompt: "Write \\((ABC)'\\) in terms of the transposes.", answer: "\\(C'B'A'\\)" },
        { prompt: "If A' = 3A for a square matrix A, what is A?", answer: "O: transposing again gives A = 9A" },
      ],
      pyqExampleId: "89ccc80a-781f-4c52-8547-e637e71e4cd5",
      traps: [
        {
          title: "The product's transpose reverses",
          body: "(AB)' is B'A', not A'B'. The unreversed version usually does not even have the right order.",
        },
        {
          title: "Solve the trigonometry fully",
          body: "When a matrix equation ends in an equation like cos θ = c, write the general solution and then pick the option that matches it, including the sign.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetmmt-symmetric",
      name: "Symmetric and skew-symmetric matrices",
      intuition:
        "A symmetric matrix is a mirror image of itself across the main diagonal. A skew-symmetric matrix mirrors with a sign change, which forces every diagonal entry to be 0, since a number equal to its own negative is 0. Every square matrix splits into one symmetric and one skew-symmetric part, the way every function splits into even and odd parts.",
      definition:
        "- **Symmetric:** \\(A' = A\\), so \\(a_{ij} = a_{ji}\\). **Skew-symmetric:** \\(A' = -A\\), so \\(a_{ij} = -a_{ji}\\) and every \\(a_{ii} = 0\\).\n" +
        "- \\(A + A'\\) is symmetric and \\(A - A'\\) is skew-symmetric, so \\(A = \\tfrac{1}{2}(A + A') + \\tfrac{1}{2}(A - A')\\).\n" +
        "- For symmetric A and B, AB is symmetric exactly when AB = BA. For any A, \\(AA'\\) and \\(A'A\\) are symmetric.\n" +
        "- Transposing a power: \\((A^n)' = (A')^n\\).\n" +
        "- A skew-symmetric matrix of **odd** order has determinant 0. **Singular** means \\(|A| = 0\\), **non-singular** means \\(|A| \\ne 0\\).",
      formula: {
        label: "Splitting a square matrix",
        latex: "A = \\tfrac{1}{2}(A + A') + \\tfrac{1}{2}(A - A'), \\qquad (A^n)' = (A')^n",
      },
      authoredExample: {
        prompt: "Write the 3 × 3 matrix with \\(a_{ij} = i - j\\). Is it symmetric or skew-symmetric, and is it singular?",
        steps: [
          "\\(A = \\begin{bmatrix} 0 & -1 & -2 \\\\ 1 & 0 & -1 \\\\ 2 & 1 & 0 \\end{bmatrix}\\).",
          "\\(a_{ji} = j - i = -a_{ij}\\): skew-symmetric, with zeros on the diagonal.",
          "It is skew-symmetric of odd order 3, so \\(|A| = 0\\): singular.",
        ],
        answer: "Skew-symmetric and singular",
      },
      selfCheckExample: {
        prompt: "Write \\(\\begin{bmatrix} 1 & 5 \\\\ -1 & 2 \\end{bmatrix}\\) as a symmetric matrix plus a skew-symmetric one.",
        steps: [
          "\\(\\tfrac{1}{2}(A + A') = \\tfrac{1}{2}\\begin{bmatrix} 2 & 4 \\\\ 4 & 4 \\end{bmatrix} = \\begin{bmatrix} 1 & 2 \\\\ 2 & 2 \\end{bmatrix}\\).",
          "\\(\\tfrac{1}{2}(A - A') = \\tfrac{1}{2}\\begin{bmatrix} 0 & 6 \\\\ -6 & 0 \\end{bmatrix} = \\begin{bmatrix} 0 & 3 \\\\ -3 & 0 \\end{bmatrix}\\).",
        ],
        answer: "\\(\\begin{bmatrix} 1 & 2 \\\\ 2 & 2 \\end{bmatrix} + \\begin{bmatrix} 0 & 3 \\\\ -3 & 0 \\end{bmatrix}\\)",
      },
      practiceSet: [
        { prompt: "What are the diagonal entries of a skew-symmetric matrix?", answer: "All 0" },
        { prompt: "If A is symmetric, is \\(A^2\\) symmetric?", answer: "Yes: \\((A^2)' = (A')^2 = A^2\\)" },
        { prompt: "Can a matrix be both symmetric and skew-symmetric?", answer: "Only the zero matrix" },
      ],
      pyqExampleId: "438e7def-57ad-4fe0-8f64-4ef858359a3b",
      traps: [
        {
          title: "Skew means a zero diagonal",
          body: "A matrix with any non-zero diagonal entry cannot be skew-symmetric. Look at the diagonal first: it settles many options at once.",
        },
        {
          title: "A symmetric product needs commuting",
          body: "Two symmetric matrices need not have a symmetric product: (AB)' = BA, which equals AB only when they commute.",
        },
        {
          title: "Only odd-order skew matrices are singular",
          body: "The determinant of a skew-symmetric matrix is 0 when its order is odd. A 2 × 2 skew-symmetric matrix with non-zero entries is non-singular.",
        },
      ],
    },
  ],
};
